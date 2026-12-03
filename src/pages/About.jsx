import PageHead from '../components/PageHead';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';
import { Photo, Reveal, SectionTitle } from '../components/Common';
import { HeartHandshake, Handshake, Smile, BadgeCheck, ShieldPlus } from 'lucide-react';
import { usePageTitle } from '../hooks/hooks';

const values = [[HeartHandshake, 'Compassion'], [Handshake, 'Trust'], [Smile, 'Respect'], [BadgeCheck, 'Professionalism'], [ShieldPlus, 'Patient Safety']];
export default function About() {
  usePageTitle('About Us', 'Learn about Sukhiva Healthcare: our story, mission, vision and values.');
  return (<>
    <PageHead title="About Us" sub="Bringing Happiness, Comfort and Care to Every Life." />
    <section><div className="wrap split">
      <Reveal><Photo name="about-nurse-elder" alt="Indian nurse assisting an elderly patient" ratio="4/4.4" /></Reveal>
      <Reveal><span className="eyebrow">Who We Are</span><h2>Care That Feels Like Family</h2>
        <p>Sukhiva Healthcare is committed to delivering compassionate, dependable, and personalized healthcare services. We aim to make professional care accessible to individuals and families by bringing quality healthcare support closer to home.</p>
        <h3>Our Story</h3><p>Sukhiva Healthcare was shaped by a simple belief: people heal and live best surrounded by the comfort of home and the warmth of family. We bring professional support to that setting. <span className="tbd">[Client to add the founding story.]</span></p></Reveal>
    </div></section>
    <section className="alt"><div className="wrap two"><Reveal><div className="card"><h3>Our Mission</h3><p>To provide compassionate, reliable, and personalized healthcare that improves the quality of life of every individual we serve.</p></div></Reveal>
      <Reveal delay={100}><div className="card"><h3>Our Vision</h3><p>To become a trusted healthcare partner, bringing comfort, dignity, and better living to every family.</p></div></Reveal></div></section>
    <section><div className="wrap"><SectionTitle eyebrow="Core Values" title="What We Stand For" />
      <div className="grid g5">{values.map(([I, t], n) => <Reveal key={t} delay={n * 60}><div className="card center"><span className="ico mid"><I size={24} /></span><h3>{t}</h3></div></Reveal>)}</div></div></section>
    <section className="gl"><div className="wrap two"><Reveal><span className="eyebrow">Our Philosophy</span><h2>Healthcare Philosophy</h2><p>We put the person first: understanding their needs, preferences and routines, then shaping care around them. Dignity, privacy and safety guide every visit, and families stay informed and involved.</p></Reveal>
      <Reveal><Photo name="philosophy" alt="Caregiver and patient sharing a warm moment" ratio="16/10" /></Reveal></div></section>
    <section><div className="wrap"><WhyChooseUs /></div></section>
    <CTASection title="Let Us Help You Find the Right Care" text="Tell us about your family's needs and our team will get in touch." />
  </>);
}
