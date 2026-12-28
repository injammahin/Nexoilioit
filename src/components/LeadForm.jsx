import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '@/components/Icon';
import CountrySelect from '@/components/CountrySelect';
import { SITE } from '@/data/site';
import { formStart, sendLead } from '@/lib/leads';

/** Hidden field people never see; bots fill it. */
export const Honeypot = () => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
    <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
  </div>
);

export function LeadDone({ dark, name, title = 'Thanks, we have your request.', note }) {
  return (
    <div className={`lead-done ${dark ? 'is-dark' : ''}`} role="status">
      <span className="lead-done-icon"><Icon className="fa-solid fa-rocket" /></span>
      <p className={`mt-5 text-2xl tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>{name ? `Thanks, ${name.split(' ')[0]}.` : title}</p>
      <p className={`mx-auto mt-2 max-w-md text-[15px] leading-6 ${dark ? 'text-white/65' : 'text-slate'}`}>{note || 'A senior engineer will reply within 24 hours with next steps and a time for your free discovery call.'}</p>
      <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className={`mt-6 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm transition ${dark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-brand-50 text-brand-700 hover:bg-brand-100'}`}><Icon className="fa-brands fa-whatsapp" /> Want a faster reply? WhatsApp us</a>
    </div>
  );
}

export const HEARD = ['Google search', 'ChatGPT or another AI', 'LinkedIn', 'Fiverr', 'A friend or client', 'Social media', 'Other'];
/** Optional "How did you find us?" for every form. */
export const HeardSelect = ({ dark, className = '' }) => (
  <select name="heard" defaultValue="" aria-label="How did you find us?" className={`field-x ${dark ? 'field-dark' : ''} heard-x ${className}`}>
    <option value="">How did you find us? (optional)</option>
    {HEARD.map((h) => <option key={h} value={h}>{h}</option>)}
  </select>
);

/** Shared submit logic: returns [state, onSubmit]. */
// Enquiries go on to /thank-you (next steps, booking, a case study; one clean page view per lead in GA4).
// Quotes, checklists, gifts and bookings stay in place: they show their own result.
const STAY = /^(quote|checklist-|virtual-gift|booking|email-page)/;
export function useLead(source, extra, { thanks = !STAY.test(source) } = {}) {
  const navigate = useNavigate();
  const started = useRef(0);
  const [state, setState] = useState({ status: 'idle' });
  useEffect(() => { started.current = formStart(); }, []);
  const onSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'sending') return;
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setState({ status: 'sending' });
    try {
      const x = typeof extra === 'function' ? extra(f) : extra || {};
      // "How did you find us?" goes with every lead, so the dashboard shows which channels work.
      if (f.heard) { x.extra = { ...(x.extra || {}), 'How they found us': f.heard }; delete f.heard; }
      const all = { ...f, ...x };
      await sendLead(source, all, started.current);
      try { sessionStorage.setItem('nx_last_lead', JSON.stringify({ name: all.name, email: all.email, service: all.service || '', source })); } catch { /* ignore */ }
      setState({ status: 'done', name: f.name });
      if (thanks) navigate('/thank-you');
    } catch (err) {
      setState({ status: 'error', error: err.message });
    }
  };
  return [state, onSubmit];
}

export function Submit({ state, children = 'Get a fixed price in 24 hours', className = '' }) {
  const busy = state.status === 'sending';
  return (
    <button type="submit" disabled={busy} className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-7 text-[15px] text-white shadow-[0_8px_24px_-10px_rgba(106,61,240,.7)] transition hover:bg-brand-700 disabled:opacity-70 ${className}`}>
      {busy ? <><span className="spin" aria-hidden="true" /> Sending…</> : <>{children} <Icon className="fa-solid fa-arrow-right text-xs transition group-hover:translate-x-0.5" /></>}
    </button>
  );
}

export const FormError = ({ state, dark }) => state.status === 'error' && <p role="alert" className={`text-sm ${dark ? 'text-rose-300' : 'text-rose-600'}`}>{state.error}</p>;

/**
 * Compact lead form used in the CTA band, blog posts, popup and package pages.
 * variant: 'light' | 'dark'. fields: which optional fields to show.
 */
export default function LeadForm({ source, dark, service, extra, fields = ['phone', 'message'], cta = 'Get a fixed price in 24 hours', note, title, className = '', narrow }) {
  const [state, onSubmit] = useLead(source, (f) => ({ service: f.service || service, ...(typeof extra === 'function' ? extra(f) : extra) }));
  if (state.status === 'done') return <LeadDone dark={dark} name={state.name} note={note} />;
  const fx = `field-x ${dark ? 'field-dark' : ''}`;
  // Balanced first row: 3 fields sit side by side, 2 or 4 fields in pairs (never a lone gap).
  const n = 2 + fields.filter((f) => f === 'phone' || f === 'country').length;
  // narrow: in a side column, name + email share a row and the third field takes the full width
  const cols = n === 3 && !narrow ? 'sm:grid-cols-2 md:grid-cols-3' : 'sm:grid-cols-2';
  const wide = narrow && n === 3 ? 'sm:col-span-2' : '';
  return (
    <form onSubmit={onSubmit} className={`lead-form relative grid gap-3 ${dark ? 'is-dark' : ''} ${className}`}>
      {title && <p className={`text-xl tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>{title}</p>}
      <Honeypot />
      <div className={`lead-row grid gap-3 ${cols}`}>
        <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className={fx} />
        <input name="email" type="email" required autoComplete="email" placeholder="Work email" aria-label="Work email" className={fx} />
        {fields.includes('phone') && <input name="phone" type="tel" autoComplete="tel" placeholder="WhatsApp (optional)" aria-label="WhatsApp or phone" className={`${fx} ${wide}`} />}
        {fields.includes('country') && <div className={dark ? 'cs-dark' : ''}><CountrySelect name="country" /></div>}
      </div>
      {fields.includes('message') && <textarea name="message" rows={3} placeholder="What do you want to build? A sentence is enough." aria-label="What do you want to build?" className={`${fx} min-h-[96px] resize-none py-3`} />}
      <HeardSelect dark={dark} />
      <FormError state={state} dark={dark} />
      <div className="lead-actions">
        <Submit state={state}>{cta}</Submit>
        <p className={`flex items-center gap-2 text-[13px] ${dark ? 'text-white/55' : 'text-slate'}`}><span className="live-dot" />Free, no obligation · or <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-brand-500">WhatsApp us</a></p>
      </div>
    </form>
  );
}
