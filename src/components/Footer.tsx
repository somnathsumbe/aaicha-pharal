"use client";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Footer.module.scss";

const WA_DISPLAY = "90287 87219";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.cols}`}>
        <div><Image src="/images/wordmark.jpg" alt="आईचा फराळ" width={200} height={32} /><p style={{ marginTop: 8 }}>एकदा खाल, पुन्हा मागाल!<br />Pune, Maharashtra</p></div>
        <div><h4>{t.footer.quickLinks}</h4><Link href="/products">{t.nav.products}</Link><Link href="/story">{t.nav.story}</Link><Link href="/delivery">{t.nav.delivery}</Link><Link href="/how-to-order">{t.nav.howToOrder}</Link></div>
        <div><h4>{t.nav.contact}</h4><a href="https://wa.me/919028787219">WhatsApp: {WA_DISPLAY}</a></div>
        <div><h4>{t.footer.info}</h4><Link href="/privacy">{t.footer.privacy}</Link><Link href="/terms">{t.footer.terms}</Link></div>
      </div>
      <div className={`wrap ${styles.fine}`}>© {new Date().getFullYear()} आईचा फराळ</div>
    </footer>
  );
}
