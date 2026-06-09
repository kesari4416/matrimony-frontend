import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import api, { formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import PhotoUploader from "@/components/PhotoUploader";
import { CheckCircle2, Clock, XCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";

const EMPTY = {
  full_name: "", gender: "female", age: 25, date_of_birth: "", height_cm: 165,
  religion: "Hindu", caste: "", community: "", sub_community: "", mother_tongue: "",
  marital_status: "Never Married", location: "", education: "", occupation: "",
  annual_income: "", horoscope: "", family_details: "", about: "",
  photo_url: "", contact_phone: "", contact_email: "",
};

export default function MyProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ ...EMPTY, contact_email: user?.email || "", contact_phone: user?.phone || "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api.get("/my-profile"), api.get("/categories")])
      .then(([p, c]) => {
        setCategories(c.data);
        if (p.data) {
          setProfile(p.data);
          setForm({ ...EMPTY, ...p.data });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const religions = categories.filter((c) => c.type === "religion" && !c.parent);
  const castes = categories.filter((c) => c.type === "religion" && c.parent_name === form.religion);
  const communities = categories.filter((c) => c.type === "community" && !c.parent);
  const subComms = categories.filter((c) => c.type === "community" && c.parent_name === form.community);

  const save = async () => {
    setSaving(true);
    try {
      const payload = { ...form, age: Number(form.age) || 0, height_cm: form.height_cm ? Number(form.height_cm) : null };
      const { data } = profile ? await api.put("/my-profile", payload) : await api.post("/my-profile", payload);
      setProfile(data);
      toast.success(profile ? "Profile updated and re-submitted for approval." : "Profile submitted! Awaiting admin approval.");
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-neutral-600">Loading…</div>;

  const status = profile?.status || "new";
  const statusBadge = {
    pending: <Badge data-testid="my-profile-status" className="bg-amber-100 text-amber-800 border-0"><Clock className="w-3 h-3 mr-1" /> Pending review</Badge>,
    approved: <Badge data-testid="my-profile-status" className="bg-emerald-100 text-emerald-800 border-0"><CheckCircle2 className="w-3 h-3 mr-1" /> Approved & live</Badge>,
    rejected: <Badge data-testid="my-profile-status" className="bg-rose-100 text-rose-800 border-0"><XCircle className="w-3 h-3 mr-1" /> Rejected — please update</Badge>,
    new: <Badge className="bg-neutral-200 text-neutral-700 border-0">New</Badge>,
  }[status];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">My profile</span></div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-2">
        <h1 className="font-serif text-5xl text-maroon">{profile ? "Edit your bio" : "Create your bio"}</h1>
        {statusBadge}
      </div>
      <p className="text-neutral-700 mb-6">
        Submit your matrimonial bio. Our broker will personally verify it before it appears publicly. You can update it any time —
        edits will reset the approval status.
      </p>

      <div className="bg-white border border-[#E5E0D8] rounded-xl p-6 sm:p-8 space-y-6" data-testid="my-profile-form">
        <div>
          <Label className="text-sm text-maroon">Profile photo</Label>
          <div className="mt-2">
            <PhotoUploader value={form.photo_url} onChange={(url) => setForm({ ...form, photo_url: url })} testId="mp-photo" />
            <p className="text-xs text-neutral-500 mt-2">Note: Your photo stays blurred for viewers. Broker reveals it only with mutual consent.</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label>Full name</Label><Input data-testid="mp-fullname" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="mt-1" /></div>
          <div>
            <Label>Gender</Label>
            <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
              <SelectTrigger data-testid="mp-gender" className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent>
            </Select>
          </div>
          <div><Label>Age</Label><Input data-testid="mp-age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="mt-1" /></div>
          <div><Label>Date of birth</Label><Input data-testid="mp-dob" type="date" value={form.date_of_birth || ""} onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} className="mt-1" /></div>
          <div><Label>Height (cm)</Label><Input data-testid="mp-height" type="number" value={form.height_cm || ""} onChange={(e) => setForm({ ...form, height_cm: e.target.value })} className="mt-1" /></div>
          <div><Label>Marital status</Label><Input data-testid="mp-marital" value={form.marital_status} onChange={(e) => setForm({ ...form, marital_status: e.target.value })} className="mt-1" /></div>
          <div>
            <Label>Religion</Label>
            <Select value={form.religion} onValueChange={(v) => setForm({ ...form, religion: v, caste: "" })}>
              <SelectTrigger data-testid="mp-religion" className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>{religions.map((r) => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>Caste</Label>
            <Select value={form.caste || "_none"} onValueChange={(v) => setForm({ ...form, caste: v === "_none" ? "" : v })}>
              <SelectTrigger data-testid="mp-caste" className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="_none">None</SelectItem>
                {castes.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Community</Label>
            <Select value={form.community || "_none"} onValueChange={(v) => setForm({ ...form, community: v === "_none" ? "" : v, sub_community: "" })}>
              <SelectTrigger data-testid="mp-community" className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="_none">None</SelectItem>
                {communities.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Sub-community</Label>
            <Select value={form.sub_community || "_none"} onValueChange={(v) => setForm({ ...form, sub_community: v === "_none" ? "" : v })}>
              <SelectTrigger data-testid="mp-subcomm" className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="_none">None</SelectItem>
                {subComms.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div><Label>Mother tongue</Label><Input data-testid="mp-mt" value={form.mother_tongue || ""} onChange={(e) => setForm({ ...form, mother_tongue: e.target.value })} className="mt-1" /></div>
          <div><Label>Location</Label><Input data-testid="mp-loc" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-1" /></div>
          <div><Label>Education</Label><Input data-testid="mp-edu" value={form.education || ""} onChange={(e) => setForm({ ...form, education: e.target.value })} className="mt-1" /></div>
          <div><Label>Occupation</Label><Input data-testid="mp-occ" value={form.occupation || ""} onChange={(e) => setForm({ ...form, occupation: e.target.value })} className="mt-1" /></div>
          <div><Label>Annual income</Label><Input data-testid="mp-inc" value={form.annual_income || ""} onChange={(e) => setForm({ ...form, annual_income: e.target.value })} className="mt-1" /></div>
          <div><Label>Horoscope</Label><Input data-testid="mp-horo" value={form.horoscope || ""} onChange={(e) => setForm({ ...form, horoscope: e.target.value })} className="mt-1" /></div>
        </div>

        <div><Label>Family details</Label><Textarea data-testid="mp-family" value={form.family_details || ""} onChange={(e) => setForm({ ...form, family_details: e.target.value })} rows={3} className="mt-1" /></div>
        <div><Label>About yourself</Label><Textarea data-testid="mp-about" value={form.about || ""} onChange={(e) => setForm({ ...form, about: e.target.value })} rows={4} className="mt-1" placeholder="Family values, hobbies, partner expectations…" /></div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label>Contact phone (private — only seen by broker)</Label><Input data-testid="mp-cphone" value={form.contact_phone || ""} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className="mt-1" /></div>
          <div><Label>Contact email (private)</Label><Input data-testid="mp-cemail" value={form.contact_email || ""} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="mt-1" /></div>
        </div>

        <div className="border-t border-[#E5E0D8] pt-4 flex items-center justify-between flex-wrap gap-3">
          <p className="text-sm text-neutral-600 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand" />
            {profile ? "Updating will set status back to Pending for re-review." : "Submission goes to broker for verification."}
          </p>
          <Button data-testid="mp-save-btn" onClick={save} disabled={saving} className="bg-maroon text-white hover:bg-[#5A1720] h-11 px-6">
            {saving ? "Saving…" : profile ? "Update & re-submit" : "Submit for approval"}
          </Button>
        </div>
      </div>
    </div>
  );
}
