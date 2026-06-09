import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/i18n/LanguageContext";
import { formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart } from "lucide-react";
import { toast } from "sonner";

const SIDE_IMG = "https://images.unsplash.com/photo-1570212773364-e30cd076539e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwyfHxzb3V0aCUyMGluZGlhbiUyMHdlZGRpbmclMjBqZXdlbHJ5fGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";

export default function Register() {
  const { register } = useAuth();
  const { t } = useT();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...form, email: form.email.trim().toLowerCase() });
      toast.success("Account created. Complete ₹99 payment to unlock profiles.");
      navigate("/pay", { replace: true });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid md:grid-cols-2">
      <div className="hidden md:block relative">
        <img src={SIDE_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#732029]/75 to-[#1A0E0E]/35" />
        <div className="relative h-full flex items-end p-12 text-white">
          <div>
            <Heart className="w-8 h-8 mb-4 text-[#E29E21]" fill="#E29E21" />
            <h2 className="font-serif text-4xl mb-2">{t("new_chapter")}</h2>
            <p className="opacity-90 max-w-sm">{t("new_chapter_desc")}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-10">
        <form onSubmit={submit} className="w-full max-w-md bg-white border border-[#E5E0D8] rounded-xl p-8 shadow-sm">
          <div className="ornament-divider mb-3"><span className="text-xs uppercase tracking-[0.3em]">{t("create_account")}</span></div>
          <h1 className="font-serif text-4xl text-maroon mb-6">{t("join_sakhya")}</h1>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">{t("full_name")}</Label>
              <Input id="name" data-testid="reg-name-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="email">{t("email")}</Label>
              <Input id="email" data-testid="reg-email-input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="phone">{t("phone")}</Label>
              <Input id="phone" data-testid="reg-phone-input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">{t("password_hint")}</Label>
              <Input id="password" data-testid="reg-password-input" type="password" minLength={6} required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-1" />
            </div>
            <Button data-testid="reg-submit-btn" type="submit" disabled={loading} className="w-full bg-maroon text-white hover:bg-[#5A1720] h-11">
              {loading ? t("creating") : t("create_pay")}
            </Button>
          </div>
          <p className="text-sm text-neutral-600 mt-6 text-center">
            {t("already_member_q")} <Link to="/login" className="text-maroon font-medium" data-testid="goto-login-link">{t("sign_in")}</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
