import type { CartLine, CustomerDetails, Locale } from "@/types/catalog";

const BUSINESS_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER ?? "919028787219";

const orderCopy: Record<Locale, { greeting: string; request: string; total: string; name: string; mobile: string; address: string; note: string; confirm: string; signoff: string }> = {
  mr: { greeting: "नमस्कार आईचा फराळ!", request: "मला खालील पदार्थ ऑर्डर करायचे आहेत:", total: "एकूण", name: "नाव", mobile: "मोबाईल", address: "डिलिव्हरी पत्ता", note: "सूचना", confirm: "कृपया माझी ऑर्डर कन्फर्म करा.", signoff: "आईचा फराळ - एकदा खाल, पुन्हा मागाल!" },
  hi: { greeting: "नमस्ते, आईचा फराळ!", request: "मैं नीचे दिए गए उत्पाद ऑर्डर करना चाहता/चाहती हूँ:", total: "कुल", name: "नाम", mobile: "मोबाइल", address: "डिलीवरी का पता", note: "निर्देश", confirm: "कृपया मेरे ऑर्डर की पुष्टि करें।", signoff: "आईचा फराळ - एक बार खाएं, बार-बार मंगाएं!" },
  en: { greeting: "Hello, Aai's Pharal!", request: "I'd like to order the following items:", total: "Total", name: "Name", mobile: "Mobile", address: "Delivery address", note: "Instructions", confirm: "Please confirm my order.", signoff: "Aai's Pharal - Taste it once, you'll order again!" }
};

export function buildOrderMessage(lines: CartLine[], customer: CustomerDetails, locale: Locale = "mr"): string {
  const copy = orderCopy[locale];
  const itemLines = lines.map((line, index) => {
    const price = line.unitPrice != null ? ` - ₹${line.unitPrice}` : "";
    return `${index + 1}. ${line.productName} - ${line.variantWeight}${price} - Qty ${line.quantity}`;
  }).join("\n");
  const total = lines.every((line) => line.unitPrice != null)
    ? lines.reduce((sum, line) => sum + (line.unitPrice ?? 0) * line.quantity, 0)
    : null;
  return [
    copy.greeting, "", copy.request, itemLines, "",
    total != null ? `${copy.total}: ₹${total}` : "",
    `${copy.name}: ${customer.name}`,
    `${copy.mobile}: ${customer.mobile}`,
    `${copy.address}: ${customer.address}`,
    customer.instructions ? `${copy.note}: ${customer.instructions}` : "",
    "", copy.confirm, "", copy.signoff
  ].filter(Boolean).join("\n");
}

export function buildWhatsAppUrl(message: string, number: string = BUSINESS_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function normalizeIndianMobile(raw: string): string | null {
  const cleaned = raw.replace(/[\s-]/g, "").replace(/^(\+?91|0)/, "");
  return /^[6-9]\d{9}$/.test(cleaned) ? cleaned : null;
}
