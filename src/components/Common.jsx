import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import { useInView } from '../hooks/hooks';
import { site } from '../config/site';

const photos = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' });
const byName = Object.fromEntries(Object.entries(photos).map(([p, u]) => [p.split('/').pop().replace(/\.\w+$/, ''), u]));

/** Shows src/assets/photos/<name>.(jpg|png|webp) if it exists, otherwise a labelled placeholder. */
export function Photo({ name, alt, ratio = '4/3', icon: Icon = User, className = '' }) {
  const src = byName[name];
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      {src ? <img src={src} alt={alt} loading="lazy" /> : <div className="ph" role="img" aria-label={alt}><Icon size={30} /><span>Photo slot: {name}</span></div>}
    </div>
  );
}
export function Reveal({ children, className = '', delay = 0 }) {
  const [ref, seen] = useInView();
  return <div ref={ref} className={`rv ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
export function SectionTitle({ eyebrow, title, text, align = 'center' }) {
  return <Reveal className={`st ${align}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{text && <p className="lead">{text}</p>}</Reveal>;
}
export function Button({ to, variant = 'orange', children, ...p }) {
  return <Link to={to} className={`btn btn-${variant}`} {...p}>{children}</Link>;
}
/** Renders a config value or a "to be added" placeholder. */
export function Cfg({ k, label, link }) {
  const v = site[k];
  if (!v) return <span className="tbd">{label} to be added</span>;
  const href = link === 'tel' ? `tel:${v}` : link === 'mail' ? `mailto:${v}` : link === 'wa' ? `https://wa.me/${v}` : null;
  return href ? <a href={href} {...(link === 'wa' ? { target: '_blank', rel: 'noreferrer' } : {})}>{v}</a> : <span>{v}</span>;
}
