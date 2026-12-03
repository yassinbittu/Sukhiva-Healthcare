import { ClipboardList, HeartHandshake, Heart, ShieldCheck, Clock, Users } from 'lucide-react';
import { Photo, Reveal, SectionTitle } from './Common';
const items = [[ClipboardList, 'Personalized Care Plans'], [HeartHandshake, 'Patient-Centered Approach'], [Heart, 'Compassionate Professionals'], [ShieldCheck, 'Safe & Hygienic Practices'], [Clock, 'Reliable Support'], [Users, 'Family-Focused Care']];
export default function WhyChooseUs() {
  return (
    <div className="split">
      <div><SectionTitle align="left" eyebrow="Why Choose Us" title="Why Families Choose Sukhiva Healthcare" />
        <div className="why">{items.map(([I, t], n) => <Reveal key={t} delay={n * 60}><div className="why-i"><span className={`ico ${n % 2 ? 'o' : ''}`}><I size={22} /></span>{t}</div></Reveal>)}</div></div>
      <Reveal><Photo name="why-nurse-elder" alt="Nurse with an elderly Indian patient" ratio="4/4.4" /></Reveal>
    </div>
  );
}
