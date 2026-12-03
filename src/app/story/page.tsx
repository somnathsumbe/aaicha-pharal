"use client";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function StoryPage() {
  const { t } = useLanguage();
  return (
    <section className="wrap" style={{ padding: "48px 0", display: "grid", gap: 28 }}>
      <h1 style={{ color: "#8D1715", fontSize: "2rem", fontWeight: 800 }}>{t.pages.storyTitle}</h1>
      <div style={{ position: "relative", aspectRatio: "16/10", borderRadius: 20, overflow: "hidden", maxWidth: 720 }}>
        <Image src="/images/logo-full.jpg" alt="आईचा फराळ" fill sizes="(min-width: 720px) 720px, 100vw" />
      </div>
      <p>{t.pages.storyText}</p>
      <p style={{ opacity: .75, fontSize: ".9rem" }}>(आईचा आणि स्वयंपाकघराचा खरा फोटो मालकाकडून मिळाल्यावर येथे जोडला जाईल.)</p>
    </section>
  );
}
