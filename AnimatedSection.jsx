import React, { useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver.js';

const AnimatedSection = ({ 
  children, 
  className = '', 
  animationType = 'fadeInUp', 
  staggerChildren = false, 
  threshold = 0.1,
  delay = 0
}) => {
  const ref = useRef(null);
  const isVisible = useIntersectionObserver(ref, { threshold, triggerOnce: true });

  const baseClass = isVisible ? `is-visible animate-${animationType}` : 'opacity-0';

  // If staggering children, we apply the animation class and delay to each child
  if (staggerChildren) {
    return (
      <div ref={ref} className={`${className} ${isVisible ? 'is-visible' : ''}`}>
        {React.Children.map(children, (child, index) => {
          if (!React.isValidElement(child)) return child;
          
          const childDelay = delay + (index * 0.15);
          const childClassName = `${child.props.className || ''} ${isVisible ? `animate-${animationType}` : 'opacity-0'}`;
          
          return React.cloneElement(child, {
            className: childClassName,
            style: { ...child.props.style, animationDelay: `${childDelay}s`, animationFillMode: 'forwards' }
          });
        })}
      </div>
    );
  }

  return (
    <div 
      ref={ref} 
      className={`${baseClass} ${className}`}
      style={{ animationDelay: `${delay}s`, animationFillMode: 'forwards' }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;