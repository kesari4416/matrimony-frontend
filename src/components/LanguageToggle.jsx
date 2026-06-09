import React from "react";
import { useT } from "@/i18n/LanguageContext";
import { Languages } from "lucide-react";

export default function LanguageToggle({ className = "" }) {
  const { lang, toggleLang } = useT();
  return (
    <button
      type="button"
      onClick={toggleLang}
      data-testid="lang-toggle-btn"
      aria-label="Switch language"
      className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-full border border-[#E5E0D8] bg-white/70 hover:bg-[#C5A059]/10 text-maroon text-sm font-medium transition ${className}`}
    >
      <Languages className="w-4 h-4" />
      <span data-testid="lang-toggle-label">{lang === "en" ? "தமிழ்" : "English"}</span>
    </button>
  );
}
