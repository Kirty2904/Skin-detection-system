import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import GlobalStyles from './styles/GlobalStyles';
import Home from './pages/Home';
import SkinAnalysisPage from './pages/SkinAnalysisPage';
import ResearchPage from './pages/ResearchPage';
import DoctorRecommendationsPage from './pages/DoctorRecommendationsPage';
import { ThemeProvider } from './context/ThemeContext';
import './App.css'

// Styled components for the App layout
const AppContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
`;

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

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContainer>
          <GlobalStyles />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/skin-analysis" element={<SkinAnalysisPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/doctors" element={<DoctorRecommendationsPage />} />
          </Routes>
        </AppContainer>
      </Router>
    </ThemeProvider>
  )
}

export default App
