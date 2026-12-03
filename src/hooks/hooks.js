import { useEffect, useRef, useState } from 'react';
export function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Sukhiva Healthcare` : 'Sukhiva Healthcare | Quality Care. Better Life.';
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
export function useInView() {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el || !('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, seen];
}
