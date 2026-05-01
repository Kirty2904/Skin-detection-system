import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FlipCardContainer = styled(motion.div)`
  perspective: 1000px;
  width: 100%;
  height: 300px;
  cursor: pointer;
`;

const FlipCardInner = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.6s;
  transform-style: preserve-3d;
`;

const FlipCardSide = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
`;

const FlipCardFront = styled(FlipCardSide)`
  background: var(--card-bg);
  color: var(--text-primary);
`;

const FlipCardBack = styled(FlipCardSide)`
  background: var(--accent);
  color: white;
  transform: rotateY(180deg);
`;

const CardIcon = styled.div`
  font-size: 40px;
  margin-bottom: 20px;
`;

const CardTitle = styled.h3`
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 15px;
`;

const CardDescription = styled.p`
  font-size: 16px;
  line-height: 1.6;
`;

const CardImage = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 15px;
`;

const FlipCard = ({ icon, title, description, image, linkTo }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const cardContent = (
    <FlipCardContainer
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={handleFlip}
    >
      <FlipCardInner
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <FlipCardFront>
          {image && <CardImage src={image} alt={title} />}
          <CardIcon>{icon}</CardIcon>
          <CardTitle>{title}</CardTitle>
        </FlipCardFront>
        <FlipCardBack>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </FlipCardBack>
      </FlipCardInner>
    </FlipCardContainer>
  );

  return linkTo ? (
    <Link to={linkTo} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      {cardContent}
    </Link>
  ) : (
    cardContent
  );
};

export default FlipCard;