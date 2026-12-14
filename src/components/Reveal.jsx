import React, { useEffect, useRef, useState } from 'react';

const VARIANT_HIDDEN = {
  up: 'opacity-0 translate-y-6',
  down: 'opacity-0 -translate-y-6',
  left: 'opacity-0 translate-x-6',
  right: 'opacity-0 -translate-x-6',
  scale: 'opacity-0 scale-[0.97] translate-y-4',
  fade: 'opacity-0'
};

function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 700,
  variant = 'up',
  as: Component = 'div',
  once = true
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const revealIfInView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight - 20) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -20px 0px'
      }
    );

    observer.observe(node);
    window.addEventListener('scroll', revealIfInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealIfInView);
    };
  }, [visible, once]);

  const hiddenClasses = VARIANT_HIDDEN[variant] || VARIANT_HIDDEN.up;

  return (
    <Component
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }}
      className={`reveal-element transition-[opacity,transform] will-change-[opacity,transform] ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hiddenClasses
      } ${className}`}
    >
      {children}
    </Component>
  );
}

export default Reveal;
