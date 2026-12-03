"use client";
import { useEffect, useState } from "react";
import { captureAttribution, trackEvent } from "../lib/analytics";
import { NEED_QUERY_KEY } from "./NeedMatchView";

// /sirketler-icin: şirketin yazdığı cümle, ana uygulamadaki "Ne arıyorsun?" eşleştirmesine
// (NeedMatchView) gerçek yazı olarak taşınır ve orada bir kez otomatik aranır.
const EXAMPLES = [
  "Şirketimin web sitesini yenileyecek bir yazılımcı arıyorum.",
  "Ürün kataloğumuz için İngilizce çeviri desteği arıyorum.",
  "Fuar için tanıtım videosu kurgulayacak birini arıyorum.",
  "Yeni makinemizin mekanik tasarımı için mühendis desteği lazım.",
  "Ekibimize Excel'de raporlama eğitimi verecek bir eğitmen arıyorum.",
];

export default function SirketlerLandingClient() {
  const [text, setText] = useState("");

  useEffect(() => {
    captureAttribution();
    trackEvent("company_landing_view", {});
  }, []);

  const go = (q, via) => {
    const query = (q || "").trim() || EXAMPLES[0];
    try { sessionStorage.setItem(NEED_QUERY_KEY, query.slice(0, 500)); } catch {}
    trackEvent("company_landing_search", { via });
    const qs = window.location.search ? `&${window.location.search.slice(1)}` : "";
    window.location.href = `/?view=needMatch${qs}`;
  };

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); go(text, "form"); }} className="text-left">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={500}
          rows={3}
          placeholder={`Örn. "${EXAMPLES[0]}"`}
          aria-label="Ne arıyorsun?"
          className="w-full rounded-2xl px-4 py-3 text-[15px] leading-relaxed outline-none resize-y focus:ring-2 focus:ring-[#2563EB]"
          style={{ border: "2px solid #2563EB", color: "#0F1115", background: "#FFFFFF" }}
        />
        <button type="submit" className="mt-3 w-full sm:w-auto text-sm font-bold px-8 py-3.5 rounded-full text-white" style={{ background: "#2563EB" }}>
          Uzman bul
        </button>
      </form>
      <p className="text-xs font-bold mt-6 mb-2 text-left" style={{ color: "#6B7280" }}>Ya da bir örnekle dene:</p>
      <div className="flex flex-wrap gap-2">
        {EXAMPLES.slice(1).map((ex) => (
          <button key={ex} type="button" onClick={() => go(ex, "example")} className="text-left text-xs px-3 py-2 rounded-full border hover:bg-gray-50" style={{ borderColor: "#E4E4E7", color: "#0F1115" }}>
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SirketlerTalepLink({ className, style, children }) {
  return (
    <a
      href="/?view=post&utm_source=sirketler"
      onClick={() => trackEvent("company_landing_post_click", {})}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
