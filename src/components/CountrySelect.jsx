import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '@/components/Icon';

// ISO 3166-1 alpha-2 codes; names come from the browser (Intl.DisplayNames), so no big data file ships.
const CODES = 'AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW XK'.split(' ');
const TOP = ['US', 'CA', 'GB', 'NG', 'AU'];

export default function CountrySelect({ name = 'Country', defaultCode = 'US' }) {
  const list = useMemo(() => {
    let dn; try { dn = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { dn = null; }
    const all = CODES.map((c) => ({ c, n: (dn && dn.of(c)) || c })).sort((a, b) => a.n.localeCompare(b.n));
    return [...TOP.map((c) => all.find((x) => x.c === c)), ...all.filter((x) => !TOP.includes(x.c))];
  }, []);
  const [val, setVal] = useState(defaultCode);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [hi, setHi] = useState(0);
  const box = useRef(null), input = useRef(null), ul = useRef(null);

  const shown = q ? list.filter((x) => x.n.toLowerCase().includes(q.toLowerCase()) || x.c.toLowerCase() === q.toLowerCase()) : list;
  const cur = list.find((x) => x.c === val);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const off = (e) => !box.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', off);
    return () => document.removeEventListener('mousedown', off);
  }, [open]);
  useEffect(() => setHi(0), [q]);
  useEffect(() => { ul.current?.children[hi]?.scrollIntoView({ block: 'nearest' }); }, [hi]);

  const pick = (c) => { setVal(c); setOpen(false); setQ(''); };
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(h + 1, shown.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); shown[hi] && pick(shown[hi].c); }
    else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div ref={box} className="relative">
      <input type="hidden" name={name} value={cur?.n || ''} />
      <button type="button" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} className="field-x flex items-center gap-2.5 text-left">
        <span className="cc">{cur?.c}</span><span className="flex-1 truncate">{cur?.n}</span>
        <span className={`text-slate transition ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      {open && (
        <div className="pop-x absolute inset-x-0 top-full z-30 mt-2">
          <div className="flex items-center gap-2 border-b px-3">
            <Icon className="fa-solid fa-globe text-xs text-slate" />
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Search countries…" className="h-11 flex-1 bg-transparent text-sm outline-none" aria-label="Search countries" />
          </div>
          <ul ref={ul} role="listbox" className="max-h-64 overflow-y-auto p-1.5" data-lenis-prevent>
            {shown.length ? shown.map((x, i) => (
              <li key={x.c} role="option" aria-selected={x.c === val} onMouseEnter={() => setHi(i)} onClick={() => pick(x.c)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-[4px] px-2.5 py-2 text-sm ${i === hi ? 'bg-brand-50 text-brand-700' : 'text-ink'} ${!q && i === TOP.length - 1 ? 'mb-1.5 border-b pb-2.5' : ''}`}>
                <span className="cc">{x.c}</span><span className="flex-1">{x.n}</span>{x.c === val && <span className="size-1.5 rounded-full bg-brand-500" />}
              </li>
            )) : <li className="px-3 py-6 text-center text-sm text-slate">No country found</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
