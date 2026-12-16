import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import { useInView } from '../../hooks/useInView';

interface AnimatedCounterProps {
  target: number;
}

export function AnimatedCounter({ target }: AnimatedCounterProps) {
  const { ref, isVisible } = useInView(0.25);
  const count = useAnimatedCounter(target, isVisible);

  return (
    <div ref={ref} className="timer">
      {count}
    </div>
  );
}
