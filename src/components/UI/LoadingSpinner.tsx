import React from 'react';
import styled, { css, keyframes } from 'styled-components';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'current';
  className?: string;
  text?: string;
}

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const getSizeStyles = (size: string) => {
  switch (size) {
    case 'sm':
      return css`
        width: 16px;
        height: 16px;
        border-width: 2px;
      `;
    case 'md':
      return css`
        width: 24px;
        height: 24px;
        border-width: 3px;
      `;
    case 'lg':
      return css`
        width: 32px;
        height: 32px;
        border-width: 3px;
      `;
    case 'xl':
      return css`
        width: 48px;
        height: 48px;
        border-width: 4px;
      `;
    default:
      return css``;
  }
};

const getColorStyles = (color: string) => {
  switch (color) {
    case 'primary':
      return css`
        border-top-color: ${({ theme }) => theme.colors.primary};
        border-right-color: ${({ theme }) => theme.colors.primary};
        border-bottom-color: transparent;
        border-left-color: transparent;
      `;
    case 'secondary':
      return css`
        border-top-color: ${({ theme }) => theme.colors.secondary};
        border-right-color: ${({ theme }) => theme.colors.secondary};
        border-bottom-color: transparent;
        border-left-color: transparent;
      `;
    case 'current':
      return css`
        border-top-color: currentColor;
        border-right-color: currentColor;
        border-bottom-color: transparent;
        border-left-color: transparent;
      `;
    default:
      return css``;
  }
};

const SpinnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SpinnerWrapper = styled.div`
  display: inline-block;
  position: relative;
`;

const SpinnerCircle = styled.div<{ $size: string; $color: string }>`
  display: block;
  border-radius: 50%;
  border: 3px solid transparent;
  animation: ${spin} 1.2s linear infinite;

  ${({ $size }) => getSizeStyles($size)}
  ${({ $color }) => getColorStyles($color)}
`;

const SpinnerText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin: 0;
`;

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'primary',
  className = '',
  text,
}) => {
  return (
    <SpinnerContainer className={className}>
      <SpinnerWrapper role="status" aria-label="Loading">
        <SpinnerCircle $size={size} $color={color} />
      </SpinnerWrapper>
      {text && <SpinnerText>{text}</SpinnerText>}
    </SpinnerContainer>
  );
};

export default LoadingSpinner;
