import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { Users, Heart, UserCheck, IndianRupee, ClipboardList, CreditCard, Cloud, Mail, MessageCircle, CheckCircle2, XCircle } from "lucide-react";

const Stat = ({ icon: Icon, label, value, accent }) => (
  <div className="bg-white border border-[#E5E0D8] rounded-xl p-6">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${accent}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</div>
    <div className="font-serif text-4xl text-maroon mt-1">{value}</div>
  </div>
);

const IntegrationRow = ({ icon: Icon, label, configured, mode, hint }) => (
  <div data-testid={`integration-${label.toLowerCase().replace(/\s+/g, "-")}`} className="flex items-center justify-between py-3 border-b border-[#E5E0D8] last:border-b-0">
    <div className="flex items-center gap-3">
      <Icon className="w-5 h-5 text-maroon" />
      <div>
        <div className="font-medium text-neutral-900">{label}</div>
        <div className="text-xs text-neutral-500">{hint}</div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      {configured ? (
        <span className="flex items-center gap-1 text-sm text-emerald-700"><CheckCircle2 className="w-4 h-4" /> Live</span>
      ) : (
        <span className="flex items-center gap-1 text-sm text-amber-700"><XCircle className="w-4 h-4" /> Mock</span>
      )}
      <span className="text-[11px] uppercase tracking-wider text-neutral-500 ml-2">{mode}</span>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [integrations, setIntegrations] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((r) => setStats(r.data)).catch(() => {});
    api.get("/integrations/status").then((r) => setIntegrations(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      <div className="ornament-divider mb-2"><span className="text-xs uppercase tracking-[0.3em]">Overview</span></div>
      <h1 className="font-serif text-4xl text-maroon mb-8">Dashboard</h1>
      {!stats ? (
        <div className="text-neutral-600">Loading…</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="admin-stats">
          <Stat icon={Users} label="Total users" value={stats.total_users} accent="bg-[#C5A059]/15 text-maroon" />
          <Stat icon={UserCheck} label="Paid users" value={stats.paid_users} accent="bg-emerald-100 text-emerald-700" />
          <Stat icon={IndianRupee} label="Revenue (₹)" value={stats.revenue} accent="bg-amber-100 text-amber-700" />
          <Stat icon={ClipboardList} label="Total profiles" value={stats.total_profiles} accent="bg-maroon/15 text-maroon" />
          <Stat icon={ClipboardList} label="Pending approvals" value={stats.pending_profiles} accent="bg-amber-100 text-amber-700" />
          <Stat icon={Heart} label="Total interests" value={stats.total_interests} accent="bg-rose-100 text-rose-700" />
          <Stat icon={Heart} label="Pending interests" value={stats.pending_interests} accent="bg-amber-100 text-amber-700" />
          <Stat icon={Users} label="Unread notifications" value={stats.unread_notifications} accent="bg-rose-100 text-rose-700" />
        </div>
      )}

      {integrations && (
        <div className="mt-10 bg-white border border-[#E5E0D8] rounded-xl p-6" data-testid="integrations-panel">
          <h2 className="font-serif text-2xl text-maroon mb-1">Integrations</h2>
          <p className="text-sm text-neutral-600 mb-4">Add the corresponding key in <code className="text-xs bg-[#FAF9F6] px-1 rounded">backend/.env</code> to switch any service from mock to live.</p>
          <div>
            <IntegrationRow icon={Cloud} label="Object Storage" configured={integrations.object_storage.configured} mode={integrations.object_storage.mode} hint="EMERGENT_LLM_KEY · photo uploads" />
            <IntegrationRow icon={CreditCard} label="Razorpay" configured={integrations.payment_razorpay.configured} mode={integrations.payment_razorpay.mode} hint="RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET" />
            <IntegrationRow icon={Mail} label="Resend Email" configured={integrations.email_resend.configured} mode={integrations.email_resend.mode} hint="RESEND_API_KEY · broker email notifications" />
            <IntegrationRow icon={MessageCircle} label="Twilio WhatsApp" configured={integrations.whatsapp_twilio.configured} mode={integrations.whatsapp_twilio.mode} hint="TWILIO_ACCOUNT_SID + TWILIO_AUTH_TOKEN + TWILIO_WHATSAPP_FROM" />
          </div>
        </div>
      )}
    </div>
  );
}
