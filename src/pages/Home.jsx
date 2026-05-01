import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import ScrollSection from '../components/ScrollAnimations/ScrollSection';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FlipCard from '../components/FlipCard/FlipCard';

// Import images
import analysisImage from '../assets/images/analysis.svg';
import privacyImage from '../assets/images/privacy.svg';
import doctorImage from '../assets/images/doctor.svg';

// Styled components for the Home page
const Hero = styled.div`
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%);
  padding: 0 20px;
  padding-top: 80px;
`;

const HeroContent = styled.div`
  text-align: center;
  max-width: 800px;
`;

const HeroTitle = styled(motion.h1)`
  font-size: 48px;
  font-weight: 800;
  color: #2d3748;
  margin-bottom: 20px;
  
  span {
    color: #4299e1;
  }
  
  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 20px;
  color: #4a5568;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const AnalysisButton = styled(motion.button)`
  padding: 12px 30px;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #3182ce;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(66, 153, 225, 0.4);
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 5px rgba(66, 153, 225, 0.4);
  }
`;

const FeatureCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const FeatureIcon = styled.div`
  font-size: 40px;
  margin-bottom: 20px;
`;

const FeatureTitle = styled.h3`
  font-size: 22px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 15px;
`;

const FeatureDescription = styled.p`
  font-size: 16px;
  color: #718096;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  width: 100%;
  
  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const AboutSection = styled.div`
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
`;

const AboutTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 20px;
  
  span {
    color: #4299e1;
  }
`;

const AboutContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  margin-top: 40px;
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    text-align: left;
  }
`;

const AboutText = styled.div`
  flex: 1;
`;

const AboutParagraph = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: #4a5568;
  margin-bottom: 20px;
`;

const ImageSlideshow = styled.div`
  flex: 1;
  position: relative;
  height: 300px;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
`;

const SlideNavButton = styled(motion.button)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.7);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  font-size: 18px;
  color: #4299e1;
  
  &:hover {
    background: rgba(255, 255, 255, 0.9);
  }
  
  &:focus {
    outline: none;
  }
  
  &.prev {
    left: 10px;
  }
  
  &.next {
    right: 10px;
  }
`;

const SlideshowImage = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`;

const Footer = styled.footer`
  background: #2d3748;
  color: white;
  padding: 40px 0;
  text-align: center;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterText = styled.p`
  font-size: 14px;
  color: #a0aec0;
  margin-top: 20px;
`;

