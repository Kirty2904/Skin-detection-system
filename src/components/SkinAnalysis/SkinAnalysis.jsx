import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { analyzeSkinImage, getProductRecommendations } from '../../services/api';

const AnalysisContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  overflow: hidden;
`;

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  width: 100%;
  margin-top: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ImageSection = styled(motion.div)`
  width: 100%;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
`;

const AnalysisImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

const ResultsSection = styled(motion.div)`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const ResultTitle = styled(motion.h2)`
  font-size: 24px;
  color: #2d3748;
  margin-bottom: 20px;
  font-weight: 600;
`;

const ResultItem = styled(motion.div)`
  background: #f7fafc;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

const ResultLabel = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: #4a5568;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ResultValue = styled.div`
  font-size: 14px;
  color: #718096;
`;

const ProgressBar = styled.div`
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  margin-top: 8px;
  overflow: hidden;
  position: relative;
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: ${props => {
    if (props.value > 75) return '#48bb78';
    if (props.value > 50) return '#4299e1';
    if (props.value > 25) return '#ecc94b';
    return '#f56565';
  }};
  border-radius: 4px;
  width: ${props => props.value}%;
`;

const LoadingContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  width: 100%;
`;

const LoadingSpinner = styled(motion.div)`
  width: 50px;
  height: 50px;
  border: 5px solid #e2e8f0;
  border-top: 5px solid #4299e1;
  border-radius: 50%;
  margin-bottom: 20px;
`;

const LoadingText = styled.p`
  font-size: 18px;
  color: #4a5568;
`;

