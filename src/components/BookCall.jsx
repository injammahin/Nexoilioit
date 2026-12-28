import { useMemo, useState } from 'react';
import Icon from '@/components/Icon';

// Free 30-minute discovery call. Slots are our working hours in Dhaka (10:00-22:00, UTC+6),
// shown in the visitor's own time zone. The choice is sent with the enquiry as hidden fields.
const OPEN_UTC = 4, CLOSE_UTC = 16, DAYS = 10, LEAD_HOURS = 12;
const tz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } };
const fmt = (d, o, zone) => d.toLocaleString('en-GB', { ...o, ...(zone ? { timeZone: zone } : {}) });

function days() {
  const out = [], now = Date.now(), d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  while (out.length < DAYS) {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = d.getUTCDay(); if (wd === 5 || wd === 6) continue; // Friday & Saturday weekend in Dhaka
    const slots = [];
    for (let h = OPEN_UTC; h < CLOSE_UTC; h++) for (const m of [0, 30]) {
      const t = new Date(d); t.setUTCHours(h, m);
      if (+t - now > LEAD_HOURS * 3600e3) slots.push(t);
    }
    if (slots.length) out.push({ key: d.toISOString().slice(0, 10), slots });
  }
  return out;
}

export default function BookCall() {
  const [on, setOn] = useState(false);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(null);
  const list = useMemo(() => (on ? days() : []), [on]);
  const zone = useMemo(tz, []);
  const cur = list[day];
  const label = slot && `${fmt(slot, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })} (${zone})`;

  return (
    <div className="book md:col-span-2">
      <button type="button" className={`book-toggle ${on ? 'is-on' : ''}`} onClick={() => { setOn(!on); if (on) setSlot(null); }} aria-expanded={on}>
        <span className="book-ic"><Icon className="fa-solid fa-calendar-days" /></span>
        <span className="min-w-0 flex-1 text-left"><span className="block text-ink">Book a free 30-minute call</span><span className="block text-sm text-slate">{slot ? label : 'Optional. Pick a time that suits you.'}</span></span>
        <Icon className={`fa-solid ${on ? 'fa-minus' : 'fa-plus'} text-xs text-slate`} />
      </button>
      {on && (
        <div className="book-panel">
          <div className="book-days" role="tablist" aria-label="Day">
            {list.map((d, i) => {
              const t = d.slots[0];
              return (
                <button key={d.key} type="button" role="tab" aria-selected={i === day} className={`book-day ${i === day ? 'is-on' : ''}`} onClick={() => { setDay(i); setSlot(null); }}>
                  <span className="text-xs">{fmt(t, { weekday: 'short' })}</span><span className="text-lg leading-none text-ink">{fmt(t, { day: 'numeric' })}</span><span className="text-xs">{fmt(t, { month: 'short' })}</span>
                </button>
              );
            })}
          </div>
          <div className="book-slots" role="listbox" aria-label="Time">
            {cur?.slots.map((t) => (
              <button key={+t} type="button" role="option" aria-selected={slot && +slot === +t} className={`book-slot ${slot && +slot === +t ? 'is-on' : ''}`} onClick={() => setSlot(t)}>
                {fmt(t, { hour: 'numeric', minute: '2-digit', hour12: true })}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate">Times shown in your time zone: {zone}. We confirm by email within a few hours.</p>
        </div>
      )}
      {slot && <>
        <input type="hidden" name="call_local" value={label} />
        <input type="hidden" name="call_dhaka" value={`${fmt(slot, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }, 'Asia/Dhaka')} (Dhaka)`} />
        <input type="hidden" name="call_utc" value={slot.toISOString()} />
      </>}
    </div>
  );
}
