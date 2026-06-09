import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[#E5E0D8] bg-[#F5EFE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-maroon" fill="#732029" />
            <span className="font-serif text-xl font-semibold text-maroon">Sakhya Matrimony</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">
            A trusted local marriage brokerage built on relationships, values and care. Every introduction handled personally.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand mb-3">Direct Broker Contact</div>
          <div className="text-sm text-neutral-800 space-y-1">
            <div>Phone: <a href="tel:+919600265028" className="text-maroon">+91 96002 65028</a></div>
            <div>WhatsApp: <a href="https://wa.me/919600265028" target="_blank" rel="noreferrer" className="text-maroon">+91 96002 65028</a></div>
            <div>Email: <a href="mailto:aidenjino16@gmail.com" className="text-maroon">aidenjino16@gmail.com</a></div>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand mb-3">How it works</div>
          <ol className="text-sm text-neutral-700 space-y-1 list-decimal list-inside">
            <li>Register and pay ₹99 sign-in fee.</li>
            <li>Browse verified profiles by religion, caste, community.</li>
            <li>Express interest — we share contact details privately.</li>
          </ol>
        </div>
      </div>
      <div className="border-t border-[#E5E0D8] py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Sakhya Matrimony. All matches made with care.
      </div>
    </footer>
  );
}
