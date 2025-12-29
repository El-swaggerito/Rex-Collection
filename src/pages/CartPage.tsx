import React, { useMemo, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatNGN } from '../utils/currency';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash, Loader2 } from 'lucide-react';
import { sendCheckoutForm, getEmailEnv } from '../services/email';
import { useToast } from '../components/ToastProvider';
export function CartPage() {
  const { items, total, remove, clear } = useCart();
  const [showItems, setShowItems] = useState(false);
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [instructions, setInstructions] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const { show } = useToast();
  const { serviceId, templateId, publicKey } = getEmailEnv();
  const envReady = !!serviceId && !!templateId && !!publicKey;
  const steps = useMemo(() => {
    const deliveryValid = validateName(fullName) && validateAddress(address) && validatePhone(phone) && validateEmail(email);
    return { deliveryValid };
  }, [fullName, address, phone, email]);
  function validateName(v: string) {
    return v.trim().length >= 2;
  }
  function validateAddress(v: string) {
    const t = v.trim();
    return t.length >= 10 && /\s/.test(t);
  }
  function validatePhone(v: string) {
    return /^\+?\d{10,15}$/.test(v.trim());
  }
  function validateEmail(v: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  }
  const canSubmit = steps.deliveryValid && items.length > 0;
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || !formRef.current) return;
    setSubmitting(true);
    const itemsSummary = items.map(i => `${i.name}${i.variant ? ` (${i.variant})` : ''} x${i.qty}`).join('; ');
    const hiddenItems = itemsSummary;
    const form = formRef.current;
    const itemsInput = form.querySelector('input[name="order_items"]') as HTMLInputElement;
    const totalInput = form.querySelector('input[name="order_total"]') as HTMLInputElement;
    const fromNameInput = form.querySelector('input[name="from_name"]') as HTMLInputElement;
    const replyToInput = form.querySelector('input[name="reply_to"]') as HTMLInputElement;
    const messageInput = form.querySelector('input[name="message"]') as HTMLInputElement;
    const orderSummaryInput = form.querySelector('input[name="order_summary"]') as HTMLInputElement;
    const limit = (s: string, max = 30000) => s.length > max ? s.slice(0, max - 20) + '... [truncated]' : s;
    if (itemsInput) itemsInput.value = limit(hiddenItems, 10000);
    if (totalInput) totalInput.value = formatNGN(total);
    if (fromNameInput) fromNameInput.value = fullName;
    if (replyToInput) replyToInput.value = email;
    if (orderSummaryInput) orderSummaryInput.value = `Total: ${formatNGN(total)} | Items: ${itemsSummary}`;
    if (messageInput) messageInput.value = limit(
      `Order Total: ${formatNGN(total)}\nItems: ${itemsSummary}\nAddress: ${address}\nPhone: ${phone}\nInstructions: ${instructions || '-'}\nPayment: Please send screenshot of payment to rexcollection12@gmail.com`,
      20000
    );
    try {
      const res = await sendCheckoutForm(form);
      if (res.status === 200) {
        show('Order submitted');
        setSubmitted(true);
        clear();
        setFullName('');
        setAddress('');
        setPhone('');
        setEmail('');
        setInstructions('');
        try {
          form.reset();
        } catch {}
      } else {
        show(`Submission failed (${res.status})`);
      }
    } catch (err: any) {
      console.error('EmailJS submission error', err);
      show(err?.text ?? 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  }
  return <div className="pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold">Checkout</h1>
              <div className="mt-4 flex items-center gap-3">
                <span className={`px-3 py-1 text-xs rounded ${steps.deliveryValid ? 'bg-black text-white' : 'bg-gray-200 text-gray-700'}`}>1. Delivery</span>
                <span className="px-3 py-1 text-xs rounded bg-black text-white">2. Payment</span>
                <span className={`px-3 py-1 text-xs rounded ${canSubmit ? 'bg-black text-white' : 'bg-gray-200 text-gray-700'}`}>3. Review</span>
              </div>
            </div>
            <form ref={formRef} onSubmit={onSubmit} className="space-y-10" encType="multipart/form-data">
              <section>
                <h2 className="text-xl font-semibold mb-4">Delivery Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Full name</label>
                    <input name="customer_name" value={fullName} onChange={e => setFullName(e.target.value)} className={`w-full border px-4 py-3 ${fullName && !validateName(fullName) ? 'border-red-500' : 'border-gray-200'}`} placeholder="e.g., Ridwan Babalola" />
                    {fullName && !validateName(fullName) && <p className="text-xs text-red-600 mt-1">Enter at least 2 characters</p>}
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Contact phone</label>
                    <input name="customer_phone" value={phone} onChange={e => setPhone(e.target.value)} className={`w-full border px-4 py-3 ${phone && !validatePhone(phone) ? 'border-red-500' : 'border-gray-200'}`} placeholder="+2348012345678" />
                    {phone && !validatePhone(phone) && <p className="text-xs text-red-600 mt-1">Enter 10–15 digits, optional +</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-600 mb-2">Delivery address</label>
                    <input name="customer_address" value={address} onChange={e => setAddress(e.target.value)} className={`w-full border px-4 py-3 ${address && !validateAddress(address) ? 'border-red-500' : 'border-gray-200'}`} placeholder="Street, City, State" />
                    {address && !validateAddress(address) && <p className="text-xs text-red-600 mt-1">Include street and city; min 10 chars</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-600 mb-2">Email</label>
                    <input name="customer_email" value={email} onChange={e => setEmail(e.target.value)} className={`w-full border px-4 py-3 ${email && !validateEmail(email) ? 'border-red-500' : 'border-gray-200'}`} placeholder="you@example.com" />
                    {email && !validateEmail(email) && <p className="text-xs text-red-600 mt-1">Enter a valid email</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-600 mb-2">Special instructions (optional)</label>
                    <textarea name="customer_instructions" value={instructions} onChange={e => setInstructions(e.target.value)} className="w-full border border-gray-200 px-4 py-3 h-24" placeholder="e.g., Leave with security at front gate" />
                  </div>
                </div>
              </section>
              <section>
                <h2 className="text-xl font-semibold mb-4">Payment Verification</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-700 mb-3">Please send your payment screenshot to <a href="mailto:rexcollection12@gmail.com" className="underline">rexcollection12@gmail.com</a>. We will verify and contact you.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded">
                    <p className="text-sm text-gray-500 mb-2">Payment details</p>
                    <div className="space-y-1">
                      <p className="font-medium">Account Number: 9070876760</p>
                      <p className="font-medium">Bank Name: Opay</p>
                      <p className="font-medium">Account Name: Ridwan Bolaji Babalola</p>
                    </div>
                  </div>
                </div>
              </section>
              <div>
                <input type="hidden" name="order_items" />
                <input type="hidden" name="order_total" />
                <input type="hidden" name="from_name" />
                <input type="hidden" name="reply_to" />
                <input type="hidden" name="message" />
                <input type="hidden" name="order_summary" />
                <button disabled={!canSubmit || submitting} aria-busy={submitting} className={`w-full md:w-auto px-6 py-3 font-medium ${(!canSubmit || submitting) ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-black text-white'}`} type="submit" onClick={() => {
                  console.log('Checkout submit clicked', { fullName, phone, email, address, instructions, items, total });
                }}>
                  {submitting ? <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</span> : 'Submit Order'}
                </button>
                {!envReady && <p className="mt-2 text-xs text-red-600">EmailJS is not fully configured. Please set service, template and public keys.</p>}
              </div>
            </form>
          </div>
          <div className="w-full lg:w-96">
            <div className="flex items-center justify-between lg:hidden">
              <h2 className="text-xl font-semibold">Cart</h2>
              <button onClick={() => setShowItems(s => !s)} className="text-sm underline">{showItems ? 'Hide' : 'Show'}</button>
            </div>
            <div className="hidden lg:block">
              <h2 className="text-xl font-semibold mb-4">Your Items</h2>
            </div>
            <AnimatePresence>
              {(showItems || typeof window !== 'undefined' && window.innerWidth >= 1024) && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="border border-gray-200 rounded p-4 space-y-4">
                  {items.length === 0 && <p className="text-gray-500 text-sm">Your cart is empty.</p>}
                  {items.map(i => <div key={i.id + (i.variant ?? '')} className="flex items-center gap-3">
                      <img src={i.image} alt={i.name} className={`w-16 h-16 ${i.imageFit === 'contain' ? 'object-contain p-1 bg-white' : 'object-cover'} border border-gray-200`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{i.name}{i.variant ? ` · ${i.variant}` : ''}</p>
                        <p className="text-xs text-gray-600">Qty: {i.qty}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-sm font-medium">{formatNGN(i.price * i.qty)}</p>
                        <button className="p-1 text-gray-500 hover:text-black" aria-label="Remove item" onClick={() => remove(i.id, i.variant)}>
                          <Trash className="h-4 w-4" />
                        </button>
                      </div>
                    </div>)}
                  <div className="pt-2 border-t border-gray-100 flex justify-between">
                    <span className="text-sm text-gray-600">Total</span>
                    <span className="text-sm font-semibold">{formatNGN(total)}</span>
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {submitted && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setSubmitted(false)}>
            <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} className="bg-white w-[90%] max-w-md rounded p-6" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-bold mb-2">Order Submitted</h3>
              <p className="text-gray-600 mb-4">Thank you. We will review your payment and contact you for delivery.</p>
              <button className="w-full bg-black text-white px-4 py-2" onClick={() => setSubmitted(false)}>Close</button>
            </motion.div>
          </motion.div>}
      </AnimatePresence>
    </div>;
}
