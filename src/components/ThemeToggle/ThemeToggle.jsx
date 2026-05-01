import React, { useContext } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../context/ThemeContext';

const ToggleContainer = styled(motion.button)`
  background: ${({ theme }) => theme === 'light' ? '#4299e1' : '#2d3748'};
  color: white;
  border: none;
  border-radius: 30px;
  width: 60px;
  height: 30px;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: ${({ theme }) => theme === 'light' ? 'flex-start' : 'flex-end'};
  cursor: pointer;
  position: relative;
  transition: background-color 0.3s ease;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
`;

const ToggleThumb = styled(motion.div)`
  background: white;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const IconContainer = styled.div`
  font-size: 12px;
  line-height: 1;
`;

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <ToggleContainer 
      theme={theme} 
      onClick={toggleTheme}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <ToggleThumb
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <IconContainer>
          {theme === 'light' ? '☀️' : '🌙'}
        </IconContainer>
      </ToggleThumb>
    </ToggleContainer>
  );
};

export default ThemeToggle;