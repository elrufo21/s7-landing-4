import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function ScrollToTop() {
  const scrollY = useScrollPosition();
  if (scrollY <= 300) return null;

  return (
    <button
      type="button"
      className="tenki-scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}
