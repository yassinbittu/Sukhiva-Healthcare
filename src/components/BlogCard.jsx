import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Photo, Reveal } from './Common';
export const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export default function BlogCard({ post: p }) {
  return (
    <Reveal className="fill"><article className="card">
      <Photo name={`blog-${p.slug}`} alt={p.title} ratio="16/10" className="card-img" />
      <span className="tag">{p.category}</span>
      <h3>{p.title}</h3><p>{p.excerpt}</p>
      <p className="meta"><CalendarDays size={14} /> {fmt(p.date)}</p>
      <Link className="more" to={`/blog/${p.slug}`}>Read More <ArrowRight size={16} /></Link>
    </article></Reveal>
  );
}
