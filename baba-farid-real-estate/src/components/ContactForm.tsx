import { FormEvent, useState } from 'react';
import { MessageCircle, AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../data/properties';

interface ContactFormProps {
  defaultSubject?: string;
  compact?: boolean;
}

export function ContactForm({ defaultSubject = '', compact = false }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Residential Properties');
  const [budget, setBudget] = useState('₹50 Lakh – ₹1 Cr (Sample)');
  const [message, setMessage] = useState(
    defaultSubject ? `I would like to enquire about: ${defaultSubject}` : ''
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [demoNoticeShown, setDemoNoticeShown] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = 'Please share a short note about your requirement.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const composedMessage = `Hello Baba Farid Real Estate,\nName: ${name.trim()}\nPhone: ${phone.trim()}\nInterest: ${category}\nIndicative Budget: ${budget}\nEnquiry: ${message.trim()}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setDemoNoticeShown(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl border border-[#D7B56D]/22 bg-[#0B1018]/90 backdrop-blur-xl ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-9'
      } shadow-luxury-card`}
    >
      <div className="mb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D7B56D]">
          Direct Property Enquiry
        </p>
        <h3 className="mt-2 font-serif text-3xl text-[#F5F3EE]">
          Request a Private Consultation
        </h3>
        <p className="mt-1.5 text-xs text-[#F5F3EE]/58">
          Demo form validation is active with no backend server attached. Use the WhatsApp
          button below to send your enquiry straight to {BRAND.phoneDisplay}.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor={`bf-name-${compact ? 'c' : 'f'}`}
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE]/70"
          >
            Full Name *
          </label>
          <input
            id={`bf-name-${compact ? 'c' : 'f'}`}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setDemoNoticeShown(false);
            }}
            placeholder="Your full name"
            className={`w-full rounded-xl border bg-[#071426]/65 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/32 focus:outline-none focus:ring-1 ${
              errors.name
                ? 'border-rose-400 focus:ring-rose-400'
                : 'border-[#F5F3EE]/16 focus:border-[#D7B56D] focus:ring-[#D7B56D]'
            }`}
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-300">
              <AlertCircle className="h-3 w-3" /> {errors.name}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor={`bf-phone-${compact ? 'c' : 'f'}`}
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE]/70"
          >
            Phone Number *
          </label>
          <input
            id={`bf-phone-${compact ? 'c' : 'f'}`}
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setDemoNoticeShown(false);
            }}
            placeholder="+91 98XXX XXXXX"
            className={`w-full rounded-xl border bg-[#071426]/65 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/32 focus:outline-none focus:ring-1 ${
              errors.phone
                ? 'border-rose-400 focus:ring-rose-400'
                : 'border-[#F5F3EE]/16 focus:border-[#D7B56D] focus:ring-[#D7B56D]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-300">
              <AlertCircle className="h-3 w-3" /> {errors.phone}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor={`bf-cat-${compact ? 'c' : 'f'}`}
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE]/70"
          >
            Property Category
          </label>
          <select
            id={`bf-cat-${compact ? 'c' : 'f'}`}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[#F5F3EE]/16 bg-[#071426] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#D7B56D] focus:outline-none"
          >
            {BRAND.categories.map((cat) => (
              <option key={cat} value={cat} className="bg-[#071426]">
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div>
          <label
            htmlFor={`bf-budget-${compact ? 'c' : 'f'}`}
            className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE]/70"
          >
            Budget Range (Demo)
          </label>
          <select
            id={`bf-budget-${compact ? 'c' : 'f'}`}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-[#F5F3EE]/16 bg-[#071426] px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#D7B56D] focus:outline-none"
          >
            <option className="bg-[#071426]">Under ₹50 Lakh (Sample)</option>
            <option className="bg-[#071426]">₹50 Lakh – ₹1 Cr (Sample)</option>
            <option className="bg-[#071426]">₹1 Cr – ₹2.5 Cr (Sample)</option>
            <option className="bg-[#071426]">Above ₹2.5 Cr (Sample)</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mt-4">
        <label
          htmlFor={`bf-msg-${compact ? 'c' : 'f'}`}
          className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE]/70"
        >
          Your Requirement *
        </label>
        <textarea
          id={`bf-msg-${compact ? 'c' : 'f'}`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setDemoNoticeShown(false);
          }}
          placeholder="Preferred area in Faridkot, plot size in Gajj, or timeline..."
          className={`w-full rounded-xl border bg-[#071426]/65 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/32 focus:outline-none focus:ring-1 ${
            errors.message
              ? 'border-rose-400 focus:ring-rose-400'
              : 'border-[#F5F3EE]/16 focus:border-[#D7B56D] focus:ring-[#D7B56D]'
          }`}
        />
        {errors.message && (
          <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-300">
            <AlertCircle className="h-3 w-3" /> {errors.message}
          </p>
        )}
      </div>

      {/* Honest Demo Validation Outcome (never fakes backend submission!) */}
      {demoNoticeShown && (
        <div className="mt-4 rounded-2xl border border-[#D7B56D]/45 bg-[#D7B56D]/10 p-4 text-xs text-[#F4ECCB]">
          <p className="flex items-center gap-2 font-semibold text-[#D7B56D]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Details Validated (Demo Preview — Not Sent to a Server)
          </p>
          <p className="mt-1.5 leading-relaxed text-[#F5F3EE]/82">
            Because this showcase runs without a live backend API, your message has not been
            stored on a server. Tap <strong>Send via WhatsApp</strong> below to deliver this
            pre-filled enquiry directly to Baba Farid Real Estate.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="flex-1 rounded-full border border-[#D7B56D]/55 bg-[#071426] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B56D] transition-colors hover:bg-[#D7B56D]/14"
        >
          Validate Enquiry
        </button>
        <a
          href={buildWhatsAppLink(
            name.trim() && message.trim()
              ? composedMessage
              : 'Hello Baba Farid Real Estate, I would like to enquire about properties in Faridkot.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
        >
          <MessageCircle className="h-4 w-4" />
          Send via WhatsApp
        </a>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#F5F3EE]/50">
        <Phone className="h-3.5 w-3.5 text-[#D7B56D]" />
        <span>Prefer a call?</span>
        <a href={BRAND.phoneHref} className="text-[#D7B56D] hover:underline">
          {BRAND.phoneDisplay}
        </a>
      </div>
    </form>
  );
}
