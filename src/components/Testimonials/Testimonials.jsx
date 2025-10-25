import React from 'react';
import './Testimonials.css';
import { FaStar } from 'react-icons/fa';

const StarRating = ({ rating }) => {
  return (
    <div className="star-rating">
      {[...Array(5)].map((_, index) => {
        return (
          <FaStar
            key={index}
            className="star"
            color={index < rating ? "#ffc107" : "#e4e5e9"}
          />
        );
      })}
    </div>
  );
};

const testimonialsData = [
  {
    name: 'Ting',
    date: '21 May 2025',
    rating: 5,
    text: 'Initially, I had many therapists from Bark reaching out to me, but I decided to go with Yishan. We first had a vibe check call, and during that conversation, she made me feel completely at ease.'
  },
  {
    name: 'Ang Woon Jiun',
    date: '19 May 2025',
    rating: 5,
    text: 'Yi Shan\'s sincere and deeply healing approach is truly remarkable. Her guidance created an almost immediate sense of comfortable surrender, allowing for profound therapeutic work.'
  },
  {
    name: 'Ivan',
    date: '18 March 2025',
    rating: 4,
    text: 'Yi Shan is someone who is very dedicated and focused in what she does. She is willing to go the distance to make sure you heal in a very effective manner.'
  },
  {
    name: 'Leonard',
    date: '14 January 2025',
    rating: 4,
    text: 'Yi Shan is someone who is very dedicated and focused in what she does. She is willing to go the distance to make sure you heal in a very effective manner.'
  },
  {
    name: 'Jane',
    date: '5 January 2025',
    rating: 4,
    text: 'Over the past year, I have been working with Yi Shan for trauma therapy, and I have never felt more at ease. She consistently provides reassurance.'
  },
  {
    name: 'Tom',
    date: '2 January 2025',
    rating: 4,
    text: 'Yi Shan is a very sincere and meticulous Therapist. Her methods of using a scale to assess the level of trauma before and after each session is useful.'
  },
];

const Testimonials = () => {
  return (
    <div className="testimonials-section">
      <h2>Reviews</h2>
      <div className="testimonials-container">
        {testimonialsData.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-header">
              <h3>{testimonial.name}</h3>
              <span className="testimonial-date">{testimonial.date}</span>
            </div>
            <StarRating rating={testimonial.rating} />
            <p className="testimonial-text">{testimonial.text}</p>
            <a href="#" className="read-more">More...</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
