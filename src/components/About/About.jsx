import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-section">
      
      <div className="about-content">
        <div className="about-image-container">
          <img src="/about.jpg" alt="Yi Shan" className="about-image" />
        </div>
        <div className="about-text-container">
        <h2>About</h2>
          <p>Yi Shan is a trauma and relationship therapist who uses a neuroscience approach to shift individuals and couples from a “survival” to “thriving” state of being. Her healing philosophy is that no one is flawed or damaged at their core. By tapping into your existing strengths, you too, can find strength through wholeness.</p>
          <p>Yi Shan has held talks at Amazon Web Services (AWS), the Singapore Association of Counselling (SAC) and the Career Development Association of Singapore (CDAS).</p>
          <p>Her rates are $200/h (individual - 1 pax) and $250 (couples - 2pax).</p>
          <button className="read-more-button">Read more</button>
        </div>
      </div>
    </div>
  );
};

export default About;
