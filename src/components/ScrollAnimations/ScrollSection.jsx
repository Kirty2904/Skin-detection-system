import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styled from 'styled-components';

const Section = styled(motion.section)`
  padding: 80px 20px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  overflow: hidden;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 36px;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 20px;
  text-align: center;
  
  span {
    color: #4299e1;
  }
  
  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const SectionContent = styled(motion.div)`
  margin-top: 40px;
`;

const ScrollSection = ({ 
  children, 
  title, 
  highlightedText = '', 
  id,
  animationDirection = 'up',
  delay = 0.2
}) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);
  
  // Define animation variants based on direction
  const getVariants = () => {
    switch (animationDirection) {
      case 'left':
        return {
          hidden: { x: -100, opacity: 0 },
          visible: { 
            x: 0, 
            opacity: 1,
            transition: { 
              type: 'spring', 
              damping: 15, 
              stiffness: 100,
              delay,
              duration: 0.8 
            } 
          }
        };
      case 'right':
        return {
          hidden: { x: 100, opacity: 0 },
          visible: { 
            x: 0, 
            opacity: 1,
            transition: { 
              type: 'spring', 
              damping: 15, 
              stiffness: 100,
              delay,
              duration: 0.8 
            } 
          }
        };
      case 'up':
      default:
        return {
          hidden: { y: 100, opacity: 0 },
          visible: { 
            y: 0, 
            opacity: 1,
            transition: { 
              type: 'spring', 
              damping: 15, 
              stiffness: 100,
              delay,
              duration: 0.8 
            } 
          }
        };
    }
  };
  
  const titleVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: 'spring', 
        damping: 15, 
        stiffness: 100,
        delay: delay - 0.1,
        duration: 0.8 
      } 
    }
  };
  
  // Split the title to highlight part of it
  const renderTitle = () => {
    if (!highlightedText || !title.includes(highlightedText)) {
      return <span>{title}</span>;
    }
    
    const parts = title.split(highlightedText);
    return (
      <>
        {parts[0]}<span>{highlightedText}</span>{parts[1]}
      </>
    );
  };
  
  return (
    <Section id={id} ref={ref}>
      <SectionTitle
        variants={titleVariants}
        initial="hidden"
        animate={controls}
      >
        {renderTitle()}
      </SectionTitle>
      
      <SectionContent
        variants={getVariants()}
        initial="hidden"
        animate={controls}
      >
        {children}
      </SectionContent>
    </Section>
  );
};

export default ScrollSection;