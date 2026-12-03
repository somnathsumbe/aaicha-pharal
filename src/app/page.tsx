"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { products, getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import OrderDialog from "@/components/OrderDialog";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.scss";

export default function HomePage() {
  const { t } = useLanguage();
  const { lines } = useCart();
  const [open, setOpen] = useState(false);
  const featured = getFeaturedProducts();
  const rest = products.filter((product) => !product.featured);

  return (
    <>
      <div className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div>
            <span className={styles.tag}>{t.hero.tag}</span>
            <h1>{t.hero.title}</h1>
            <p>{t.hero.desc}</p>
            <div className={styles.ctaRow}>
              <button className={`${styles.btn} ${styles.gold}`} onClick={() => (lines.length ? setOpen(true) : document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }))}>{t.hero.ctaPrimary}</button>
              <Link className={`${styles.btn} ${styles.line}`} href="#products">{t.hero.ctaSecondary}</Link>
            </div>
          </div>
          <div className={styles.frame}>
            <Image src="/images/hero.jpg" alt="आईचा फराळ - चकली, चिवडा, लाडू आणि करंजी" fill sizes="(min-width: 960px) 420px, 380px" priority />
          </div>
        </div>
      </div>

      <div className={styles.trust}><div className="wrap"><ul>
        <li>{t.home.trust1}<small>{t.home.trust1Sub}</small></li>
        <li>{t.home.trust2}<small>{t.home.trust2Sub}</small></li>
        <li>{t.home.trust3}<small>{t.home.trust3Sub}</small></li>
        <li>{t.home.trust4}<small>{t.home.trust4Sub}</small></li>
      </ul></div></div>

      <section id="products" className={styles.section}>
        <div className="wrap">
          <h2>{t.home.productsTitle}</h2>
          <p className={styles.sub}>{t.home.productsSub}</p>
          <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
            {[...featured, ...rest].map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className={styles.story}><div className={`wrap ${styles.storyGrid}`}>
        <div><h2>{t.home.storyTitle}</h2><p>{t.home.storyText}</p></div>
        <div className={styles.logoCard}><Image src="/images/logo-full.jpg" alt="आईचा फराळ" width={900} height={600} /></div>
      </div></section>

      <section className={styles.section}><div className="wrap">
        <h2>{t.home.stepsTitle}</h2>
        <ol className={styles.steps}><li>{t.home.step1}</li><li>{t.home.step2}</li><li>{t.home.step3}</li></ol>
      </div></section>

      <section className={styles.deliver}><div className={`wrap ${styles.deliverGrid}`}>
        <div><h2>{t.home.deliveryTitle}</h2><p>{t.home.deliveryText}</p></div>
        <Link className={styles.btn} style={{ background: "#8D1715", color: "#FFF8E9" }} href="/delivery">{t.home.deliveryCta}</Link>
      </div></section>

      <section className={styles.section}><div className="wrap">
        <h2>{t.home.reviewsTitle}</h2>
        <div className={styles.empty}><p><b>{t.home.reviewEmpty}</b></p></div>
      </div></section>

      <OrderDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
