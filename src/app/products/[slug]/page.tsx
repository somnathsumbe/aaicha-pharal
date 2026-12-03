"use client";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <section className="wrap" style={{ padding: "48px 0", display: "grid", gap: 32 }}>
      <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: 20, overflow: "hidden" }}>
        <Image src={product.image} alt={product.name[locale]} fill sizes="100vw" />
      </div>
      <div>
        <h1 style={{ color: "#8D1715", fontSize: "2rem", fontWeight: 800 }}>{product.name[locale]}</h1>
        <p style={{ marginBottom: 16 }}>{product.description[locale]}</p>
        <h2 style={{ fontWeight: 700, marginBottom: 8 }}>{t.product.priceLabel}</h2>
        <ul style={{ paddingLeft: 20 }}>
          {product.variants.map((variant) => (
            <li key={variant.weight}>{variant.weight} — {variant.price != null ? `₹${variant.price}` : t.product.priceTBD}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
