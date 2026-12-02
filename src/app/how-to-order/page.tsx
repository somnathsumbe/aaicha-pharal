"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function HowToOrderPage() {
  const { t } = useLanguage();
  return (
    <section className="wrap" style={{ padding: "48px 0" }}>
      <h1 style={{ color: "#8D1715", fontSize: "2rem", fontWeight: 800, marginBottom: 20 }}>{t.pages.howTitle}</h1>
      <ol style={{ display: "grid", gap: 16, paddingLeft: 20, fontWeight: 600, fontSize: "1.05rem" }}>
        <li>{t.home.step1}</li><li>{t.home.step2}</li><li>{t.home.step3}</li>
      </ol>
      <p style={{ marginTop: 20 }}>{t.pages.howNote}</p>
    </section>
  );
}
