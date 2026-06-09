import React from "react";
import { Heart } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";

export default function Footer() {
  const { t } = useT();
  return (
    <footer className="mt-24 border-t border-[#E5E0D8] bg-[#F5EFE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-maroon" fill="#732029" />
            <span className="font-serif text-xl font-semibold text-maroon">Sakhya {t("matrimony")}</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">{t("footer_tagline")}</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand mb-3">{t("direct_broker_contact")}</div>
          <div className="text-sm text-neutral-800 space-y-1">
            <div>{t("phone")}: <a href="tel:+919600265028" className="text-maroon">+91 96002 65028</a></div>
            <div>WhatsApp: <a href="https://wa.me/919600265028" target="_blank" rel="noreferrer" className="text-maroon">+91 96002 65028</a></div>
            <div>{t("email")}: <a href="mailto:aidenjino16@gmail.com" className="text-maroon">aidenjino16@gmail.com</a></div>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand mb-3">{t("how_it_works")}</div>
          <ol className="text-sm text-neutral-700 space-y-1 list-decimal list-inside">
            <li>{t("step_1")}</li>
            <li>{t("step_2")}</li>
            <li>{t("step_3")}</li>
          </ol>
        </div>
      </div>
      <div className="border-t border-[#E5E0D8] py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Sakhya {t("matrimony")}. {t("all_matches")}
      </div>
    </footer>
  );
}
