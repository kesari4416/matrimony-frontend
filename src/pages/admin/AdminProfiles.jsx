import React, { useEffect, useState } from "react";
import api, { formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PhotoUploader from "@/components/PhotoUploader";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { toast } from "sonner";

const EMPTY = {
  full_name: "", gender: "female", age: 25, date_of_birth: "", height_cm: 165,
  religion: "Hindu", caste: "", community: "", sub_community: "", mother_tongue: "",
  marital_status: "Never Married", location: "", education: "", occupation: "",
  annual_income: "", horoscope: "", family_details: "", about: "",
  photo_url: "", contact_phone: "", contact_email: "", is_active: true, status: "approved",
};

const STATUS_BADGE = {
  approved: <Badge className="bg-emerald-100 text-emerald-800 border-0">Approved</Badge>,
  pending: <Badge className="bg-amber-100 text-amber-800 border-0">Pending</Badge>,
  rejected: <Badge className="bg-rose-100 text-rose-800 border-0">Rejected</Badge>,
};

export default function AdminProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [tab, setTab] = useState("all");

  const load = async () => {
    const [p, c] = await Promise.all([api.get("/profiles"), api.get("/categories")]);
    setProfiles(p.data); setCategories(c.data);
  };
  useEffect(() => { load(); }, []);

  const religions = categories.filter((c) => c.type === "religion" && !c.parent);
  const castes = categories.filter((c) => c.type === "religion" && c.parent_name === form.religion);
  const communities = categories.filter((c) => c.type === "community" && !c.parent);
  const subComms = categories.filter((c) => c.type === "community" && c.parent_name === form.community);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (p) => { setEditing(p); setForm({ ...EMPTY, ...p }); setOpen(true); };

  const save = async () => {
    try {
      const payload = { ...form, age: Number(form.age) || 0, height_cm: form.height_cm ? Number(form.height_cm) : null };
      if (editing) await api.put(`/profiles/${editing.id}`, payload);
      else await api.post("/profiles", payload);
      toast.success(editing ? "Profile updated" : "Profile created");
      setOpen(false);
      load();
    } catch (e) { toast.error(formatApiError(e)); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this profile?")) return;
    await api.delete(`/profiles/${id}`);
    toast.success("Profile deleted");
    load();
  };

  const setStatus = async (id, status) => {
    try {
      await api.patch(`/profiles/${id}/status`, null, { params: { status } });
      toast.success(`Profile ${status}`);
      load();
    } catch (e) { toast.error(formatApiError(e)); }
  };

  const filtered = profiles.filter((p) => tab === "all" ? true : p.status === tab);
  const pendingCount = profiles.filter((p) => p.status === "pending").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">Manage</span></div>
          <h1 className="font-serif text-4xl text-maroon">Profiles</h1>
        </div>
        <Button data-testid="add-profile-btn" onClick={openCreate} className="bg-maroon text-white hover:bg-[#5A1720]">
          <Plus className="w-4 h-4 mr-2" /> Add Profile
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mb-4">
        <TabsList data-testid="profile-tabs">
          <TabsTrigger value="all" data-testid="tab-all">All ({profiles.length})</TabsTrigger>
          <TabsTrigger value="pending" data-testid="tab-pending">
            Pending {pendingCount > 0 && <span className="ml-1 bg-amber-200 text-amber-900 text-xs rounded-full px-2 py-0.5">{pendingCount}</span>}
          </TabsTrigger>
          <TabsTrigger value="approved" data-testid="tab-approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected" data-testid="tab-rejected">Rejected</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="bg-white border border-[#E5E0D8] rounded-xl overflow-x-auto" data-testid="profiles-table">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Religion</TableHead>
              <TableHead>Community</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={8} className="text-center text-neutral-500 py-10 italic">No profiles in this view.</TableCell></TableRow>
            )}
            {filtered.map((p) => (
              <TableRow key={p.id} data-testid={`admin-profile-row-${p.id}`}>
                <TableCell className="font-medium">
                  {p.full_name}
                  {p.owner_id && <div className="text-xs text-neutral-500">user-submitted</div>}
                </TableCell>
                <TableCell>{STATUS_BADGE[p.status] || STATUS_BADGE.approved}</TableCell>
                <TableCell className="capitalize">{p.gender}</TableCell>
                <TableCell>{p.age}</TableCell>
                <TableCell>{p.religion}{p.caste && ` · ${p.caste}`}</TableCell>
                <TableCell>{p.community || "—"}{p.sub_community && ` · ${p.sub_community}`}</TableCell>
                <TableCell>{p.location}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {p.status !== "approved" && (
                    <Button data-testid={`approve-${p.id}`} variant="ghost" size="sm" onClick={() => setStatus(p.id, "approved")} title="Approve"><Check className="w-4 h-4 text-emerald-700" /></Button>
                  )}
                  {p.status !== "rejected" && (
                    <Button data-testid={`reject-${p.id}`} variant="ghost" size="sm" onClick={() => setStatus(p.id, "rejected")} title="Reject"><X className="w-4 h-4 text-rose-700" /></Button>
                  )}
                  <Button data-testid={`edit-profile-${p.id}`} variant="ghost" size="sm" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /></Button>
                  <Button data-testid={`delete-profile-${p.id}`} variant="ghost" size="sm" onClick={() => remove(p.id)}><Trash2 className="w-4 h-4 text-maroon" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="profile-dialog">
          <DialogHeader><DialogTitle className="font-serif text-2xl text-maroon">{editing ? "Edit profile" : "Add profile"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-sm text-maroon">Photo</Label>
              <div className="mt-2">
                <PhotoUploader value={form.photo_url} onChange={(url) => setForm({ ...form, photo_url: url })} testId="adm-photo" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><Label>Full name</Label><Input data-testid="pf-fullname" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="mt-1" /></div>
              <div>
                <Label>Gender</Label>
                <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
                  <SelectTrigger data-testid="pf-gender" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent>
                </Select>
              </div>
              <div><Label>Age</Label><Input data-testid="pf-age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="mt-1" /></div>
              <div><Label>Date of birth</Label><Input data-testid="pf-dob" type="date" value={form.date_of_birth || ""} onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} className="mt-1" /></div>
              <div><Label>Height (cm)</Label><Input data-testid="pf-height" type="number" value={form.height_cm || ""} onChange={(e) => setForm({ ...form, height_cm: e.target.value })} className="mt-1" /></div>
              <div><Label>Marital status</Label><Input data-testid="pf-marital" value={form.marital_status} onChange={(e) => setForm({ ...form, marital_status: e.target.value })} className="mt-1" /></div>
              <div>
                <Label>Religion</Label>
                <Select value={form.religion} onValueChange={(v) => setForm({ ...form, religion: v, caste: "" })}>
                  <SelectTrigger data-testid="pf-religion" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{religions.map((r) => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Caste</Label>
                <Select value={form.caste || "_none"} onValueChange={(v) => setForm({ ...form, caste: v === "_none" ? "" : v })}>
                  <SelectTrigger data-testid="pf-caste" className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_none">None</SelectItem>
                    {castes.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Community</Label>
                <Select value={form.community || "_none"} onValueChange={(v) => setForm({ ...form, community: v === "_none" ? "" : v, sub_community: "" })}>
                  <SelectTrigger data-testid="pf-community" className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_none">None</SelectItem>
                    {communities.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Sub-community</Label>
                <Select value={form.sub_community || "_none"} onValueChange={(v) => setForm({ ...form, sub_community: v === "_none" ? "" : v })}>
                  <SelectTrigger data-testid="pf-subcomm" className="mt-1"><SelectValue placeholder="Optional" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_none">None</SelectItem>
                    {subComms.map((c) => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Mother tongue</Label><Input data-testid="pf-mt" value={form.mother_tongue || ""} onChange={(e) => setForm({ ...form, mother_tongue: e.target.value })} className="mt-1" /></div>
              <div><Label>Location</Label><Input data-testid="pf-loc" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-1" /></div>
              <div><Label>Education</Label><Input data-testid="pf-edu" value={form.education || ""} onChange={(e) => setForm({ ...form, education: e.target.value })} className="mt-1" /></div>
              <div><Label>Occupation</Label><Input data-testid="pf-occ" value={form.occupation || ""} onChange={(e) => setForm({ ...form, occupation: e.target.value })} className="mt-1" /></div>
              <div><Label>Annual income</Label><Input data-testid="pf-inc" value={form.annual_income || ""} onChange={(e) => setForm({ ...form, annual_income: e.target.value })} className="mt-1" /></div>
              <div><Label>Horoscope</Label><Input data-testid="pf-horo" value={form.horoscope || ""} onChange={(e) => setForm({ ...form, horoscope: e.target.value })} className="mt-1" /></div>
              <div>
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger data-testid="pf-status" className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Contact phone (private)</Label><Input data-testid="pf-cphone" value={form.contact_phone || ""} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className="mt-1" /></div>
              <div><Label>Contact email (private)</Label><Input data-testid="pf-cemail" value={form.contact_email || ""} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="mt-1" /></div>
            </div>
            <div><Label>Family details</Label><Textarea data-testid="pf-family" value={form.family_details || ""} onChange={(e) => setForm({ ...form, family_details: e.target.value })} rows={3} className="mt-1" /></div>
            <div><Label>About</Label><Textarea data-testid="pf-about" value={form.about || ""} onChange={(e) => setForm({ ...form, about: e.target.value })} rows={3} className="mt-1" /></div>
          </div>
          <DialogFooter>
            <Button data-testid="pf-save-btn" onClick={save} className="bg-maroon text-white hover:bg-[#5A1720]">{editing ? "Update" : "Create"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
