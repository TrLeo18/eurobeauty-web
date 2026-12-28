import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/layout/Hero';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [hash]);

  return <Hero />;
}
