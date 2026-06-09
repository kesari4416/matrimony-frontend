import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useT } from "@/i18n/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Heart, LogOut, User as UserIcon, ShieldCheck } from "lucide-react";

export default function Header() {
  const { user, logout } = useAuth();
  const { t } = useT();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#FAF9F6]/85 border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" data-testid="brand-link" className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-maroon" fill="#732029" />
          <span className="font-serif text-2xl font-semibold text-maroon">Sakhya</span>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-brand ml-1">{t("matrimony")}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <NavLink to="/" end className={({isActive}) => `hover:text-maroon transition ${isActive ? "text-maroon" : "text-neutral-700"}`} data-testid="nav-home">{t("nav_home")}</NavLink>
          {user && (user.role === "admin" || user.paid) && (
            <NavLink to="/browse" className={({isActive}) => `hover:text-maroon transition ${isActive ? "text-maroon" : "text-neutral-700"}`} data-testid="nav-browse">{t("nav_browse")}</NavLink>
          )}
          {user && (
            <NavLink to="/dashboard" className={({isActive}) => `hover:text-maroon transition ${isActive ? "text-maroon" : "text-neutral-700"}`} data-testid="nav-dashboard">{t("nav_dashboard")}</NavLink>
          )}
          {user && user.role !== "admin" && (user.paid || user.role === "admin") && (
            <NavLink to="/my-profile" className={({isActive}) => `hover:text-maroon transition ${isActive ? "text-maroon" : "text-neutral-700"}`} data-testid="nav-my-profile">{t("nav_my_profile")}</NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={({isActive}) => `hover:text-maroon transition flex items-center gap-1 ${isActive ? "text-maroon" : "text-neutral-700"}`} data-testid="nav-admin">
              <ShieldCheck className="w-4 h-4" /> {t("nav_admin")}
            </NavLink>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          {!user ? (
            <>
              <Link to="/login"><Button data-testid="header-login-btn" variant="ghost" className="text-maroon">{t("sign_in")}</Button></Link>
              <Link to="/register"><Button data-testid="header-register-btn" className="bg-maroon text-white hover:bg-[#5A1720]">{t("register_99")}</Button></Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <UserIcon className="w-4 h-4 text-brand" />
                <span className="text-neutral-800" data-testid="header-username">{user.name}</span>
              </div>
              <Button data-testid="header-logout-btn" variant="outline" onClick={logout} className="border-brand text-maroon hover:bg-[#C5A059]/10">
                <LogOut className="w-4 h-4 mr-1" /> {t("logout")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
