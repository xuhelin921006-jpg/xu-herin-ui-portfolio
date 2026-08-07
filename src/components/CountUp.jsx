import { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, suffix = '', decimals = 0, duration = 1000, className = '' }) {
  const ref = useRef(null);
  const started = useRef(false);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplay(current.toFixed(decimals));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix ? <span className="count-unit">{suffix}</span> : null}
    </span>
  );
}
