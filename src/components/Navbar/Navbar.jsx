import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { ThemeContext } from '../../context/ThemeContext';

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 50px;
  background: var(--navbar-bg);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  transition: all 0.3s ease;
  width: 100%;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const Logo = styled(motion.div)`
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  
  span {
    color: var(--accent);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 40px;
  margin-right: 20px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(motion.div)`
  color: ${props => props.active ? 'var(--accent)' : 'var(--text-secondary)'};
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  position: relative;
  cursor: pointer;
  
  &:after {
    content: '';
    position: absolute;
    width: ${props => props.active ? '100%' : '0'};
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: var(--accent);
    transition: width 0.3s ease;
  }
  
  &:hover:after {
    width: 100%;
  }
  
  a {
    color: inherit;
    text-decoration: none;
  }
`;

const MobileMenuButton = styled(motion.div)`
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 30px;
  height: 25px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 10;
  
  @media (max-width: 768px) {
    display: flex;
  }
  
  div {
    width: 30px;
    height: 3px;
    background: #4a5568;
    border-radius: 10px;
    transition: all 0.3s ease;
    position: relative;
    transform-origin: 1px;
  }
`;

const MobileMenu = styled(motion.div)`
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 70%;
  background: var(--card-bg);
  padding-top: 100px;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 9;
  
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

const MobileNavLink = styled(motion.div)`
  color: ${props => props.active ? 'var(--accent)' : 'var(--text-secondary)'};
  text-decoration: none;
  font-weight: 500;
  font-size: 20px;
  margin: 20px 0;
  cursor: pointer;
  
  a {
    color: inherit;
    text-decoration: none;
  }
`;

const ThemeToggleContainer = styled.div`
  margin-left: 20px;
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileThemeToggleContainer = styled.div`
  margin-top: 30px;
`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme } = useContext(ThemeContext);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  const navVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring', 
        stiffness: 100,
        damping: 15,
        staggerChildren: 0.1,
        delayChildren: 0.2
      } 
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100 } 
    }
  };
  
  const mobileMenuVariants = {
    closed: { x: '100%' },
    open: { 
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  };
  
  return (
    <NavContainer style={{ height: scrolled ? '70px' : '80px' }}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={navVariants}
      >
        <Link to="/">
          <Logo 
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Skin<span>Detect</span>
          </Logo>
        </Link>
      </motion.div>
      
      <NavLinks>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={navVariants}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <NavLink active={location.pathname === '/'} variants={itemVariants}>
            <Link to="/">Home</Link>
          </NavLink>
          <NavLink active={location.pathname === '/skin-analysis'} variants={itemVariants}>
            <Link to="/skin-analysis">Skin Analysis</Link>
          </NavLink>
          <NavLink active={location.pathname === '/doctors'} variants={itemVariants}>
            <Link to="/doctors">Specialists</Link>
          </NavLink>
          <NavLink active={location.pathname.includes('/what-we-do')} variants={itemVariants}>
            <Link to="/#what-we-do">What We Do</Link>
          </NavLink>
          <NavLink active={location.pathname === '/research'} variants={itemVariants}>
            <Link to="/research">Research</Link>
          </NavLink>
          <ThemeToggleContainer>
            <ThemeToggle />
          </ThemeToggleContainer>
        </motion.div>
      </NavLinks>
      
      <MobileMenuButton onClick={toggleMobileMenu}>
        <motion.div animate={mobileMenuOpen ? { rotate: 45, y: 10 } : { rotate: 0 }} />
        <motion.div animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }} />
        <motion.div animate={mobileMenuOpen ? { rotate: -45, y: -10 } : { rotate: 0 }} />
      </MobileMenuButton>
      
      <MobileMenu
        initial="closed"
        animate={mobileMenuOpen ? "open" : "closed"}
        variants={mobileMenuVariants}
      >
        <MobileNavLink 
          active={location.pathname === '/'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Link to="/">Home</Link>
        </MobileNavLink>
        <MobileNavLink 
          active={location.pathname === '/skin-analysis'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Link to="/skin-analysis">Skin Analysis</Link>
        </MobileNavLink>
        <MobileNavLink 
          active={location.pathname === '/doctors'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Link to="/doctors">Specialists</Link>
        </MobileNavLink>
        <MobileNavLink 
          active={location.pathname.includes('/what-we-do')}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Link to="/#what-we-do">What We Do</Link>
        </MobileNavLink>
        <MobileNavLink 
          active={location.pathname === '/research'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <Link to="/research">Research</Link>
        </MobileNavLink>
        <MobileThemeToggleContainer>
          <ThemeToggle />
        </MobileThemeToggleContainer>
      </MobileMenu>
    </NavContainer>
  );
};

export default Navbar;