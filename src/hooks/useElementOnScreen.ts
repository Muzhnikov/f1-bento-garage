import { useEffect, useRef, useState } from 'react';

const DEFAULT_OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.25,
};

const useElementOnScreen = (
  options: IntersectionObserverInit = DEFAULT_OBSERVER_OPTIONS,
): [React.RefObject<HTMLDivElement | null>, boolean] => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(Boolean(entry?.isIntersecting));
    }, options);

    observer.observe(node);

    return () => {
      observer.unobserve(node);
      observer.disconnect();
    };
  }, [options]);

  return [containerRef, isVisible];
};

export default useElementOnScreen;
