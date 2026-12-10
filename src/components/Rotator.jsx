import { useEffect, useState } from 'react';

/** Vertically rotating words with a smooth slide + blur. */
export default function Rotator({ words, ms = 2400 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), ms);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotator">
      <span key={i} className="rotator-word text-grad">{words[i]}</span>
    </span>
  );
}
