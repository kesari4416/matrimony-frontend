import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/i18n/LanguageContext";
import { formatApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart } from "lucide-react";
import { toast } from "sonner";

const SIDE_IMG = "https://images.unsplash.com/photo-1570212773364-e30cd076539e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwyfHxzb3V0aCUyMGluZGlhbiUyMHdlZGRpbmclMjBqZXdlbHJ5fGVufDB8fHx8MTc4MDk4MzQwN3ww&ixlib=rb-4.1.0&q=85";

export default function Login() {
  const { login } = useAuth();
  const { t } = useT();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email.trim().toLowerCase(), password);
      toast.success("Welcome back, " + user.name);
      const to = location.state?.from?.pathname || (user.role === "admin" ? "/admin" : (user.paid ? "/browse" : "/pay"));
      navigate(to, { replace: true });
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
        <div className="absolute inset-0 bg-gradient-to-br from-[#732029]/70 to-[#1A0E0E]/40" />
        <div className="relative h-full flex items-end p-12 text-white">
          <div>
            <Heart className="w-8 h-8 mb-4 text-[#E29E21]" fill="#E29E21" />
            <h2 className="font-serif text-4xl mb-2">{t("welcome_home")}</h2>
            <p className="opacity-90 max-w-sm">{t("welcome_home_desc")}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-10">
        <form onSubmit={submit} className="w-full max-w-md bg-white border border-[#E5E0D8] rounded-xl p-8 shadow-sm">
          <div className="ornament-divider mb-3"><span className="text-xs uppercase tracking-[0.3em]">{t("sign_in_label")}</span></div>
          <h1 className="font-serif text-4xl text-maroon mb-6">{t("welcome_back")}</h1>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email">{t("email")}</Label>
              <Input id="email" data-testid="login-email-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="password">{t("password")}</Label>
              <Input id="password" data-testid="login-password-input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" />
            </div>
            <Button data-testid="login-submit-btn" type="submit" disabled={loading} className="w-full bg-maroon text-white hover:bg-[#5A1720] h-11">
              {loading ? t("signing_in") : t("sign_in")}
            </Button>
          </div>
          <p className="text-sm text-neutral-600 mt-6 text-center">
            {t("no_account")}{" "}
            <Link to="/register" className="text-maroon font-medium" data-testid="goto-register-link">{t("register_for_99")}</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
