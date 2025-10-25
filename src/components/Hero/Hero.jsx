import React, { useState, useEffect } from 'react';
import './Hero.css';
import SplitText from './SplitText';

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Set initial value
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="hero-section">
      {isMobile ? (
        <>
          <div className="hero-image-container-mobile"></div>
          <div className="hero-content-mobile">
            <SplitText
              text="Wholehearted"
              className="hero-title"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
              onLetterAnimationComplete={handleAnimationComplete}
            />
            <SplitText
              text="Therapy and Counselling"
              className="hero-title"
              delay={200}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
              onLetterAnimationComplete={handleAnimationComplete}
            />
            <div className="button-wrapper">
              <button className="contact-button">Contact Us</button>
            </div>
          </div>
        </>
      ) : (
        <>
          <SplitText
            text="Wholehearted"
            className="hero-title"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="left"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          <SplitText
            text="Therapy and Counselling"
            className="hero-title"
            delay={200}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="left"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          <div className="button-wrapper">
            <button className="contact-button">Contact Us</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Hero;
