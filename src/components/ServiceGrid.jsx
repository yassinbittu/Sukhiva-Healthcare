import { services } from '../data/services';
import ServiceCard from './ServiceCard';
export default function ServiceGrid({ detailed = false }) {
  return <div className="grid">{services.map((s, i) => <ServiceCard key={s.id} service={s} detailed={detailed} delay={(i % 3) * 80} />)}</div>;
}
