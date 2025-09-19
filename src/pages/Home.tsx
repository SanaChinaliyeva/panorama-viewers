import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Button, Card, CardContent } from '../components/UI';

// Styled Components
const HomeContainer = styled.div`
  min-height: 100vh;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary} 0%, ${({ theme }) => theme.colors.accent} 100%);
  color: white;
  padding: ${({ theme }) => theme.spacing['2xl']} 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.1"><circle cx="30" cy="30" r="2"/></g></svg>') repeat;
    opacity: 0.3;
  }
`;

const HeroContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const HeroTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  line-height: ${({ theme }) => theme.lineHeights.tight};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const GradientText = styled.span`
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const HeroDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  line-height: ${({ theme }) => theme.lineHeights.relaxed};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  opacity: 0.9;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.fontSizes.base};
  }
`;

const HeroActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.md};

    .btn {
      width: 100%;
      max-width: 300px;
    }
  }
`;

const FeaturesSection = styled.section`
  padding: ${({ theme }) => theme.spacing['2xl']} 0;
  background-color: ${({ theme }) => theme.colors.surface};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.xl} 0;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};

  h2 {
    font-size: ${({ theme }) => theme.fontSizes['3xl']};
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSizes['2xl']};
    }
  }

  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: ${({ theme }) => theme.lineHeights.relaxed};
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const FeatureCard = styled(Card)`
  text-align: center;
  transition: all ${({ theme }) => theme.transitions.normal};
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  display: block;
`;

const FeatureTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const FeatureDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.lineHeights.relaxed};
  margin: 0;
`;

const Home: React.FC = () => {
  const features = [
    {
      icon: '🌐',
      title: 'Interactive 360° Views',
      description: 'Explore properties with immersive panoramic views that let you look around naturally.'
    },
    {
      icon: '📍',
      title: 'Smart Hotspots',
      description: 'Click on interactive markers to get detailed information about specific areas and features.'
    },
    {
      icon: '📱',
      title: 'Mobile Optimized',
      description: 'Seamless experience across all devices with touch-friendly controls and responsive design.'
    },
    {
      icon: '⚡',
      title: 'Fast Loading',
      description: 'Optimized image delivery and progressive loading for smooth performance on any connection.'
    },
    {
      icon: '🖼️',
      title: 'Photo Galleries',
      description: 'Browse categorized photo collections to see every detail of the property.'
    },
    {
      icon: '📞',
      title: 'Easy Contact',
      description: 'Connect directly with property developers through integrated contact forms.'
    }
  ];

  return (
    <HomeContainer>
      {/* Hero Section */}
      <HeroSection>
        <div className="container">
          <HeroContent>
            <div>
              <HeroTitle>
                Explore Properties in
                <GradientText> 360°</GradientText>
              </HeroTitle>
              <HeroDescription>
                Experience immersive property exploration with interactive panoramic views. 
                Navigate through spaces, discover details, and connect with developers seamlessly.
              </HeroDescription>
              <HeroActions>
                <Button size="lg" as={Link} to="/explore">
                  Start Exploring
                </Button>
                <Button variant="outline" size="lg" as={Link} to="/compare-viewers">
                  Compare Viewers
                </Button>
              </HeroActions>
            </div>
            <div>
              <div style={{ textAlign: 'center', fontSize: '8rem' }}>🌐</div>
            </div>
          </HeroContent>
        </div>
      </HeroSection>

      {/* Features Section */}
      <FeaturesSection>
        <div className="container">
          <SectionHeader>
            <h2>Powerful Features</h2>
            <p>
              Everything you need for immersive property exploration
            </p>
          </SectionHeader>
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index} hover>
                <CardContent>
                  <FeatureIcon>{feature.icon}</FeatureIcon>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                </CardContent>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </div>
      </FeaturesSection>

    </HomeContainer>
  );
};

export default Home;
