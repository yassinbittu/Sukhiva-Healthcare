import { Reveal, SectionTitle } from './Common';
const steps = [['Share Your Requirements', 'Tell us about your healthcare needs.'], ['Care Assessment', 'Our team understands your requirements and care preferences.'], ['Caregiver Matching', 'We help identify a suitable healthcare professional.'], ['Begin Your Care Journey', 'Receive personalized healthcare support at home.']];
export default function HowItWorks() {
  return (<><SectionTitle eyebrow="Our Process" title="How It Works" text="Four simple steps from first call to care at home." />
    <ol className="steps">{steps.map(([t, d], n) => <li key={t}><Reveal delay={n * 100}><span className="num">{n + 1}</span><h3>{t}</h3><p>{d}</p></Reveal></li>)}</ol></>);
}
