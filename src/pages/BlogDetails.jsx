import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHead from '../components/PageHead';
import BlogCard, { fmt } from '../components/BlogCard';
import CTASection from '../components/CTASection';
import { Photo } from '../components/Common';
import NotFound from './NotFound';
import { blogs } from '../data/blogs';
import { usePageTitle } from '../hooks/hooks';
export default function BlogDetails() {
  const { slug } = useParams(); const post = blogs.find((b) => b.slug === slug);
  usePageTitle(post?.title || 'Article not found', post?.excerpt);
  if (!post) return <NotFound />;
  return (<><PageHead title={post.title} crumbs={<><Link to="/blog">Blog</Link> / {post.category}</>} sub={`${post.category} · ${fmt(post.date)}`} />
    <section><div className="wrap prose"><Photo name={`blog-${post.slug}`} alt={post.title} ratio="16/8" />
      {post.body.map((b, i) => (b.startsWith('#') ? <h2 key={i}>{b.slice(1)}</h2> : <p key={i}>{b}</p>))}
      <Link className="btn btn-line" to="/blog"><ArrowLeft size={16} /> All articles</Link></div></section>
    <section className="alt"><div className="wrap"><h2>More to read</h2><div className="grid">{blogs.filter((b) => b.slug !== slug).slice(0, 3).map((p) => <BlogCard key={p.slug} post={p} />)}</div></div></section>
    <CTASection /></>);
}
