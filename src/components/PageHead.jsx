import { Link } from 'react-router-dom';
export default function PageHead({ title, sub, crumbs }) {
  return <section className="pagehead"><div className="wrap"><nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / {crumbs || title}</nav><h1>{title}</h1>{sub && <p>{sub}</p>}</div></section>;
}
