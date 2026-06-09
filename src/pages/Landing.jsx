import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "@/lib/api";
import ProfileCard from "@/components/ProfileCard";
import { Button } from "@/components/ui/button";
import { Heart, ShieldCheck, Phone, Sparkles, ArrowRight } from "lucide-react";

const HERO = "https://images.unsplash.com/photo-1599462616558-2b75fd26a283?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBjb3VwbGUlMjB0cmFkaXRpb25hbCUyMGRyZXNzfGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";
const ACCENT = "https://images.unsplash.com/photo-1699764681875-dd04ce36b1c3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxtYXJpZ29sZCUyMGZsb3dlciUyMGRlY29yYXRpb25zfGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";

export default function Landing() {
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    api.get("/profiles-preview").then((r) => setPreviews(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO} alt="Couple" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A0E0E]/80 via-[#1A0E0E]/55 to-[#1A0E0E]/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-2xl text-white">
            <div className="ornament-divider mb-6 text-[#E29E21]">
              <span className="text-xs uppercase tracking-[0.3em]">Trusted Local Matrimony</span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-6">
              Sacred bonds,<br />
              <span className="text-[#E29E21] italic">handpicked with care.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed">
              Sakhya is a personally-run matrimony brokerage. Every profile is verified, every introduction guided.
              View bio details for just ₹99 — contact details remain protected, shared only after we connect with both families.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/register"><Button data-testid="hero-register-btn" size="lg" className="bg-[#C5A059] text-white hover:bg-[#A68444] h-12 px-7">
                Join for ₹99 <ArrowRight className="ml-2 w-4 h-4" />
              </Button></Link>
              <Link to="/login"><Button data-testid="hero-login-btn" size="lg" variant="outline" className="h-12 px-7 bg-white/10 backdrop-blur-sm border-white/40 text-white hover:bg-white/20 hover:text-white">
                Already a member
              </Button></Link>
            </div>
            <div className="mt-10 flex items-center gap-8 text-sm">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#E29E21]" /> Verified profiles</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#E29E21]" /> Personal broker</div>
              <div className="flex items-center gap-2"><Heart className="w-4 h-4 text-[#E29E21]" fill="#E29E21" /> Family-first</div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="ornament-divider mb-4">
            <span className="text-xs uppercase tracking-[0.3em]">Why Sakhya</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-maroon mb-4">A broker who knows the families.</h2>
          <p className="text-neutral-700 text-lg leading-relaxed">
            Unlike algorithmic apps, Sakhya is run by a real local broker. We meet families, verify backgrounds,
            and only share contact information once both sides agree.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, title: "Privacy first", desc: "Photos blurred, contacts hidden — until we facilitate a proper introduction." },
            { icon: Sparkles, title: "Categorised search", desc: "Browse by religion, caste, community, and sub-community with hierarchical filters." },
            { icon: Heart, title: "Personal touch", desc: "Direct WhatsApp/call with the broker. No bots, no spam, only intent-driven matches." },
          ].map((f, i) => (
            <div key={i} className="bg-white border border-[#E5E0D8] rounded-xl p-8 lift-on-hover">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/15 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-maroon" />
              </div>
              <h3 className="font-serif text-2xl text-maroon mb-2">{f.title}</h3>
              <p className="text-neutral-700 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PREVIEW PROFILES */}
      <section className="gradient-warm py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <div className="ornament-divider mb-3">
                <span className="text-xs uppercase tracking-[0.3em]">Featured Matches</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-maroon">A glimpse into our circle.</h2>
              <p className="text-neutral-700 mt-2 max-w-xl">
                Photos and full identities are revealed only to paid members through us. Join for ₹99 to view detailed bios.
              </p>
            </div>
            <Link to="/register"><Button data-testid="preview-cta-btn" className="bg-maroon text-white hover:bg-[#5A1720]">Unlock profiles</Button></Link>
          </div>
          {previews.length === 0 ? (
            <div className="text-center text-neutral-600 italic py-16">No profiles listed yet. Check back soon.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {previews.map((p) => (
                <ProfileCard key={p.id} profile={p} locked clickable={false} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-2xl overflow-hidden border border-[#E5E0D8] bg-white">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block">
            <img src={ACCENT} alt="" className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white" />
          </div>
          <div className="relative p-10 md:p-16 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-maroon mb-4">Ready to find your partner?</h2>
            <p className="text-neutral-700 mb-6 text-lg leading-relaxed">
              Pay a one-time ₹99 access fee. View detailed bios. Express interest. We do the rest — personally.
            </p>
            <Link to="/register"><Button data-testid="cta-bottom-btn" size="lg" className="bg-[#C5A059] text-white hover:bg-[#A68444] h-12 px-7">
              Register for ₹99 <ArrowRight className="ml-2 w-4 h-4" />
            </Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
