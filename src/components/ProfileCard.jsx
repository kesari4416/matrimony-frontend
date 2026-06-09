import React from "react";
import { Link } from "react-router-dom";
import { Lock, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { resolvePhotoUrl } from "@/lib/api";

const placeholderMale = "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjb3VwbGUlMjB0cmFkaXRpb25hbCUyMGRyZXNzfGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";
const placeholderFemale = "https://images.unsplash.com/photo-1688382654723-a7366006519b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHw0fHxzb3V0aCUyMGluZGlhbiUyMHdlZGRpbmclMjBqZXdlbHJ5fGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";

export default function ProfileCard({ profile, locked = true, clickable = true }) {
  const photo = resolvePhotoUrl(profile.photo_url) || (profile.gender === "female" ? placeholderFemale : placeholderMale);
  const name = locked ? `${(profile.full_name || "").charAt(0)}*****` : profile.full_name;

  const card = (
    <div data-testid={`profile-card-${profile.id}`} className="group bg-white border border-[#E5E0D8] rounded-xl overflow-hidden lift-on-hover">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F5EFE3]">
        <img
          src={photo}
          alt="Profile"
          className={`w-full h-full object-cover ${locked ? "photo-lock" : ""}`}
          loading="lazy"
        />
        {locked && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent flex flex-col items-center justify-center text-white p-4">
            <div className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-full p-3 mb-2 group-hover:scale-110 transition-transform">
              <Lock className="w-5 h-5" />
            </div>
            <div className="text-xs uppercase tracking-[0.2em]">Photo hidden</div>
            <div className="text-[11px] mt-1 opacity-90 text-center">Contact broker to view</div>
          </div>
        )}
        <Badge className="absolute top-3 left-3 bg-maroon text-white capitalize">{profile.gender}</Badge>
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-baseline justify-between">
          <div className="font-serif text-xl text-maroon">{name}</div>
          {profile.age && <div className="text-sm text-neutral-600">{profile.age} yrs</div>}
        </div>
        <div className="text-xs uppercase tracking-[0.2em] text-brand">
          {[profile.religion, profile.caste].filter(Boolean).join(" · ")}
        </div>
        <div className="space-y-1 text-sm text-neutral-700 pt-1">
          {profile.location && (
            <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-brand" />{profile.location}</div>
          )}
          {profile.occupation && (
            <div className="flex items-center gap-2"><Briefcase className="w-3.5 h-3.5 text-brand" />{profile.occupation}</div>
          )}
          {profile.education && (
            <div className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5 text-brand" />{profile.education}</div>
          )}
        </div>
      </div>
    </div>
  );

  if (clickable) {
    return <Link to={`/profile/${profile.id}`} data-testid={`profile-link-${profile.id}`}>{card}</Link>;
  }
  return card;
}
