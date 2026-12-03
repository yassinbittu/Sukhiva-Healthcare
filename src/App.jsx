import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactPopup from './components/ContactPopup';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Caregivers from './pages/Caregivers';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import { site } from './config/site';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80); return () => clearTimeout(t); }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
function Floating() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 500); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return (<>
    {site.whatsapp && <a className="fab wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>}
    {site.phone && <a className="fab call" href={`tel:${site.phone}`} aria-label="Call now"><Phone /></a>}
    <button className={`fab top ${show ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>
  </>);
}
export default function App() {
  return (<>
    <ScrollManager /><Navbar />
    <main><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/caregivers" element={<Caregivers />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogDetails />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Legal type="privacy" />} />
      <Route path="/terms" element={<Legal type="terms" />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main>
    <Footer /><Floating />
    <ContactPopup />
  </>);
}
