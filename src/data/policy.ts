export interface PolicySection {
  heading: string;
  paragraphs: string[];
}
// Shipping & returns policy — keep word for word.
export const SHIPPING_RETURNS_POLICY: PolicySection[] = [
  {
    heading: 'Shipping',
    paragraphs: [
      "We deliver within Lagos and to all states in Nigeria. Orders are processed within 1–3 working days after payment is confirmed. Delivery fees depend on your location — we'll contact you by phone or WhatsApp to confirm the fee before your order is dispatched. Lagos deliveries usually arrive within 1–3 working days, and other states within 3–7 working days.",
    ],
  },
  {
    heading: 'Returns & Exchanges',
    paragraphs: [
      'You can request a return or exchange within 7 days of receiving your order. Items must be unworn, unwashed and in their original condition with tags attached. To start a return or exchange, email rexcollection12@gmail.com with your name, order details and the reason.',
      'Refunds are made by bank transfer within 5 working days after we receive and check the returned item. Delivery fees are not refunded, and the customer covers the cost of sending the item back — unless we sent the wrong item or the item is faulty, in which case we cover it.',
    ],
  },
];
export const RETURNS_EMAIL = 'rexcollection12@gmail.com';
