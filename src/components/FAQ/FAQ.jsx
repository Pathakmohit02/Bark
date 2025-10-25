import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi'; // Importing a chevron icon

import './FAQ.css';

const faqData = [
  {
    question: 'What do you love most about your job?',
    answer: 'I love helping people find clarity and strength within themselves. Witnessing their growth and resilience is incredibly rewarding.'
  },
  {
    question: 'What inspired you to start your own business?',
    answer: 'I wanted to create a therapeutic space that truly focuses on neuroscience-backed approaches and empowers individuals and couples to thrive, not just survive.'
  },
  {
    question: 'Why should our clients choose you?',
    answer: 'My approach integrates neuroscience with a deep understanding of trauma and relationships, helping clients move from survival to thriving. I believe in tapping into your existing strengths for wholeness.'
  },
  {
    question: 'Can you provide your services online or remotely? If so, please add details.',
    answer: 'Yes, I offer online and remote sessions via secure video conferencing platforms, ensuring accessibility and comfort for clients from various locations. Details on platforms and booking are available upon request.'
  },
  {
    question: 'What changes have you made to keep your customers safe from Covid-19?',
    answer: 'All sessions are currently conducted remotely to ensure the safety and well-being of my clients. I adhere to all public health guidelines for in-person sessions when they resume.'
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = index => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      <h1>FAQs</h1>
      <div className="faq-container">
        {faqData.map((faq, index) => (
          <div key={index} className="faq-item">
            <motion.div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              initial={false}
              animate={activeIndex === index ? "open" : "closed"}
            >
              <p>{faq.question}</p>
              <motion.span
                variants={{
                  open: { rotate: 180 },
                  closed: { rotate: 0 }
                }}
                transition={{ duration: 0.2 }}
              >
                <FiChevronDown />
              </motion.span>
            </motion.div>
            <AnimatePresence initial={false}>
              {activeIndex === index && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="faq-answer"
                >
                  <p>{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
