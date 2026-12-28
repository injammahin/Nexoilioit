// Inline-SVG icons: only the icons listed here ship (no icon font, no extra CSS).
import {
  faArrowLeft, faArrowRight, faArrowTrendUp, faArrowUp, faArrowUpRightFromSquare, faBagShopping, faBars, faBolt,
  faBriefcase, faBuildingColumns, faBullseye, faChartLine, faChevronRight, faChevronLeft, faEnvelope, faGlobe,
  faGraduationCap, faHeartPulse, faIndustry, faLayerGroup, faMicrophone, faPlane, faRocket, faWandMagicSparkles,
  faXmark, faStar, faQuoteLeft, faLocationDot, faHouse, faTruck, faHandHoldingHeart, faClock, faShieldHalved, faCreditCard, faLock, faCity, faPlus, faCalculator, faMinus, faCalendarDays,
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const ICONS = Object.fromEntries(
  [faArrowLeft, faArrowRight, faArrowTrendUp, faArrowUp, faArrowUpRightFromSquare, faBagShopping, faBars, faBolt,
    faBriefcase, faBuildingColumns, faBullseye, faChartLine, faChevronRight, faChevronLeft, faEnvelope, faGlobe,
    faGraduationCap, faHeartPulse, faIndustry, faLayerGroup, faMicrophone, faPlane, faRocket, faWandMagicSparkles,
    faXmark, faStar, faQuoteLeft, faLocationDot, faHouse, faTruck, faHandHoldingHeart, faClock, faShieldHalved, faCreditCard, faLock, faCity, faPlus, faCalculator, faMinus, faCalendarDays, faWhatsapp, faLinkedin].map((i) => [i.iconName, i.icon])
);
const STYLE_TOKENS = new Set(['fa-solid', 'fa-brands', 'fa-regular']);

/** Accepts Font Awesome-style classes, e.g. <Icon className="fa-solid fa-bolt text-xs" />. */
export default function Icon({ className = '', ...p }) {
  const tokens = className.split(/\s+/);
  const name = tokens.find((t) => t.startsWith('fa-') && !STYLE_TOKENS.has(t))?.slice(3);
  const def = ICONS[name];
  if (!def) return null;
  const [w, h, , , path] = def;
  const rest = tokens.filter((t) => !t.startsWith('fa-')).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`svg-icon ${rest}`} aria-hidden="true" focusable="false" {...p}>
      <path fill="currentColor" d={Array.isArray(path) ? path.join(' ') : path} />
    </svg>
  );
}
