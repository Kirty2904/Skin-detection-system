import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import ScrollSection from '../components/ScrollAnimations/ScrollSection';

const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  padding-top: 100px;
  background: linear-gradient(135deg, #e6f7ff 0%, #f0f9ff 100%);
`;

const ContentContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const PageTitle = styled(motion.h1)`
  font-size: 36px;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 20px;
  text-align: center;
  
  span {
    color: #4299e1;
  }
`;

const PageDescription = styled(motion.p)`
  font-size: 18px;
  color: #4a5568;
  margin-bottom: 40px;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 15px;
`;

const FilterButton = styled(motion.button)`
  padding: 10px 20px;
  background: ${props => props.active ? '#4299e1' : 'white'};
  color: ${props => props.active ? 'white' : '#4a5568'};
  border: 2px solid #4299e1;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.active ? '#3182ce' : '#e6f7ff'};
    transform: translateY(-2px);
  }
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
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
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
  color: #2d3748;
  margin-bottom: 5px;
`;

const DoctorSpecialty = styled.p`
  font-size: 14px;
  color: #4299e1;
  margin-bottom: 10px;
`;

const DoctorDescription = styled.p`
  font-size: 14px;
  color: #718096;
  margin-bottom: 15px;
`;

const ContactButton = styled(motion.button)`
  padding: 8px 16px;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  width: 100%;
  
  &:hover {
    background: #3182ce;
  }
`;

const ConditionInfo = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 40px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
`;

const ConditionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 15px;
`;

const ConditionDescription = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: #4a5568;
  margin-bottom: 20px;
`;

const ListTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 10px;
  margin-top: 20px;
`;

const List = styled.ul`
  padding-left: 20px;
  margin-bottom: 20px;
`;

const ListItem = styled.li`
  font-size: 16px;
  color: #4a5568;
  margin-bottom: 8px;
`;

function DoctorRecommendationsPage() {
  const [selectedCondition, setSelectedCondition] = useState('all');
  
  // Mock condition information
  const conditionInfo = {
    'acne': {
      title: 'Acne',
      description: 'Acne is a skin condition that occurs when your hair follicles become plugged with oil and dead skin cells. It causes whiteheads, blackheads or pimples. Acne is most common among teenagers, though it affects people of all ages.',
      causes: [
        'Excess oil production',
        'Hair follicles clogged by oil and dead skin cells',
        'Bacteria',
        'Inflammation',
        'Hormonal changes'
      ],
      treatments: [
        'Topical treatments (benzoyl peroxide, salicylic acid, retinoids)',
        'Oral medications (antibiotics, combined oral contraceptives)',
        'Therapies (light therapy, chemical peels)',
        'Lifestyle changes (proper cleansing, avoiding irritants)'
      ]
    },
    'eczema': {
      title: 'Eczema',
      description: 'Eczema (atopic dermatitis) is a condition that makes your skin red and itchy. It\'s common in children but can occur at any age. Atopic dermatitis is long lasting (chronic) and tends to flare periodically.',
      causes: [
        'Dry, irritable skin',
        'Genetic factors',
        'Immune system dysfunction',
        'Environmental triggers',
        'Stress'
      ],
      treatments: [
        'Moisturizing regularly',
        'Topical corticosteroids',
        'Calcineurin inhibitors',
        'Antihistamines for itching',
        'Identifying and avoiding triggers'
      ]
    },
    'psoriasis': {
      title: 'Psoriasis',
      description: 'Psoriasis is a skin disease that causes red, itchy scaly patches, most commonly on the knees, elbows, trunk and scalp. Psoriasis is a common, long-term (chronic) disease with no cure. It tends to go through cycles, flaring for a few weeks or months, then subsiding for a while.',
      causes: [
        'Immune system dysfunction',
        'Genetic factors',
        'Environmental triggers',
        'Stress',
        'Certain medications'
      ],
      treatments: [
        'Topical treatments (corticosteroids, vitamin D analogues)',
        'Light therapy (phototherapy)',
        'Oral or injected medications (biologics, retinoids)',
        'Lifestyle modifications'
      ]
    },
    'rosacea': {
      title: 'Rosacea',
      description: 'Rosacea is a common skin condition that causes redness and visible blood vessels in your face. It may also produce small, red, pus-filled bumps. These signs and symptoms may flare up for weeks to months and then go away for a while.',
      causes: [
        'Blood vessel abnormalities',
        'Skin mites (Demodex)',
        'Bacteria (H. pylori)',
        'Family history',
        'Environmental factors'
      ],
      treatments: [
        'Topical medications to reduce redness',
        'Oral antibiotics',
        'Laser therapy to reduce visible blood vessels',
        'Avoiding triggers (spicy foods, alcohol, extreme temperatures)'
      ]
    }
  };
  
  // Mock doctor data - would come from an API in a real application
  const allDoctors = {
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
    'general': [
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
  
  // Flatten all doctors for 'all' filter
  const flattenedDoctors = Object.values(allDoctors).flat();
  
  // Get doctors based on selected condition
  const displayedDoctors = selectedCondition === 'all' ? flattenedDoctors : allDoctors[selectedCondition] || [];
  
  return (
    <PageContainer>
      <ContentContainer>
        <PageTitle
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Skin <span>Specialists</span> Directory
        </PageTitle>
        
        <PageDescription
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Find the right dermatologist for your specific skin condition. Our network includes specialists in acne, eczema, psoriasis, rosacea, and more.
        </PageDescription>
        
        <FilterContainer>
          <FilterButton 
            active={selectedCondition === 'all'}
            onClick={() => setSelectedCondition('all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All Specialists
          </FilterButton>
          <FilterButton 
            active={selectedCondition === 'acne'}
            onClick={() => setSelectedCondition('acne')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Acne
          </FilterButton>
          <FilterButton 
            active={selectedCondition === 'eczema'}
            onClick={() => setSelectedCondition('eczema')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Eczema
          </FilterButton>
          <FilterButton 
            active={selectedCondition === 'psoriasis'}
            onClick={() => setSelectedCondition('psoriasis')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Psoriasis
          </FilterButton>
          <FilterButton 
            active={selectedCondition === 'rosacea'}
            onClick={() => setSelectedCondition('rosacea')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Rosacea
          </FilterButton>
          <FilterButton 
            active={selectedCondition === 'general'}
            onClick={() => setSelectedCondition('general')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            General Dermatology
          </FilterButton>
        </FilterContainer>
        
        {selectedCondition !== 'all' && selectedCondition !== 'general' && conditionInfo[selectedCondition] && (
          <ConditionInfo
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ConditionTitle>{conditionInfo[selectedCondition].title}</ConditionTitle>
            <ConditionDescription>{conditionInfo[selectedCondition].description}</ConditionDescription>
            
            <ListTitle>Common Causes:</ListTitle>
            <List>
              {conditionInfo[selectedCondition].causes.map((cause, index) => (
                <ListItem key={index}>{cause}</ListItem>
              ))}
            </List>
            
            <ListTitle>Treatment Options:</ListTitle>
            <List>
              {conditionInfo[selectedCondition].treatments.map((treatment, index) => (
                <ListItem key={index}>{treatment}</ListItem>
              ))}
            </List>
          </ConditionInfo>
        )}
        
        <ScrollSection 
          title="Our Specialists"
          highlightedText="Specialists"
          id="specialists"
          animationDirection="up"
        >
          <DoctorGrid>
            {displayedDoctors.map((doctor) => (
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
      </ContentContainer>
    </PageContainer>
  );
}

export default DoctorRecommendationsPage;