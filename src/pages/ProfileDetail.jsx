import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api, { formatApiError, resolvePhotoUrl } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Lock, MapPin, Briefcase, GraduationCap, Calendar, Ruler, Heart, Phone, MessageCircle, Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const placeholderMale = "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjb3VwbGUlMjB0cmFkaXRpb25hbCUyMGRyZXNzfGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";
const placeholderFemale = "https://images.unsplash.com/photo-1688382654723-a7366006519b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHw0fHxzb3V0aCUyMGluZGlhbiUyMHdlZGRpbmclMjBqZXdlbHJ5fGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";

function Field({ label, value, icon: Icon }) {
  if (!value) return null;
  return (
    <div className="flex gap-3 items-start">
      {Icon && <Icon className="w-4 h-4 text-brand mt-1 flex-shrink-0" />}
      <div>
        <div className="text-xs uppercase tracking-wider text-neutral-500">{label}</div>
        <div className="text-neutral-900">{value}</div>
      </div>
    </div>
  );
}

export default function ProfileDetail() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [interestOpen, setInterestOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [broker, setBroker] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/profiles/${id}`).then((r) => setProfile(r.data)).catch((e) => toast.error(formatApiError(e))).finally(() => setLoading(false));
  }, [id]);

  const submitInterest = async () => {
    try {
      const { data } = await api.post("/interests", { profile_id: id, message });
      setBroker(data.broker);
      setSubmitted(true);
      toast.success("Interest sent. Broker will reach out shortly.");
    } catch (e) {
      toast.error(formatApiError(e));
    }
  };

  if (loading) return <div className="text-center py-20 text-neutral-600">Loading…</div>;
  if (!profile) return <div className="text-center py-20 text-neutral-600">Profile not found.</div>;

  const photo = resolvePhotoUrl(profile.photo_url) || (profile.gender === "female" ? placeholderFemale : placeholderMale);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/browse" className="inline-flex items-center gap-2 text-maroon mb-6 text-sm hover:underline" data-testid="back-to-browse">
        <ArrowLeft className="w-4 h-4" /> Back to browse
      </Link>

      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10">
        <div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5E0D8] bg-[#F5EFE3]">
            <img src={photo} alt="" className="w-full h-full object-cover photo-lock" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent flex flex-col items-center justify-center text-white p-6 text-center">
              <div className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-full p-4 mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <div className="text-xs uppercase tracking-[0.3em] mb-1">Photo Restricted</div>
              <div className="text-sm opacity-90 max-w-xs">Photos are shared privately by the broker after both parties express mutual interest.</div>
            </div>
          </div>
          <Button data-testid="interest-btn" onClick={() => setInterestOpen(true)} className="w-full mt-5 bg-maroon text-white hover:bg-[#5A1720] h-12 text-base">
            <Heart className="w-4 h-4 mr-2" fill="white" /> I'm Interested · Contact Broker
          </Button>
        </div>

        <div>
          <Badge className="bg-[#C5A059]/15 text-maroon border-0 capitalize mb-2">{profile.gender}</Badge>
          <h1 className="font-serif text-5xl text-maroon mb-2">{profile.full_name}</h1>
          <div className="text-neutral-700 text-lg mb-6">
            {profile.age} years · {profile.location}
          </div>

          <div className="ornament-divider mb-4"><span className="text-xs uppercase tracking-[0.3em]">About</span></div>
          <p className="text-neutral-800 leading-relaxed mb-8">{profile.about || "No bio provided."}</p>

          <div className="ornament-divider mb-4"><span className="text-xs uppercase tracking-[0.3em]">Details</span></div>
          <div className="grid sm:grid-cols-2 gap-5 mb-8">
            <Field label="Religion" value={profile.religion} />
            <Field label="Caste" value={profile.caste} />
            <Field label="Community" value={profile.community} />
            <Field label="Sub-community" value={profile.sub_community} />
            <Field label="Mother tongue" value={profile.mother_tongue} />
            <Field label="Marital status" value={profile.marital_status} />
            <Field label="Height" value={profile.height_cm ? `${profile.height_cm} cm` : null} icon={Ruler} />
            <Field label="Date of birth" value={profile.date_of_birth} icon={Calendar} />
            <Field label="Location" value={profile.location} icon={MapPin} />
            <Field label="Education" value={profile.education} icon={GraduationCap} />
            <Field label="Occupation" value={profile.occupation} icon={Briefcase} />
            <Field label="Annual income" value={profile.annual_income} />
            <Field label="Horoscope" value={profile.horoscope} />
          </div>

          {profile.family_details && (
            <>
              <div className="ornament-divider mb-4"><span className="text-xs uppercase tracking-[0.3em]">Family</span></div>
              <p className="text-neutral-800 leading-relaxed mb-8">{profile.family_details}</p>
            </>
          )}

          <div className="bg-[#F5EFE3] border border-[#E5E0D8] rounded-xl p-5 flex items-start gap-3">
            <Lock className="w-5 h-5 text-maroon mt-1" />
            <div className="text-sm text-neutral-800">
              <strong className="text-maroon">Contact details are restricted.</strong> Tap "I'm Interested" and our broker will personally connect you both.
            </div>
          </div>
        </div>
      </div>

      <Dialog open={interestOpen} onOpenChange={(o) => { setInterestOpen(o); if (!o) { setSubmitted(false); setMessage(""); setBroker(null); } }}>
        <DialogContent data-testid="interest-dialog" className="max-w-md">
          {!submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-maroon">Express your interest</DialogTitle>
                <DialogDescription>Our broker will share your details with the other family privately.</DialogDescription>
              </DialogHeader>
              <Textarea data-testid="interest-message-input" placeholder="Optional message to broker…" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} />
              <DialogFooter>
                <Button data-testid="interest-submit-btn" onClick={submitInterest} className="bg-maroon text-white hover:bg-[#5A1720]">
                  Send interest
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-maroon">Connect with broker</DialogTitle>
                <DialogDescription>We've recorded your interest. Reach out directly using the details below.</DialogDescription>
              </DialogHeader>
              <div className="space-y-3" data-testid="broker-details">
                <a href={`https://wa.me/91${broker?.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 p-3 rounded-lg" data-testid="broker-whatsapp">
                  <MessageCircle className="w-5 h-5 text-emerald-700" />
                  <div>
                    <div className="text-xs text-emerald-700">WhatsApp</div>
                    <div className="font-medium">+91 {broker?.whatsapp}</div>
                  </div>
                </a>
                <a href={`tel:+91${broker?.phone}`} className="flex items-center gap-3 bg-[#C5A059]/10 border border-[#E5E0D8] hover:bg-[#C5A059]/20 p-3 rounded-lg" data-testid="broker-phone">
                  <Phone className="w-5 h-5 text-maroon" />
                  <div>
                    <div className="text-xs text-maroon">Phone</div>
                    <div className="font-medium">+91 {broker?.phone}</div>
                  </div>
                </a>
                <a href={`mailto:${broker?.email}`} className="flex items-center gap-3 bg-[#F5EFE3] border border-[#E5E0D8] hover:bg-[#EFE7D6] p-3 rounded-lg" data-testid="broker-email">
                  <Mail className="w-5 h-5 text-maroon" />
                  <div>
                    <div className="text-xs text-maroon">Email</div>
                    <div className="font-medium">{broker?.email}</div>
                  </div>
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
