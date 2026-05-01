import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import ImageUpload from '../components/ImageUpload/ImageUpload';
import SkinAnalysis from '../components/SkinAnalysis/SkinAnalysis';
import ScrollSection from '../components/ScrollAnimations/ScrollSection';
import InteractiveRecommendation from '../components/InteractiveRecommendation/InteractiveRecommendation';
import { analyzeSkinImage } from '../services/api';

const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  padding-top: 100px;
  background: var(--bg-gradient, linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%));
`;

const ContentContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const PageTitle = styled(motion.h1)`
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary, #2d3748);
  margin-bottom: 20px;
  text-align: center;
  
  span {
    color: var(--accent, #4299e1);
  }
`;

const PageDescription = styled(motion.p)`
  font-size: 18px;
  color: var(--text-secondary, #4a5568);
  margin-bottom: 40px;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const UploadSection = styled(motion.div)`
  margin: 40px 0;
`;

const DoctorRecommendationSection = styled.div`
  margin-top: 60px;
  padding: 40px 0;
`;

const DoctorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  
  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const DoctorCard = styled(motion.div)`
  background: var(--card-bg, white);
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--card-shadow, 0 10px 25px rgba(0, 0, 0, 0.1));
`;

const DoctorImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const DoctorInfo = styled.div`
  padding: 20px;
`;

const DoctorName = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary, #2d3748);
  margin-bottom: 5px;
`;

const DoctorSpecialty = styled.p`
  font-size: 14px;
  color: var(--accent, #4299e1);
  margin-bottom: 10px;
`;

const DoctorDescription = styled.p`
  font-size: 14px;
  color: var(--text-secondary, #718096);
  margin-bottom: 15px;
`;

const ContactButton = styled(motion.button)`
  padding: 8px 16px;
  background: var(--accent, #4299e1);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  width: 100%;
  
  &:hover {
    background: var(--accent-dark, #3182ce);
  }
`;

function SkinAnalysisPage() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [skinCondition, setSkinCondition] = useState(null);
  const [showLegacyUI, setShowLegacyUI] = useState(false);
  
  const analysisRef = useRef(null);
  
  const handleImageUpload = async (file) => {
    // Create a URL for the uploaded image
    const imageUrl = URL.createObjectURL(file);
    setUploadedImage(imageUrl);
    setIsAnalyzing(true);
    
    try {
      // Call the API service to analyze the image
      const result = await analyzeSkinImage(file);
      setSkinCondition(result.condition);
      
      setIsAnalyzing(false);
      setShowResults(true);
      
      // Scroll to analysis section
      if (analysisRef.current) {
        analysisRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      setIsAnalyzing(false);
    }
  };
  
  const toggleInterface = () => {
    setShowLegacyUI(!showLegacyUI);
  };
  
  // Mock doctor data - would come from an API in a real application
  const doctors = {
    'acne': [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialty: 'Dermatologist - Acne Specialist',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Specializes in treating severe acne and acne scarring with over 15 years of experience.'
      },
      {
        id: 2,
        name: 'Dr. Michael Chen',
        specialty: 'Cosmetic Dermatologist',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80',
        description: 'Expert in minimally invasive treatments for acne and facial rejuvenation.'
      },
      {
        id: 3,
        name: 'Dr. Lisa Patel',
        specialty: 'Pediatric Dermatologist',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Specializes in adolescent acne and sensitive skin conditions.'
      }
    ],
    'eczema': [
      {
        id: 4,
        name: 'Dr. James Wilson',
        specialty: 'Allergist & Dermatologist',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Dual specialist in allergies and skin conditions, focusing on eczema treatment.'
      },
      {
        id: 5,
        name: 'Dr. Emily Rodriguez',
        specialty: 'Inflammatory Skin Specialist',
        image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
        description: 'Specializes in treating chronic inflammatory skin conditions including severe eczema.'
      },
      {
        id: 6,
        name: 'Dr. Robert Kim',
        specialty: 'Integrative Dermatologist',
        image: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
        description: 'Combines conventional and holistic approaches to treating eczema and skin allergies.'
      }
    ],
    'psoriasis': [
      {
        id: 7,
        name: 'Dr. Thomas Brown',
        specialty: 'Psoriasis Treatment Specialist',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Focuses exclusively on psoriasis treatment using the latest biological therapies.'
      },
      {
        id: 8,
        name: 'Dr. Amanda Lee',
        specialty: 'Immunodermatologist',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Specializes in immune-related skin disorders with a focus on psoriasis management.'
      },
      {
        id: 9,
        name: 'Dr. David Martinez',
        specialty: 'Clinical Dermatologist',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80',
        description: 'Expert in combining phototherapy and systemic treatments for severe psoriasis.'
      }
    ],
    'rosacea': [
      {
        id: 10,
        name: 'Dr. Katherine White',
        specialty: 'Rosacea & Sensitive Skin Expert',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Specializes in treating rosacea and other sensitive skin conditions.'
      },
      {
        id: 11,
        name: 'Dr. Richard Taylor',
        specialty: 'Laser Treatment Specialist',
        image: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
        description: 'Expert in using advanced laser therapies to treat rosacea and facial redness.'
      },
      {
        id: 12,
        name: 'Dr. Sophia Garcia',
        specialty: 'Medical & Cosmetic Dermatologist',
        image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
        description: 'Combines medical treatments and cosmetic procedures to manage rosacea symptoms.'
      }
    ],
    // Default doctors shown when no condition is detected or before analysis
    'default': [
      {
        id: 13,
        name: 'Dr. Jennifer Adams',
        specialty: 'General Dermatologist',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Board-certified dermatologist treating all general skin conditions.'
      },
      {
        id: 14,
        name: 'Dr. William Park',
        specialty: 'Dermatologic Surgeon',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80',
        description: 'Specializes in skin cancer detection and surgical dermatology.'
      },
      {
        id: 15,
        name: 'Dr. Olivia Thompson',
        specialty: 'Cosmetic & Medical Dermatologist',
        image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
        description: 'Expert in both medical skin conditions and aesthetic procedures.'
      }
    ]
  };
  
  // Determine which doctors to show based on detected condition
  const recommendedDoctors = skinCondition ? doctors[skinCondition] || doctors.default : doctors.default;
  
  const ToggleButton = styled(motion.button)`
    padding: 10px 20px;
    background: var(--accent, #4299e1);
    color: white;
    border: none;
    border-radius: 30px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    margin: 0 auto 30px;
    display: block;
    box-shadow: 0 4px 6px rgba(66, 153, 225, 0.5);
  `;

  return (
    <PageContainer>
      <ContentContainer>
        <PageTitle
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Advanced <span>Skin Analysis</span>
        </PageTitle>
        
        <PageDescription
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Upload a clear image of your skin concern, and our AI-powered system will analyze it to provide personalized recommendations and connect you with specialists.
        </PageDescription>

        <ToggleButton
          whileHover={{ scale: 1.05, boxShadow: '0 6px 8px rgba(66, 153, 225, 0.6)' }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleInterface}
        >
          {showLegacyUI ? 'Try New Interactive Interface' : 'Switch to Classic Interface'}
        </ToggleButton>
        
        {showLegacyUI ? (
          <>
            <UploadSection
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <ImageUpload onImageUpload={handleImageUpload} />
            </UploadSection>
            
            <div ref={analysisRef}>
              <AnimatePresence>
                {(isAnalyzing || showResults) && (
                  <ScrollSection 
                    title="Your Skin Analysis"
                    highlightedText="Skin Analysis"
                    id="analysis"
                    animationDirection="up"
                  >
                    <SkinAnalysis 
                      image={uploadedImage} 
                      isLoading={isAnalyzing} 
                    />
                  </ScrollSection>
                )}
              </AnimatePresence>
            </div>
            
            {showResults && (
              <DoctorRecommendationSection>
                <ScrollSection 
                  title="Recommended Specialists"
                  highlightedText="Specialists"
                  id="doctors"
                  animationDirection="up"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textAlign: 'center', marginBottom: '30px' }}
                  >
                    <Link to="/doctors" style={{ textDecoration: 'none' }}>
                      <motion.button
                        style={{
                          padding: '10px 20px',
                          background: 'var(--accent, #4299e1)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '30px',
                          fontSize: '16px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          boxShadow: '0 4px 6px rgba(66, 153, 225, 0.5)'
                        }}
                        whileHover={{ scale: 1.05, boxShadow: '0 6px 8px rgba(66, 153, 225, 0.6)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View All Skin Specialists
                      </motion.button>
                    </Link>
                  </motion.div>
                  <DoctorGrid>
                    {recommendedDoctors.map((doctor) => (
                      <DoctorCard 
                        key={doctor.id}
                        whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)' }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <DoctorImage src={doctor.image} alt={doctor.name} />
                        <DoctorInfo>
                          <DoctorName>{doctor.name}</DoctorName>
                          <DoctorSpecialty>{doctor.specialty}</DoctorSpecialty>
                          <DoctorDescription>{doctor.description}</DoctorDescription>
                          <ContactButton
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Contact Specialist
                          </ContactButton>
                        </DoctorInfo>
                      </DoctorCard>
                    ))}
                  </DoctorGrid>
                </ScrollSection>
              </DoctorRecommendationSection>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <InteractiveRecommendation />
          </motion.div>
        )}
      </ContentContainer>
    </PageContainer>
  );
}

export default SkinAnalysisPage;