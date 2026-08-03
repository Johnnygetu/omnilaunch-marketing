import { useEffect, useState, useCallback } from 'react';

export type Route = '/' | '/services' | '/process' | '/work' | '/contact' | '/thanks';

function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, '') || '/';
  if (['/', '/services', '/process', '/work', '/contact', '/thanks'].includes(h)) {
    return h as Route;
  }
  return '/';
}

export function useHashRoute(): [Route, (r: Route) => void] {
  const [route, setRoute] = useState<Route>(parseHash());

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((r: Route) => {
    window.location.hash = r;
  }, []);

  return [route, navigate];
}
