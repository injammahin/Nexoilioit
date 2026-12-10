import Icon from '@/components/Icon';
import Ribbons from '@/components/Ribbons';

// Brand-themed, code-drawn illustrations for each service (no stock photos).
const Win = ({ title, className = '', children }) => (
  <div className={`sv-win ${className}`}>
    <div className="flex items-center gap-1.5 border-b px-3 py-2"><i /><i /><i />{title && <span className="ml-2 text-[11px] text-slate">{title}</span>}</div>
    {children}
  </div>
);
const Line = ({ w, c = 'bg-line' }) => <span className={`block h-2 rounded-full ${c}`} style={{ width: w }} />;
const Bars = ({ vals, className = '' }) => (
  <div className={`flex h-full items-end gap-[6%] ${className}`}>
    {vals.map((v, i) => <span key={i} className="sv-bar flex-1 rounded-t-[3px]" style={{ height: `${v}%`, '--d': `${i * 70}ms` }} />)}
  </div>
);
const Ring = ({ label, pct }) => (
  <div className="flex flex-col items-center gap-2">
    <svg viewBox="0 0 36 36" className="size-14 -rotate-90"><circle cx="18" cy="18" r="15.5" fill="none" stroke="#ece8fd" strokeWidth="3" /><circle className="sv-ring" cx="18" cy="18" r="15.5" fill="none" stroke="url(#svg-g)" strokeWidth="3" strokeLinecap="round" pathLength="100" style={{ '--pct': pct }} /></svg>
    <span className="text-[11px] text-slate">{label}</span>
  </div>
);

