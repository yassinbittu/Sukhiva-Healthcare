import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials as T } from '../data/testimonials';

export default function TestimonialSlider() {
  const [i, setI] = useState(0); const [pause, setPause] = useState(false);
  const go = (d) => setI((x) => (x + d + T.length) % T.length);
  useEffect(() => { if (pause) return; const t = setInterval(() => setI((x) => (x + 1) % T.length), 6000); return () => clearInterval(t); }, [pause]);
  const t = T[i];
  return (
    <div className="slider" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} aria-roledescription="carousel">
      <figure className="tcard" key={i} aria-live="polite">
        <div className="stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={18} fill="currentColor" />)}</div>
        <blockquote>{t.text}</blockquote>
        <span className="tag">SAMPLE PLACEHOLDER</span>
        <figcaption><span className="av">{t.name.split(' ').map((w) => w[0]).join('')}</span><span><b>{t.name}</b><small>{t.service}</small></span></figcaption>
      </figure>
      <div className="sbtn"><button onClick={() => go(-1)} aria-label="Previous testimonial"><ChevronLeft /></button>
        <span className="dots">{T.map((_, n) => <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Testimonial ${n + 1}`} />)}</span>
        <button onClick={() => go(1)} aria-label="Next testimonial"><ChevronRight /></button></div>
    </div>
  );
}
