import Icon from '@/components/Icon';
// Designer-style mockup: tinted stage, browser window and phone, floating chips.
export const TONES = ['tone-violet', 'tone-navy', 'tone-iris', 'tone-dusk'];
export const hostOf = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '').split('/')[0];

export default function DeviceStage({ w, n = 0, as: Tag = 'a', className = '', eager }) {
  const host = w.url && hostOf(w.url);
  const link = Tag === 'a' && w.url ? { href: w.url, target: '_blank', rel: 'noopener', 'aria-label': `Open ${w.title} live site` } : {};
  const load = eager ? {} : { loading: 'lazy' };
  return (
    <Tag {...link} className={`proj-stage group ${w.mobile ? '' : 'no-phone'} ${TONES[n % TONES.length]} ${className}`}>
      <span className="proj-index mono" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
      <div className="proj-browser">
        <div className="proj-bar">
          <span /><span /><span />
          {host && <em><Icon className="fa-solid fa-lock" />{host}</em>}
        </div>
        <div className="proj-screen"><img src={w.cover} alt={`${w.title}, ${w.type} website by Nexolio IT`} {...load} decoding="async" width="1600" height="820" /></div>
      </div>
      {w.mobile && (
        <div className="proj-phone">
          <span className="proj-notch" aria-hidden="true" />
          <div className="proj-phone-screen"><img src={w.mobile} alt={`${w.title} mobile view`} {...load} decoding="async" width="360" height="779" /></div>
        </div>
      )}
      {w.url && <span className="proj-chip proj-chip-live"><span className="live-dot" />Live in production</span>}
      <span className="proj-chip proj-chip-geo">{w.country}</span>
    </Tag>
  );
}