const SCENES = {
  'web-platforms': () => (
    <>
      <Win title="yourbrand.com" className="absolute left-[8%] top-[10%] w-[70%]">
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between"><span className="h-3 w-16 rounded-full bg-ink/80" /><span className="flex gap-2"><Line w="28px" /><Line w="28px" /><Line w="28px" /></span></div>
          <div className="pt-4"><Line w="70%" c="bg-ink/80 !h-3" /><div className="h-2" /><Line w="50%" c="bg-[linear-gradient(90deg,#6a3df0,#b14dff)] !h-3" /></div>
          <Line w="80%" /><Line w="60%" />
          <span className="mt-2 inline-block h-6 w-24 rounded-full bg-brand-500" />
        </div>
      </Win>
      <Win title="Core Web Vitals" className="sv-float absolute bottom-[9%] right-[7%] w-[52%]">
        <div className="flex justify-around px-3 py-4"><Ring label="Speed" pct={96} /><Ring label="SEO" pct={100} /><Ring label="Access." pct={98} /></div>
      </Win>
    </>
  ),
  'saas-products': () => (
    <Win title="app.dashboard" className="absolute inset-x-[7%] top-[10%] bottom-[10%]">
      <div className="grid h-[calc(100%-33px)] grid-cols-[22%_1fr]">
        <div className="space-y-3 border-r p-4">{[60, 80, 50, 70, 55].map((w, i) => <Line key={i} w={`${w}%`} c={i === 1 ? 'bg-brand-500' : 'bg-line'} />)}</div>
        <div className="flex flex-col gap-3 p-4">
          <div className="grid grid-cols-3 gap-3">{['MRR', 'Users', 'Churn'].map((k, i) => (
            <div key={k} className="rounded-[4px] border p-3"><span className="text-[10px] text-slate">{k}</span><span className="mt-1 block text-lg text-ink">{['$48k', '12.4k', '1.2%'][i]}</span></div>
          ))}</div>
          <div className="flex-1 rounded-[4px] border p-3"><Bars vals={[35, 50, 42, 64, 58, 76, 70, 88, 82, 96]} /></div>
        </div>
      </div>
    </Win>
  ),
  'ai-automation': () => (
    <div className="absolute inset-0 grid place-items-center">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <path className="sv-flow" d="M95 80 C 160 80, 150 150, 200 150" /><path className="sv-flow" d="M95 220 C 160 220, 150 150, 200 150" />
        <path className="sv-flow" d="M200 150 C 250 150, 240 80, 305 80" /><path className="sv-flow" d="M200 150 C 250 150, 240 220, 305 220" />
      </svg>
      {[['fa-envelope', 'New lead', 'left-[6%] top-[19%]'], ['fa-globe', 'Web form', 'left-[6%] bottom-[19%]'], ['fa-layer-group', 'CRM updated', 'right-[6%] top-[19%]'], ['fa-whatsapp', 'Reply sent', 'right-[6%] bottom-[19%]']].map(([ic, t, pos]) => (
        <div key={t} className={`sv-node absolute ${pos}`}><Icon className={`${ic.includes('whatsapp') ? 'fa-brands' : 'fa-solid'} ${ic} text-brand-500`} /> {t}</div>
      ))}
      <div className="sv-core relative"><Icon className="fa-solid fa-wand-magic-sparkles text-xl" /><span className="mt-1 text-xs">AI agent</span></div>
    </div>
  ),
  ecommerce: () => (
    <>
      <Win className="absolute left-[8%] top-[10%] w-[46%]">
        <div className="p-4">
          <div className="aspect-square rounded-[4px] bg-[linear-gradient(135deg,#efeaff,#fde7f3)] p-6"><div className="h-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#b9a4ff,#6a3df0)] opacity-80" /></div>
          <p className="mt-3 text-sm text-ink">Wireless headphones</p>
          <div className="mt-1 flex items-center justify-between"><span className="text-sm text-slate">$129.00</span><span className="rounded-full bg-ink px-3 py-1 text-[11px] text-white">Add to cart</span></div>
        </div>
      </Win>
      <Win title="Checkout" className="absolute right-[7%] top-[22%] w-[42%]">
        <div className="space-y-3 p-4 text-[12px]">
          <div className="flex justify-between text-slate"><span>Subtotal</span><span>$129.00</span></div>
          <div className="flex justify-between text-slate"><span>Shipping</span><span>Free</span></div>
          <div className="flex justify-between border-t pt-3 text-ink"><span>Total</span><span>$129.00</span></div>
          <span className="block rounded-full bg-brand-500 py-2 text-center text-white">Pay now</span>
        </div>
      </Win>
      <div className="sv-node sv-float absolute bottom-[12%] right-[12%]"><span className="size-2 rounded-full bg-emerald-500" /> Order #1042 paid</div>
    </>
  ),
  'growth-marketing': () => (
    <>
      <Win title="Search" className="absolute left-[7%] top-[10%] w-[66%]">
        <div className="space-y-4 p-5">
          <div className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] text-slate"><Icon className="fa-solid fa-globe text-[10px]" /> web development agency</div>
          <div><span className="text-[11px] text-emerald-600">yourbrand.com</span><p className="text-[15px] text-brand-600">Your Brand: Websites that win customers</p><Line w="90%" /><div className="h-1.5" /><Line w="65%" /></div>
          <div className="opacity-50"><Line w="40%" c="bg-brand-200" /><div className="h-1.5" /><Line w="80%" /></div>
        </div>
      </Win>
      <Win title="Organic traffic" className="sv-float absolute bottom-[8%] right-[7%] w-[52%]">
        <svg viewBox="0 0 200 80" className="block w-full p-3"><path d="M0 70 C 30 66, 50 60, 70 52 S 110 40, 130 30 S 170 12, 200 6 L200 80 L0 80Z" fill="url(#svg-a)" /><path className="sv-draw" d="M0 70 C 30 66, 50 60, 70 52 S 110 40, 130 30 S 170 12, 200 6" fill="none" stroke="url(#svg-g)" strokeWidth="2.5" pathLength="100" /></svg>
      </Win>
    </>
  ),
  'lead-generation': () => (
    <Win title="Pipeline" className="absolute inset-x-[9%] top-[13%]">
      <div className="space-y-4 p-6">
        {[['Visitors', 100], ['Qualified leads', 68], ['Meetings booked', 42], ['Won deals', 24]].map(([t, w], i) => (
          <div key={t}>
            <div className="mb-1.5 text-[12px] text-slate">{t}</div>
            <div className="h-7 rounded-[4px] bg-mist"><span className="sv-fill block h-full rounded-[4px]" style={{ width: `${w}%`, '--d': `${i * 120}ms` }} /></div>
          </div>
        ))}
      </div>
    </Win>
  ),
};

export default function ServiceVisual({ slug }) {
  const Scene = SCENES[slug] || SCENES['web-platforms'];
  return (
    <div className="sv relative aspect-[4/3] overflow-hidden rounded-[5px] border" data-reveal>
      <svg width="0" height="0" className="absolute" aria-hidden="true"><defs>
        <linearGradient id="svg-g" x1="0" x2="1"><stop offset="0" stopColor="#6a3df0" /><stop offset="1" stopColor="#d946ef" /></linearGradient>
        <linearGradient id="svg-a" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6a3df0" stopOpacity=".25" /><stop offset="1" stopColor="#6a3df0" stopOpacity="0" /></linearGradient>
      </defs></svg>
      <Ribbons strands={34} className="ribbons-sv" />
      <div className="absolute inset-0"><Scene /></div>
    </div>
  );
}
