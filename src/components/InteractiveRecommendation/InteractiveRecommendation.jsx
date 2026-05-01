import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const RecommendationContainer = styled.div`
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const UploadSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40px;
`;

const UploadBox = styled(motion.div)`
  width: 100%;
  max-width: 500px;
  height: 300px;
  border: 2px dashed var(--accent);
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  background: var(--card-bg);
  padding: 20px;
  position: relative;
  overflow: hidden;
`;

const UploadInput = styled.input`
  display: none;
`;

const UploadIcon = styled.div`
  font-size: 50px;
  color: var(--accent);
  margin-bottom: 20px;
`;

const UploadText = styled.p`
  font-size: 18px;
  color: var(--text-secondary);
  text-align: center;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  position: absolute;
  top: 0;
  left: 0;
`;

const AnalysisButton = styled(motion.button)`
  padding: 12px 30px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 20px;
  display: ${props => props.visible ? 'block' : 'none'};
`;

const LoadingOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const LoadingText = styled.h3`
  color: white;
  margin-top: 20px;
  font-size: 24px;
`;

const ResultsSection = styled(motion.div)`
  width: 100%;
`;

const ResultsTitle = styled.h2`
  font-size: 28px;
  color: var(--text-primary);
  margin-bottom: 30px;
  text-align: center;
`;

const ConditionCard = styled(motion.div)`
  background: var(--card-bg);
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: var(--card-shadow);
`;

const ConditionTitle = styled.h3`
  font-size: 22px;
  color: var(--text-primary);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  
  span {
    color: var(--accent);
    margin-right: 10px;
  }
`;

const ConditionDescription = styled.p`
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 20px;
`;

const RecommendationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 30px;
`;

const RecommendationCard = styled(motion.div)`
  background: var(--card-bg);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: var(--card-shadow);
`;

const RecommendationImage = styled.div`
  height: 150px;
  background-color: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
`;

const RecommendationContent = styled.div`
  padding: 15px;
`;

const RecommendationTitle = styled.h4`
  font-size: 18px;
  color: var(--text-primary);
  margin-bottom: 5px;
`;

const RecommendationSubtitle = styled.p`
  font-size: 14px;
  color: var(--accent);
  margin-bottom: 10px;
`;

const RecommendationDescription = styled.p`
  font-size: 14px;
  color: var(--text-secondary);