function Home() {
  // Images for slideshow
  const images = [
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1579165466741-7f35e4755183?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1612532275214-e4ca76d0e4d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  ];
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  // Auto-rotate slideshow images
  useEffect(() => {
    let interval;
    
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 5000); // Change image every 5 seconds
    }
    
    return () => clearInterval(interval);
  }, [images.length, isAutoPlaying]);
  
  // Functions to control slideshow
  const nextSlide = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    setIsAutoPlaying(false);
  };
  
  const prevSlide = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    setIsAutoPlaying(false);
  };
  
  const goToSlide = (index) => {
    setCurrentImageIndex(index);
    setIsAutoPlaying(false);
  };
  
  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };
  
  return (
    <>
      <Hero>
        <HeroContent>
          <HeroTitle
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Advanced <span>Skin Detection</span> System
          </HeroTitle>
          <HeroSubtitle
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Get instant analysis and personalized recommendations for your skin conditions
          </HeroSubtitle>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to="/skin-analysis">
              <AnalysisButton
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Skin Analysis
              </AnalysisButton>
            </Link>
          </motion.div>
        </HeroContent>
      </Hero>
      
      <ScrollSection 
        title="About Us"
        highlightedText="About"
        id="about"
        animationDirection="up"
      >
        <AboutContent>
          <AboutText>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <AboutParagraph>
                At <span style={{ color: '#4299e1', fontWeight: 'bold' }}>SkinDetect</span>, we're dedicated to making advanced skin analysis accessible to everyone. Our team of dermatologists and AI specialists have developed a cutting-edge system that can identify various skin conditions with high accuracy.
              </AboutParagraph>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <AboutParagraph>
                Our mission is to provide early detection and personalized recommendations, helping you maintain healthy skin and seek appropriate treatment when necessary.
              </AboutParagraph>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <AboutParagraph>
                With years of research and development, we've created a platform that combines medical expertise with the latest in artificial intelligence technology.
              </AboutParagraph>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <AboutParagraph>
                Our team consists of board-certified dermatologists, AI researchers, and software engineers who are passionate about revolutionizing skin health through technology.
              </AboutParagraph>
            </motion.div>
          </AboutText>
          
          <ImageSlideshow>
            {images.map((image, index) => (
              <SlideshowImage
                key={index}
                src={image}
                alt={`Skin consultation ${index + 1}`}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: currentImageIndex === index ? 1 : 0,
                  scale: currentImageIndex === index ? 1 : 1.05,
                  transition: { duration: 1 }
                }}
              />
            ))}
            
            <SlideNavButton 
              className="prev" 
              onClick={prevSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              &#8249;
            </SlideNavButton>
            
            <SlideNavButton 
              className="next" 
              onClick={nextSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              &#8250;
            </SlideNavButton>
            
            <motion.div 
              style={{
                position: 'absolute',
                bottom: '15px',
                left: '0',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                gap: '10px',
                zIndex: 10
              }}
            >
              {images.map((_, index) => (
                <motion.div
                  key={index}
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: currentImageIndex === index ? '#4299e1' : 'rgba(255, 255, 255, 0.7)',
                    cursor: 'pointer'
                  }}
                  onClick={() => goToSlide(index)}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </motion.div>
            
            <motion.div
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                zIndex: 10
              }}
            >
              <motion.button
                style={{
                  background: 'rgba(255, 255, 255, 0.7)',
                  border: 'none',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: isAutoPlaying ? '#4299e1' : '#718096'
                }}
                onClick={toggleAutoPlay}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isAutoPlaying ? '⏸' : '▶'}
              </motion.button>
            </motion.div>
          </ImageSlideshow>
        </AboutContent>
      </ScrollSection>
      
      <ScrollSection 
        title="How It Works"
        highlightedText="How"
        id="how-it-works"
        animationDirection="left"
      >
        <FeatureGrid>
          <FeatureCard
            whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <FeatureIcon>📷</FeatureIcon>
            <FeatureTitle>Upload Photo</FeatureTitle>
            <FeatureDescription>
              Take a clear photo of your skin or upload an existing one from your device.
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard
            whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <FeatureIcon>🔍</FeatureIcon>
            <FeatureTitle>AI Analysis</FeatureTitle>
            <FeatureDescription>
              Our advanced AI analyzes your skin for various conditions and characteristics.
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard
            whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <FeatureIcon>📊</FeatureIcon>
            <FeatureTitle>Get Results</FeatureTitle>
            <FeatureDescription>
              Receive detailed analysis and personalized recommendations for your skin.
            </FeatureDescription>
          </FeatureCard>
        </FeatureGrid>
      </ScrollSection>
      
      <ScrollSection 
        title="What We Do"
        highlightedText="What We Do"
        id="what-we-do"
        animationDirection="right"
      >
        <FeatureGrid>
          <FlipCard 
            icon="⚡"
            title="Instant Analysis"
            description="Get results in seconds without waiting for dermatologist appointments."
            image={analysisImage}
          />
          
          <FlipCard 
            icon="🔒"
            title="Privacy First"
            description="Your photos and data are processed securely and never shared with third parties."
            image={privacyImage}
          />
          
          <FlipCard 
            icon="👨‍⚕️"
            title="Doctor Recommendations"
            description="Get connected with specialized dermatologists based on your skin condition."
            image={doctorImage}
            linkTo="/doctors"
          />
        </FeatureGrid>
      </ScrollSection>
      
      <Footer>
        <FooterContent>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>SkinDetect</h3>
            <FooterText>
              © {new Date().getFullYear()} SkinDetect. All rights reserved.
            </FooterText>
          </motion.div>
        </FooterContent>
      </Footer>
    </>
  );
}

export default Home;