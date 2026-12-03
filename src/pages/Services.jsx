import PageHead from '../components/PageHead';
import ServiceGrid from '../components/ServiceGrid';
import CTASection from '../components/CTASection';
import { usePageTitle } from '../hooks/hooks';
export default function Services() {
  usePageTitle('Services', 'Elderly care, home nursing, patient care, post-surgery care, physiotherapy and more from Sukhiva Healthcare.');
  return (<><PageHead title="Our Healthcare Services" sub="Personalized healthcare solutions designed around your family's needs." />
    <section><div className="wrap"><ServiceGrid detailed /><p className="note"><b>For client approval:</b> only services Sukhiva Healthcare confirms should stay live. Edit <code>src/data/services.js</code>.</p></div></section>
    <CTASection title="Not sure which service you need?" text="Our team can help you understand the right kind of care." /></>);
}