`;

// Mock data for skin conditions
const skinConditions = {
  acne: {
    title: 'Acne',
    icon: '🔍',
    description: 'Acne is a skin condition that occurs when your hair follicles become plugged with oil and dead skin cells, leading to whiteheads, blackheads or pimples.',
    doctors: [
      { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Dermatologist', description: 'Specializes in acne treatment and prevention', image: '👩‍⚕️' },
      { id: 2, name: 'Dr. Michael Chen', specialty: 'Dermatologist', description: 'Expert in hormonal acne treatment', image: '👨‍⚕️' },
    ],
    products: [
      { id: 1, name: 'Clear Skin Cleanser', type: 'Cleanser', description: 'Gentle cleanser for acne-prone skin', image: '🧴' },
      { id: 2, name: 'Spot Treatment Gel', type: 'Treatment', description: 'Reduces inflammation and redness', image: '💧' },
      { id: 3, name: 'Oil-Free Moisturizer', type: 'Moisturizer', description: 'Hydrates without clogging pores', image: '🧴' },
    ]
  },
  eczema: {
    title: 'Eczema',
    icon: '🔍',
    description: 'Eczema is a condition where patches of skin become inflamed, itchy, red, cracked, and rough. It can also cause blisters in some cases.',
    doctors: [
      { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Dermatologist', description: 'Specializes in eczema and sensitive skin', image: '👩‍⚕️' },
      { id: 4, name: 'Dr. James Wilson', specialty: 'Allergist', description: 'Focuses on allergic triggers for eczema', image: '👨‍⚕️' },
    ],
    products: [
      { id: 4, name: 'Soothing Cream', type: 'Moisturizer', description: 'Relieves itching and inflammation', image: '🧴' },
      { id: 5, name: 'Gentle Body Wash', type: 'Cleanser', description: 'No harsh chemicals or fragrances', image: '🧼' },
      { id: 6, name: 'Barrier Repair Balm', type: 'Treatment', description: 'Helps restore skin barrier function', image: '🧴' },
    ]
  },
  rosacea: {
    title: 'Rosacea',
    icon: '🔍',
    description: 'Rosacea is a common skin condition that causes redness and visible blood vessels in your face. It may also produce small, red, pus-filled bumps.',
    doctors: [
      { id: 5, name: 'Dr. Lisa Thompson', specialty: 'Dermatologist', description: 'Rosacea treatment specialist', image: '👩‍⚕️' },
      { id: 6, name: 'Dr. Robert Kim', specialty: 'Dermatologist', description: 'Expert in laser treatments for rosacea', image: '👨‍⚕️' },
    ],
    products: [
      { id: 7, name: 'Calming Facial Serum', type: 'Treatment', description: 'Reduces redness and inflammation', image: '💧' },
      { id: 8, name: 'Sensitive Skin Sunscreen', type: 'Protection', description: 'SPF 50 for rosacea-prone skin', image: '🧴' },
      { id: 9, name: 'Redness Relief Cream', type: 'Treatment', description: 'Color-correcting treatment', image: '🧴' },
    ]
  },
  psoriasis: {
    title: 'Psoriasis',
    icon: '🔍',
    description: 'Psoriasis is a skin disorder that causes skin cells to multiply up to 10 times faster than normal, resulting in bumpy red patches covered with white scales.',
    doctors: [
      { id: 7, name: 'Dr. David Brown', specialty: 'Dermatologist', description: 'Specializes in psoriasis management', image: '👨‍⚕️' },
      { id: 8, name: 'Dr. Jennifer Lee', specialty: 'Dermatologist', description: 'Expert in biological treatments for psoriasis', image: '👩‍⚕️' },
    ],
    products: [
      { id: 10, name: 'Scaling Treatment Lotion', type: 'Treatment', description: 'Helps remove scales and smooth skin', image: '🧴' },
      { id: 11, name: 'Coal Tar Shampoo', type: 'Cleanser', description: 'For scalp psoriasis relief', image: '🧴' },
      { id: 12, name: 'Intensive Moisturizing Cream', type: 'Moisturizer', description: 'Deep hydration for psoriasis-affected skin', image: '🧴' },
    ]
  }
};

const InteractiveRecommendation = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [detectedCondition, setDetectedCondition] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.match('image.*')) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysisComplete(false);
      setDetectedCondition(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.match('image.*')) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysisComplete(false);
      setDetectedCondition(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      // Randomly select a skin condition for demo purposes
      const conditions = Object.keys(skinConditions);
      const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
      
      setDetectedCondition(skinConditions[randomCondition]);
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setAnalysisComplete(false);
    setDetectedCondition(null);
  };

  return (
    <RecommendationContainer>
      <UploadSection>
        <UploadBox
          whileHover={{ scale: 1.02, borderColor: 'var(--accent)' }}
          whileTap={{ scale: 0.98 }}
          onClick={handleUploadClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <UploadInput 
            type="file" 
            accept="image/*" 
            onChange={handleImageUpload} 
            ref={fileInputRef} 
          />
          {previewUrl ? (
            <PreviewImage src={previewUrl} alt="Uploaded skin" />
          ) : (
            <>
              <UploadIcon>📷</UploadIcon>
              <UploadText>Click or drag an image here to upload</UploadText>
              <UploadText>We'll analyze your skin and provide personalized recommendations</UploadText>
            </>
          )}
        </UploadBox>
        
        <AnalysisButton 
          whileHover={{ scale: 1.05, boxShadow: '0 5px 15px rgba(66, 153, 225, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAnalysis}
          visible={selectedImage && !analysisComplete}
        >
          Analyze Skin
        </AnalysisButton>
        
        {analysisComplete && (
          <AnalysisButton 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetAnalysis}
            style={{ marginTop: '20px', background: '#718096' }}
          >
            Upload New Image
          </AnalysisButton>
        )}
      </UploadSection>
      
      <AnimatePresence>
        {isAnalyzing && (
          <LoadingOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              style={{ fontSize: '50px' }}
            >
              ⚙️
            </motion.div>
            <LoadingText>Analyzing your skin...</LoadingText>
          </LoadingOverlay>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {analysisComplete && detectedCondition && (
          <ResultsSection
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ResultsTitle>Your Personalized Recommendations</ResultsTitle>
            
            <ConditionCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <ConditionTitle>
                <span>{detectedCondition.icon}</span>
                Detected: {detectedCondition.title}
              </ConditionTitle>
              <ConditionDescription>
                {detectedCondition.description}
              </ConditionDescription>
            </ConditionCard>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>Recommended Specialists</h3>
              <RecommendationsGrid>
                {detectedCondition.doctors.map(doctor => (
                  <RecommendationCard 
                    key={doctor.id}
                    whileHover={{ y: -10, boxShadow: 'var(--card-shadow)' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <RecommendationImage>{doctor.image}</RecommendationImage>
                    <RecommendationContent>
                      <RecommendationTitle>{doctor.name}</RecommendationTitle>
                      <RecommendationSubtitle>{doctor.specialty}</RecommendationSubtitle>
                      <RecommendationDescription>{doctor.description}</RecommendationDescription>
                    </RecommendationContent>
                  </RecommendationCard>
                ))}
              </RecommendationsGrid>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{ marginTop: '40px' }}
            >
              <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>Recommended Products</h3>
              <RecommendationsGrid>
                {detectedCondition.products.map(product => (
                  <RecommendationCard 
                    key={product.id}
                    whileHover={{ y: -10, boxShadow: 'var(--card-shadow)' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <RecommendationImage>{product.image}</RecommendationImage>
                    <RecommendationContent>
                      <RecommendationTitle>{product.name}</RecommendationTitle>
                      <RecommendationSubtitle>{product.type}</RecommendationSubtitle>
                      <RecommendationDescription>{product.description}</RecommendationDescription>
                    </RecommendationContent>
                  </RecommendationCard>
                ))}
              </RecommendationsGrid>
            </motion.div>
          </ResultsSection>
        )}
      </AnimatePresence>
    </RecommendationContainer>
  );
};

export default InteractiveRecommendation;