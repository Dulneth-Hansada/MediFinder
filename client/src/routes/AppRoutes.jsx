import { useEffect, useState } from 'react';
import SiteHeader from '../components/mf/SiteHeader.jsx';
import SiteFooter from '../components/mf/SiteFooter.jsx';
import { routes } from './routes.jsx';
import AskMedi from '../components/mf/AskMedi.jsx';

export default function AppRoutes() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const route = routes.find((r) => r.path === hash) || routes[0];

    if (route.layout === false) return route.element;

  return (
    <div className="mf">
      <SiteHeader active={route.path} />
      <main>{route.element}</main>
      <SiteFooter />
      <AskMedi />
    </div>
  );
}
