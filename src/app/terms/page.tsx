"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsPage() {
  const { t } = useLanguage();
  return <section className="wrap" style={{ padding: "48px 0", maxWidth: 760 }}>
    <h1 style={{ color: "#8D1715", fontSize: "2rem", fontWeight: 800, marginBottom: 16 }}>{t.pages.termsTitle}</h1>
    <p>{t.pages.termsText}</p>
  </section>;
}