const SkinAnalysis = ({ image, isLoading: initialLoading = false }) => {
  const [isLoading, setIsLoading] = useState(initialLoading);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [products, setProducts] = useState([]);
  
  // Fetch analysis results when image changes
  useEffect(() => {
    if (!image) return;
    
    const imageFile = new File([image], "skin-image.jpg", { type: "image/jpeg" });
    
    const fetchAnalysis = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Call the API service to analyze the skin image
        const analysisResponse = await analyzeSkinImage(imageFile);
        
        if (analysisResponse.success) {
          setResults(analysisResponse.results);
          
          // Get product recommendations based on analysis results
          const recommendationsResponse = await getProductRecommendations(analysisResponse.results);
          if (recommendationsResponse.success) {
            setProducts(recommendationsResponse.products);
          }
        } else {
          setError(analysisResponse.error || 'Failed to analyze image');
        }
      } catch (err) {
        console.error('Error in skin analysis:', err);
        setError('An unexpected error occurred. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    
    // Use setTimeout to simulate API call for demo purposes
    // In production, you would just call fetchAnalysis() directly
    const timer = setTimeout(() => {
      fetchAnalysis();
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [image]);
  
  // For demo purposes, set default results if none are available
  useEffect(() => {
    if (!isLoading && !results && !error) {
      setResults({
        skinType: 'Combination',
        conditions: [
          { name: 'Acne', probability: 65, severity: 'Moderate', description: 'Mild inflammatory acne detected' },
          { name: 'Dryness', probability: 30, severity: 'Mild', description: 'Some dry patches detected' },
          { name: 'Sensitivity', probability: 45, severity: 'Medium', description: 'Moderate skin sensitivity' },
          { name: 'Pigmentation', probability: 20, severity: 'Low', description: 'Minor pigmentation issues' },
        ],
        recommendations: [
          'Use a gentle cleanser twice daily',
          'Apply non-comedogenic moisturizer',
          'Consider products with salicylic acid for acne',
          'Use SPF 30+ sunscreen daily',
        ],
        hydrationLevel: 65,
        oiliness: 72,
        sensitivity: 'Medium',
        uvDamage: 'Low'
      });
      
      setProducts([
        {
          id: 'p1',
          name: 'Gentle Foaming Cleanser',
          brand: 'SkinCare Essentials',
          price: '$14.99',
          description: 'A gentle cleanser suitable for combination skin.'
        },
        {
          id: 'p2',
          name: 'Oil-Free Moisturizer',
          brand: 'HydraPlus',
          price: '$22.50',
          description: 'Lightweight, non-comedogenic moisturizer.'
        },
        {
          id: 'p3',
          name: 'Salicylic Acid Treatment',
          brand: 'ClearSkin',
          price: '$18.75',
          description: 'Targeted treatment for acne-prone areas.'
        }
      ]);
    }
  }, [isLoading, results, error]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: 'beforeChildren',
        staggerChildren: 0.1,
        duration: 0.3
      }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', damping: 15 }
    }
  };
  
  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: 'linear'
      }
    }
  };
  
  // Add styled components for product recommendations and error state
  const ProductsSection = styled(motion.div)`
    width: 100%;
    margin-top: 30px;
  `;
  
  const ProductCard = styled(motion.div)`
    background: white;
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 15px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
    }
  `;
  
  const ProductHeader = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
  `;
  
  const ProductName = styled.h4`
    font-size: 16px;
    font-weight: 600;
    color: #2d3748;
  `;
  
  const ProductPrice = styled.span`
    font-size: 14px;
    font-weight: 500;
    color: #4299e1;
  `;
  
  const ProductBrand = styled.div`
    font-size: 14px;
    color: #718096;
    margin-bottom: 5px;
  `;
  
  const ProductDescription = styled.p`
    font-size: 14px;
    color: #4a5568;
  `;
  
  const ErrorMessage = styled(motion.div)`
    background: #fed7d7;
    color: #c53030;
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 20px;
    width: 100%;
    text-align: center;
  `;
  
  if (isLoading) {
    return (
      <LoadingContainer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <LoadingSpinner
          variants={spinnerVariants}
          animate="animate"
        />
        <LoadingText>Analyzing your skin...</LoadingText>
      </LoadingContainer>
    );
  }
  
  if (error) {
    return (
      <AnalysisContainer
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={containerVariants}
      >
        <ErrorMessage
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {error}
        </ErrorMessage>
        <ResultTitle variants={itemVariants}>Unable to complete analysis</ResultTitle>
        <ResultItem variants={itemVariants} style={{ width: '100%' }}>
          <ResultLabel>Suggestions</ResultLabel>
          <ResultValue style={{ margin: '8px 0' }}>
            • Try uploading a clearer image
          </ResultValue>
          <ResultValue style={{ margin: '8px 0' }}>
            • Ensure proper lighting in the photo
          </ResultValue>
          <ResultValue style={{ margin: '8px 0' }}>
            • Make sure the skin area is clearly visible
          </ResultValue>
        </ResultItem>
      </AnalysisContainer>
    );
  }
  
  if (!results) {
    return (
      <LoadingContainer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <LoadingText>No analysis results available. Please upload an image.</LoadingText>
      </LoadingContainer>
    );
  }
  
  return (
    <AnimatePresence mode="wait">
      <AnalysisContainer
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={containerVariants}
      >
        <ResultTitle variants={itemVariants}>Skin Analysis Results</ResultTitle>
        
        <ResultsGrid>
          <ImageSection variants={itemVariants}>
            <AnalysisImage src={image} alt="Analyzed Skin" />
          </ImageSection>
          
          <ResultsSection>
            <ResultItem variants={itemVariants}>
              <ResultLabel>Skin Type</ResultLabel>
              <ResultValue>{results.skinType}</ResultValue>
            </ResultItem>
            
            {results.conditions.map((condition, index) => (
              <ResultItem 
                key={index}
                variants={itemVariants}
              >
                <ResultLabel>
                  {condition.name}
                  <span>{condition.probability}%</span>
                </ResultLabel>
                <ResultValue>{condition.description || `${condition.severity || 'Moderate'} ${condition.name}`}</ResultValue>
                <ProgressBar>
                  <ProgressFill 
                    value={condition.probability}
                    initial={{ width: 0 }}
                    animate={{ width: `${condition.probability}%` }}
                    transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                  />
                </ProgressBar>
              </ResultItem>
            ))}
            
            {results.hydrationLevel && (
              <ResultItem variants={itemVariants}>
                <ResultLabel>
                  Hydration Level
                  <span>{results.hydrationLevel}%</span>
                </ResultLabel>
                <ProgressBar>
                  <ProgressFill 
                    value={results.hydrationLevel}
                    initial={{ width: 0 }}
                    animate={{ width: `${results.hydrationLevel}%` }}
                    transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                  />
                </ProgressBar>
              </ResultItem>
            )}
            
            {results.oiliness && (
              <ResultItem variants={itemVariants}>
                <ResultLabel>
                  Oiliness
                  <span>{results.oiliness}%</span>
                </ResultLabel>
                <ProgressBar>
                  <ProgressFill 
                    value={results.oiliness}
                    initial={{ width: 0 }}
                    animate={{ width: `${results.oiliness}%` }}
                    transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                  />
                </ProgressBar>
              </ResultItem>
            )}
          </ResultsSection>
        </ResultsGrid>
        
        <ResultItem 
          variants={itemVariants}
          style={{ width: '100%', marginTop: '30px' }}
        >
          <ResultLabel>Recommendations</ResultLabel>
          {results.recommendations.map((rec, index) => (
            <ResultValue key={index} style={{ margin: '8px 0' }}>
              • {rec}
            </ResultValue>
          ))}
        </ResultItem>
        
        {products && products.length > 0 && (
          <ProductsSection
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <ResultTitle variants={itemVariants}>Recommended Products</ResultTitle>
            
            {products.map((product, index) => (
              <ProductCard 
                key={product.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + (index * 0.1), duration: 0.5 }}
              >
                <ProductHeader>
                  <ProductName>{product.name}</ProductName>
                  <ProductPrice>{product.price}</ProductPrice>
                </ProductHeader>
                <ProductBrand>{product.brand}</ProductBrand>
                <ProductDescription>{product.description}</ProductDescription>
              </ProductCard>
            ))}
          </ProductsSection>
        )}
      </AnalysisContainer>
    </AnimatePresence>
  );
};

export default SkinAnalysis;