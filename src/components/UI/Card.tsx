import { HTMLAttributes, forwardRef } from 'react';
import styled, { css } from 'styled-components';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const getVariantStyles = (variant: string) => {
  switch (variant) {
    case 'default':
      return css`
        border: 1px solid ${({ theme }) => theme.colors.border};
      `;
    case 'elevated':
      return css`
        box-shadow: ${({ theme }) => theme.shadows.md};
        border: none;
      `;
    case 'outlined':
      return css`
        border: 2px solid ${({ theme }) => theme.colors.border};
        box-shadow: none;
      `;
    default:
      return css``;
  }
};

const getPaddingStyles = (padding: string) => {
  switch (padding) {
    case 'none':
      return css`
        padding: 0;
      `;
    case 'sm':
      return css`
        padding: ${({ theme }) => theme.spacing.md};
      `;
    case 'md':
      return css`
        padding: ${({ theme }) => theme.spacing.lg};
      `;
    case 'lg':
      return css`
        padding: ${({ theme }) => theme.spacing.xl};
      `;
    default:
      return css``;
  }
};

const StyledCard = styled.div<{
  $variant: string;
  $padding: string;
  $hover: boolean;
}>`
  background-color: ${({ theme }) => theme.colors.surfaceElevated};
  border-radius: ${({ theme }) => theme.radii.lg};
  transition: all ${({ theme }) => theme.transitions.normal};
  overflow: hidden;

  ${({ $variant }) => getVariantStyles($variant)}
  ${({ $padding }) => getPaddingStyles($padding)}

  ${({ $hover }) =>
    $hover &&
    css`
      cursor: pointer;

      &:hover {
        transform: translateY(-2px);
        box-shadow: ${({ theme }) => theme.shadows.lg};
      }
    `}

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    ${({ $padding }) =>
      $padding === 'sm' &&
      css`
        padding: ${({ theme }) => theme.spacing.sm};
      `}
    
    ${({ $padding }) =>
      $padding === 'md' &&
      css`
        padding: ${({ theme }) => theme.spacing.md};
      `}
    
    ${({ $padding }) =>
      $padding === 'lg' &&
      css`
        padding: ${({ theme }) => theme.spacing.lg};
      `}
  }
`;

export const CardHeader = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

export const CardTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const CardSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

export const CardContent = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

export const CardFooter = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

export const CardImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

export const CardActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  justify-content: flex-end;
  align-items: center;
`;

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      hover = false,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <StyledCard
        ref={ref}
        className={className}
        $variant={variant}
        $padding={padding}
        $hover={hover}
        {...props}
      >
        {children}
      </StyledCard>
    );
  }
);

Card.displayName = 'Card';

export default Card;
