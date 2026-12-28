import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '@/components/Icon';
import { Honeypot, FormError, useLead } from '@/components/LeadForm';

const SKIP = /^\/(admin|thank-you|one-pager|bn)/;

/** Mobile only: send this page's link to your own inbox, to read later on a computer. */
export default function EmailPage() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [state, submit] = useLead('email-page', () => ({ extra: { 'Page title': document.title, 'Page link': location.origin + pathname } }), { thanks: false });
  if (SKIP.test(pathname)) return null;
  return (
    <section className="email-page md:hidden" aria-label="Email me this page">
      <div className="shell py-6">
        {state.status === 'done' ? (
          <p className="text-[15px] text-ink"><Icon className="fa-solid fa-envelope mr-2 text-brand-500" />Sent. Check your inbox for the link to this page.</p>
        ) : !open ? (
          <button type="button" onClick={() => setOpen(true)} className="flex w-full items-center justify-between gap-3 text-left text-[15px] text-ink">
            <span><Icon className="fa-solid fa-envelope mr-2 text-brand-500" />Email me this page</span>
            <span className="text-sm text-slate">Read it later on a computer</span>
          </button>
        ) : (
          <form onSubmit={submit} className="grid gap-3">
            <Honeypot />
            <label htmlFor="email-page" className="text-[15px] text-ink">We send you the link to this page. Nothing else.</label>
            <div className="flex gap-2">
              <input id="email-page" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className="field-x !h-12 min-w-0 flex-1" />
              <button disabled={state.status === 'sending'} className="h-12 rounded-full bg-brand-500 px-5 text-[15px] text-white disabled:opacity-70">{state.status === 'sending' ? 'Sending…' : 'Send'}</button>
            </div>
            <FormError state={state} />
          </form>
        )}
      </div>
    </section>
  );
}
