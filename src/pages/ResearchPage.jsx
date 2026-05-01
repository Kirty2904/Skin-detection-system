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
  padding: 0 20px 60px;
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

const ResearchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ResearchCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
`;

const ResearchImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const ResearchContent = styled.div`
  padding: 25px;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ResearchTitle = styled.h3`
  font-size: 22px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 10px;
`;

const ResearchAuthors = styled.p`
  font-size: 14px;
  color: #4299e1;
  margin-bottom: 15px;
  font-style: italic;
`;

const ResearchAbstract = styled.p`
  font-size: 16px;
  color: #718096;
  margin-bottom: 20px;
  flex: 1;
`;

const ResearchMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
`;

const ResearchDate = styled.span`
  font-size: 14px;
  color: #a0aec0;
`;

const ResearchButton = styled(motion.a)`
  padding: 8px 16px;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  
  &:hover {
    background: #3182ce;
  }
`;

const PublicationSection = styled.div`
  margin-top: 60px;
`;

const PublicationList = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
`;

const PublicationItem = styled.div`
  padding: 20px 0;
  border-bottom: 1px solid #e2e8f0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const PublicationTitle = styled.h4`
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
`;

const PublicationCitation = styled.p`
  font-size: 14px;
  color: #718096;
  margin-bottom: 10px;
  font-style: italic;
`;

const PublicationLinks = styled.div`
  display: flex;
  gap: 15px;
`;

const PublicationLink = styled.a`
  font-size: 14px;
  color: #4299e1;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

function ResearchPage() {
  // Mock research paper data
  const researchPapers = [
    {
      id: 1,
      title: "Deep Learning Approaches for Skin Disease Classification",
      authors: "Johnson S., Chen M., Patel L.",
      abstract: "This paper presents a novel deep learning architecture for automated skin disease classification using convolutional neural networks. Our approach achieves 94.5% accuracy across 7 common skin conditions, outperforming previous methods.",
      date: "June 2023",
      image: "https://images.unsplash.com/photo-1581093458791-9d15482aae9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      link: "#"
    },
    {
      id: 2,
      title: "Mobile-Based Skin Cancer Detection: A Comparative Study",
      authors: "Wilson J., Rodriguez E., Kim R.",
      abstract: "We evaluate the effectiveness of mobile-based applications for early skin cancer detection. Our research compares five different algorithms and their performance on limited computational resources available on smartphones.",
      date: "March 2023",
      image: "https://images.unsplash.com/photo-1576671414121-aa2d60f1e5b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80",
      link: "#"
    },
    {
      id: 3,
      title: "Explainable AI for Dermatological Diagnosis",
      authors: "Brown T., Lee A., Martinez D.",
      abstract: "This research introduces a framework for explainable AI in dermatological diagnosis, allowing dermatologists to understand the reasoning behind automated skin condition classifications and build trust in AI-assisted diagnoses.",
      date: "November 2022",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      link: "#"
    },
    {
      id: 4,
      title: "Transfer Learning for Rare Skin Condition Identification",
      authors: "White K., Taylor R., Garcia S.",
      abstract: "We demonstrate how transfer learning can be applied to identify rare skin conditions with limited training data. Our method achieves 87.3% accuracy on a dataset of 15 rare conditions with fewer than 100 samples each.",
      date: "August 2022",
      image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      link: "#"
    }
  ];
  
  // Mock publication data
  const publications = [
    {
      id: 1,
      title: "Automated Dermatological Diagnosis: Current Status and Future Directions",
      citation: "Journal of Medical Artificial Intelligence, Vol. 5, Issue 2, pp. 123-145, 2023",
      doi: "10.1234/jmai.2023.0501",
      pdf: "#"
    },
    {
      id: 2,
      title: "Skin Disease Classification Using Ensemble of Convolutional Neural Networks",
      citation: "IEEE Transactions on Medical Imaging, Vol. 42, Issue 3, pp. 789-801, 2022",
      doi: "10.1109/tmi.2022.3456789",
      pdf: "#"
    },
    {
      id: 3,
      title: "Privacy-Preserving Machine Learning for Skin Image Analysis",
      citation: "Conference on Computer Vision and Pattern Recognition (CVPR), pp. 2345-2352, 2022",
      doi: "10.1109/cvpr.2022.987654",
      pdf: "#"
    },
    {
      id: 4,
      title: "A Survey of Deep Learning Approaches for Skin Lesion Analysis",
      citation: "Medical Image Analysis, Vol. 65, pp. 101-120, 2021",
      doi: "10.1016/j.media.2021.12345",
      pdf: "#"
    },
    {
      id: 5,
      title: "Smartphone-Based Skin Disease Diagnosis: Challenges and Opportunities",
      citation: "npj Digital Medicine, Vol. 4, Article 56, 2021",
      doi: "10.1038/s41746-021-00456-x",
      pdf: "#"
    }
  ];
  
  return (
    <PageContainer>
      <ContentContainer>
        <PageTitle
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our <span>Research</span> Work
        </PageTitle>
        
        <PageDescription
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Explore our latest research papers and publications in the field of AI-powered dermatology and skin disease detection
        </PageDescription>
        
        <ScrollSection 
          title="Featured Research"
          highlightedText="Research"
          id="featured-research"
          animationDirection="up"
        >
          <ResearchGrid>
            {researchPapers.map((paper) => (
              <ResearchCard 
                key={paper.id}
                whileHover={{ y: -10, boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)' }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <ResearchImage src={paper.image} alt={paper.title} />
                <ResearchContent>
                  <ResearchTitle>{paper.title}</ResearchTitle>
                  <ResearchAuthors>{paper.authors}</ResearchAuthors>
                  <ResearchAbstract>{paper.abstract}</ResearchAbstract>
                  <ResearchMeta>
                    <ResearchDate>{paper.date}</ResearchDate>
                    <ResearchButton 
                      href={paper.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Read Paper
                    </ResearchButton>
                  </ResearchMeta>
                </ResearchContent>
              </ResearchCard>
            ))}
          </ResearchGrid>
        </ScrollSection>
        
        <PublicationSection>
          <ScrollSection 
            title="Academic Publications"
            highlightedText="Publications"
            id="publications"
            animationDirection="left"
          >
            <PublicationList>
              {publications.map((pub) => (
                <PublicationItem key={pub.id}>
                  <PublicationTitle>{pub.title}</PublicationTitle>
                  <PublicationCitation>{pub.citation}</PublicationCitation>
                  <PublicationLinks>
                    <PublicationLink 
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      DOI: {pub.doi}
                    </PublicationLink>
                    <PublicationLink 
                      href={pub.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download PDF
                    </PublicationLink>
                  </PublicationLinks>
                </PublicationItem>
              ))}
            </PublicationList>
          </ScrollSection>
        </PublicationSection>
      </ContentContainer>
    </PageContainer>
  );
}

export default ResearchPage;