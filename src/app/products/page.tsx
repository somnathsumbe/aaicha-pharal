"use client";
import { products } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductsPage() {
  const { t } = useLanguage();
  return (
    <section className="wrap" style={{ padding: "48px 0" }}>
      <h1 style={{ color: "#8D1715", fontSize: "2rem", fontWeight: 800, marginBottom: 12 }}>{t.product.productsTitle}</h1>
      <p style={{ marginBottom: 24 }}>{t.pages.products}</p>
      <ProductGrid products={products} />
    </section>
  );
}
