import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const SplitText = ({ text, className, delay, duration, ease, from, to, splitType, threshold, rootMargin, textAlign, onLetterAnimationComplete }) => {
  const lettersRef = useRef([]);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    const letters = text.split('').map((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char; // Use non-breaking space for actual spaces
      span.style.display = 'inline-block';
      return span;
    });
    
    lettersRef.current = letters;

    // Clear previous content
    wrapperRef.current.innerHTML = '';
    letters.forEach(span => wrapperRef.current.appendChild(span));

    gsap.fromTo(lettersRef.current, { ...from, autoAlpha: 0 }, { 
      ...to, 
      autoAlpha: 1,
      delay: delay / 1000,
      duration: duration,
      ease: ease,
      stagger: 0.05, 
      onComplete: () => {
        if (onLetterAnimationComplete) {
          onLetterAnimationComplete();
        }
      }
    });

  }, [text, delay, duration, ease, from, to, splitType, threshold, rootMargin, textAlign, onLetterAnimationComplete]);

  return (
    <div ref={wrapperRef} className={className} style={{ textAlign: textAlign }}></div>
  );
};

export default SplitText;
