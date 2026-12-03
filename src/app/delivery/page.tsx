"use client";
import type { Metadata } from "next";
import { useLanguage } from "@/context/LanguageContext";

export default function DeliveryPage() {
  const { t } = useLanguage();
  return (
    <section className="wrap" style={{ padding: "48px 0", maxWidth: 760 }}>
      <h1 style={{ color: "#8D1715", fontSize: "2rem", fontWeight: 800, marginBottom: 16 }}>{t.pages.deliveryTitle}</h1>
      <p style={{ marginBottom: 24 }}>{t.pages.deliveryText}</p>
      <a href="https://wa.me/919028787219" style={{ display: "inline-block", minHeight: 48, lineHeight: "48px", padding: "0 24px", borderRadius: 999, background: "#8D1715", color: "#FFF8E9", textDecoration: "none", fontWeight: 600 }}>
        {t.pages.deliveryCta}
      </a>
    </section>
  );
}
