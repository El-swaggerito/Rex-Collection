import emailjs from '@emailjs/browser';
export function getEmailEnv() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  return { serviceId, templateId, publicKey };
}
export async function sendCheckoutForm(form: HTMLFormElement) {
  const { serviceId, templateId, publicKey } = getEmailEnv();
  if (!serviceId || !templateId || !publicKey) throw new Error('EmailJS env missing');
  return emailjs.sendForm(serviceId, templateId, form, { publicKey });
}
