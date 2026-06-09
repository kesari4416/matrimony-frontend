import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ArrowRight, Lock } from "lucide-react";

export default function MyDashboard() {
  const { user } = useAuth();
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/interests/mine").then((r) => setInterests(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">My dashboard</span></div>
      <h1 className="font-serif text-5xl text-maroon">Welcome, {user?.name}</h1>
      <div className="text-neutral-700 mt-1">
        Status: {user?.paid ? <Badge className="bg-emerald-100 text-emerald-800 border-0">Premium · ₹99 paid</Badge> : <Badge className="bg-amber-100 text-amber-800 border-0">Unpaid</Badge>}
      </div>

      {!user?.paid && user?.role !== "admin" && (
        <div className="mt-8 bg-[#F5EFE3] border border-[#E5E0D8] rounded-xl p-6 flex items-center justify-between gap-4">
          <div className="flex gap-3">
            <Lock className="w-5 h-5 text-maroon mt-1" />
            <div>
              <div className="font-medium text-maroon">Profiles are locked.</div>
              <div className="text-sm text-neutral-700">Complete the one-time ₹99 payment to view all verified bios.</div>
            </div>
          </div>
          <Link to="/pay"><Button data-testid="dash-pay-btn" className="bg-maroon text-white hover:bg-[#5A1720]">Pay ₹99 <ArrowRight className="w-4 h-4 ml-2" /></Button></Link>
        </div>
      )}

      <div className="mt-12">
        <h2 className="font-serif text-3xl text-maroon mb-4">My interests</h2>
        {loading ? (
          <div className="text-neutral-600">Loading…</div>
        ) : interests.length === 0 ? (
          <div className="bg-white border border-[#E5E0D8] rounded-xl p-8 text-center text-neutral-600 italic">
            You haven't expressed interest on any profile yet.
          </div>
        ) : (
          <div className="space-y-3" data-testid="interests-list">
            {interests.map((i) => (
              <div key={i.id} className="bg-white border border-[#E5E0D8] rounded-xl p-5 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 flex items-center justify-center">
                    <Heart className="w-4 h-4 text-maroon" />
                  </div>
                  <div>
                    <div className="font-medium text-maroon">{i.profile_name}</div>
                    <div className="text-xs text-neutral-500">{new Date(i.created_at).toLocaleString()}</div>
                    {i.message && <div className="text-sm text-neutral-700 mt-1">"{i.message}"</div>}
                  </div>
                </div>
                <Badge className={i.status === "pending" ? "bg-amber-100 text-amber-800 border-0" : i.status === "matched" ? "bg-emerald-100 text-emerald-800 border-0" : "bg-neutral-100 text-neutral-700 border-0"}>
                  {i.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
