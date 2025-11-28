import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format price in EGP with Arabic locale
export function formatEGP(priceInFils: number): string {
  const priceInEGP = priceInFils / 100;
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceInEGP);
}

// Get numeric value from EGP formatted string
export function parseEGP(formattedPrice: string): number {
  const numericString = formattedPrice.replace(/[^\d.]/g, "");
  return Math.round(parseFloat(numericString) * 100);
}

// Generate WhatsApp message for order
export function generateWhatsAppMessage(
  customerName: string,
  customerPhone: string,
  customerAddress: string,
  items: Array<{ productName: string; quantity: number; price: number }>,
  subtotal: number,
  total: number
): string {
  const itemsList = items
    .map((item) => `• ${item.productName} x${item.quantity} - ${formatEGP(item.price * item.quantity)}`)
    .join("\n");

  const message = `
*طلب جديد من الغزالي*

*بيانات العميل:*
الاسم: ${customerName}
الهاتف: ${customerPhone}
العنوان: ${customerAddress}

*المنتجات:*
${itemsList}

*الإجمالي:*
المجموع الفرعي: ${formatEGP(subtotal)}
الإجمالي: ${formatEGP(total)}

شكراً لك على طلبك!
  `.trim();

  return message;
}

// Open WhatsApp with message
export function openWhatsApp(phoneNumber: string, message: string): void {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank");
}
