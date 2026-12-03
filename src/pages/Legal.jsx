import PageHead from '../components/PageHead';
import { usePageTitle } from '../hooks/hooks';
const docs = {
  privacy: ['Privacy Policy', [['Information we collect', 'When you submit an enquiry we may collect your name, contact details and care requirements.'], ['How we use it', 'To respond to your enquiry and arrange suitable care.'], ['Sharing and security', 'Your details are shared only as needed to provide the service. [Company to confirm storage and retention practices.]']]],
  terms: ['Terms and Conditions', [['Use of this website', 'Content here is general information and not medical advice. Consult a qualified doctor for medical decisions.'], ['Services', 'Services are provided after assessment and agreement with the family. [Company to confirm pricing and cancellation terms.]'], ['Changes', 'These terms may be updated from time to time.']]],
};
export default function Legal({ type }) {
  const [title, items] = docs[type]; usePageTitle(title);
  return (<><PageHead title={title} /><section><div className="wrap prose"><p className="note">Draft template: have it reviewed by a legal professional before launch.</p>{items.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}</div></section></>);
}
