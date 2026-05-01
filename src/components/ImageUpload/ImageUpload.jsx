import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { analyzeSkinImage } from '../../services/api';

const UploadContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
`;

const DropzoneContainer = styled(motion.div)`
  border: 2px dashed #4299e1;
  border-radius: 15px;
  padding: 40px;
  width: 100%;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.isDragActive ? 'rgba(66, 153, 225, 0.1)' : 'transparent'};
  
  &:hover {
    border-color: #2b6cb0;
    background: rgba(66, 153, 225, 0.05);
  }
`;

const UploadIcon = styled(motion.div)`
  font-size: 48px;
  color: #4299e1;
  margin-bottom: 15px;
`;

const UploadText = styled.p`
  font-size: 18px;
  color: #4a5568;
  margin-bottom: 10px;
`;

const UploadSubText = styled.p`
  font-size: 14px;
  color: #718096;
`;

const PreviewContainer = styled(motion.div)`
  margin-top: 30px;
  width: 100%;
  position: relative;
`;

const ImagePreview = styled(motion.img)`
  width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
`;

const RemoveButton = styled(motion.button)`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.8);
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  color: ${props => props.disabled ? '#a0aec0' : '#e53e3e'};
  font-size: 18px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  opacity: ${props => props.disabled ? 0.6 : 1};
  
  &:hover {
    background: ${props => props.disabled ? 'rgba(255, 255, 255, 0.8)' : 'white'};
    transform: ${props => props.disabled ? 'none' : 'scale(1.1)'};
  }
`;

const AnalyzeButton = styled(motion.button)`
  margin-top: 20px;
  padding: 12px 30px;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(66, 153, 225, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    background: #3182ce;
    transform: translateY(-2px);
    box-shadow: 0 6px 8px rgba(66, 153, 225, 0.4);
  }
  
  &:disabled {
    background: #a0aec0;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ErrorMessage = styled(motion.div)`
  color: #e53e3e;
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
`;

const LoadingOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  z-index: 10;
`;

const LoadingSpinner = styled(motion.div)`
  width: 40px;
  height: 40px;
  border: 4px solid rgba(66, 153, 225, 0.3);
  border-radius: 50%;
  border-top-color: #4299e1;
  margin-bottom: 10px;
`;

const LoadingText = styled.p`
  font-size: 16px;
  color: #4299e1;
  font-weight: 500;
`;

const ImageUpload = ({ onImageUpload }) => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [error, setError] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const onDrop = useCallback(acceptedFiles => {
    setError('');
    
    if (acceptedFiles.length === 0) {
      return;
    }
    
    const file = acceptedFiles[0];
    
    // Check file type
    if (!file.type.match('image.*')) {
      setError('Please upload an image file (JPEG, PNG, etc.)');
      return;
    }
    
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }
    
    const reader = new FileReader();
    
    reader.onload = () => {
      setUploadedImage({
        file,
        preview: reader.result
      });
    };
    
    reader.readAsDataURL(file);
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif']
    },
    multiple: false
  });
  
  const removeImage = () => {
    setUploadedImage(null);
  };
  
  const handleAnalyze = async () => {
    if (uploadedImage) {
      try {
        setIsAnalyzing(true);
        setError('');
        
        // Call the API service to analyze the image
        await analyzeSkinImage(uploadedImage.file);
        
        // Pass the file to parent component for further processing
        if (onImageUpload) {
          onImageUpload(uploadedImage.file);
        }
      } catch (err) {
        setError('Error analyzing image. Please try again.');
        console.error('Analysis error:', err);
      } finally {
        setIsAnalyzing(false);
      }
    }
  };
  
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring', 
        damping: 15, 
        stiffness: 100 
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: { duration: 0.2 }
    }
  };
  
  const dropzoneVariants = {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
  };
  
  const iconVariants = {
    initial: { y: 0 },
    animate: { 
      y: [0, -10, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: 'loop'
      }
    }
  };
  
  return (
    <UploadContainer
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
    >
      {!uploadedImage ? (
        <DropzoneContainer 
          {...getRootProps()} 
          isDragActive={isDragActive}
          whileHover="hover"
          whileTap="tap"
          variants={dropzoneVariants}
        >
          <input {...getInputProps()} />
          <UploadIcon 
            variants={iconVariants}
            initial="initial"
            animate="animate"
          >
            📷
          </UploadIcon>
          <UploadText>
            {isDragActive ? 'Drop the image here' : 'Drag & drop an image here'}
          </UploadText>
          <UploadSubText>or click to select a file</UploadSubText>
        </DropzoneContainer>
      ) : (
        <PreviewContainer
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
        >
          <ImagePreview 
            src={uploadedImage.preview} 
            alt="Preview" 
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', damping: 15 }}
          />
          
          {/* Loading overlay */}
          <AnimatePresence>
            {isAnalyzing && (
              <LoadingOverlay
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <LoadingSpinner
                  animate={{ rotate: 360 }}
                  transition={{ 
                    duration: 1, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                />
                <LoadingText>Analyzing your skin...</LoadingText>
              </LoadingOverlay>
            )}
          </AnimatePresence>
          
          <RemoveButton 
            onClick={removeImage}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            disabled={isAnalyzing}
          >
            ✕
          </RemoveButton>
          
          <AnimatePresence>
            <AnalyzeButton
              onClick={handleAnalyze}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Skin'}
            </AnalyzeButton>
          </AnimatePresence>
        </PreviewContainer>
      )}
      
      <AnimatePresence>
        {error && (
          <ErrorMessage
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </ErrorMessage>
        )}
      </AnimatePresence>
    </UploadContainer>
  );
};

export default ImageUpload;