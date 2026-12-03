import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHead from '../components/PageHead';
import BlogCard, { fmt } from '../components/BlogCard';
import { Photo } from '../components/Common';
import { blogs, blogCategories } from '../data/blogs';
import { usePageTitle } from '../hooks/hooks';
export default function Blog() {
  usePageTitle('Blog', 'Healthcare tips and guidance for families from Sukhiva Healthcare.');
  const [cat, setCat] = useState('All');
  const sorted = [...blogs].sort((a, b) => b.date.localeCompare(a.date));
  const [feat, ...rest] = sorted; const shown = (cat === 'All' ? rest : sorted.filter((p) => p.category === cat));
  return (<><PageHead title="Healthcare Tips for Better Living" />
    <section><div className="wrap">
      {cat === 'All' && <article className="feat"><Photo name={`blog-${feat.slug}`} alt={feat.title} ratio="16/10" /><div><span className="tag">Featured · {feat.category}</span><h2>{feat.title}</h2><p>{feat.excerpt}</p><p className="meta">{fmt(feat.date)}</p><Link className="more" to={`/blog/${feat.slug}`}>Read More <ArrowRight size={16} /></Link></div></article>}
      <div className="tabs">{['All', ...blogCategories].map((c) => <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid">{shown.map((p) => <BlogCard key={p.slug} post={p} />)}</div>
      {!shown.length && <p className="center">No articles in this category yet.</p>}</div></section></>);
}
