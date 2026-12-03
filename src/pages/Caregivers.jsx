import { useState } from 'react';
import PageHead from '../components/PageHead';
import CaregiverCard from '../components/CaregiverCard';
import CTASection from '../components/CTASection';
import { caregivers, categories } from '../data/caregivers';
import { usePageTitle } from '../hooks/hooks';
export default function Caregivers() {
  usePageTitle('Our Caregivers', 'Meet the nurses, caregivers, home attendants and physiotherapists of Sukhiva Healthcare.');
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? caregivers : caregivers.filter((c) => c.category === cat);
  return (<><PageHead title="Meet the People Behind Our Care." />
    <section><div className="wrap">
      <div className="tabs" role="tablist">{['All', ...categories].map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid g4">{list.map((c) => <CaregiverCard key={`${cat}-${c.id}`} c={c} />)}</div>
      <p className="note">These are placeholder profiles. Add real, consented details in <code>src/data/caregivers.js</code>.</p></div></section>
    <CTASection title="Enquire About Our Care Team" text="Tell us what you need and we will help identify a suitable professional." label="Contact Us" /></>);
}
