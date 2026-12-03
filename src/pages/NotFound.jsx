import { Button } from '../components/Common';
import { usePageTitle } from '../hooks/hooks';
export default function NotFound() {
  usePageTitle('Page not found');
  return <section className="nf"><div className="wrap center"><h1>404</h1><h2>This page could not be found</h2><p className="lead">The page may have moved. Let us take you back.</p><Button to="/">Back to Home</Button></div></section>;
}
