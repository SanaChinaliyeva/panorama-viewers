import React, { ButtonHTMLAttributes, forwardRef, ElementType } from 'react';
import styled, { css } from 'styled-components';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  as?: ElementType;
  to?: string;
}

const getVariantStyles = (variant: string) => {
  switch (variant) {
    case 'primary':
      return css`
        background-color: ${({ theme }) => theme.colors.primary};
        color: ${({ theme }) => theme.colors.textInverse};
        border-color: ${({ theme }) => theme.colors.primary};

        &:hover:not(:disabled) {
          background-color: ${({ theme }) => theme.colors.primaryDark};
          border-color: ${({ theme }) => theme.colors.primaryDark};
        }
      `;
    case 'secondary':
      return css`
        background-color: ${({ theme }) => theme.colors.surface};
        color: ${({ theme }) => theme.colors.textPrimary};
        border-color: ${({ theme }) => theme.colors.border};

        &:hover:not(:disabled) {
          background-color: ${({ theme }) => theme.colors.surfaceElevated};
          border-color: ${({ theme }) => theme.colors.secondary};
        }
      `;
    case 'outline':
      return css`
        background-color: transparent;
        color: ${({ theme }) => theme.colors.primary};
        border-color: ${({ theme }) => theme.colors.primary};

        &:hover:not(:disabled) {
          background-color: ${({ theme }) => theme.colors.primary};
          color: ${({ theme }) => theme.colors.textInverse};
        }
      `;
    case 'ghost':
      return css`
        background-color: transparent;
        color: ${({ theme }) => theme.colors.textSecondary};
        border-color: transparent;

        &:hover:not(:disabled) {
          background-color: ${({ theme }) => theme.colors.surface};
          color: ${({ theme }) => theme.colors.textPrimary};
        }
      `;
    case 'danger':
      return css`
        background-color: ${({ theme }) => theme.colors.error};
        color: ${({ theme }) => theme.colors.textInverse};
        border-color: ${({ theme }) => theme.colors.error};

        &:hover:not(:disabled) {
          background-color: #dc2626;
          border-color: #dc2626;
        }
      `;
    default:
      return css``;
  }
};

const getSizeStyles = (size: string) => {
  switch (size) {
    case 'sm':
      return css`
        padding: 0.5rem 0.75rem;
        font-size: ${({ theme }) => theme.fontSizes.xs};
        gap: 0.25rem;
      `;
    case 'md':
      return css`
        padding: 0.625rem 1rem;
        font-size: ${({ theme }) => theme.fontSizes.sm};
        gap: 0.375rem;
      `;
    case 'lg':
      return css`
        padding: 0.75rem 1.5rem;
        font-size: ${({ theme }) => theme.fontSizes.base};
        gap: 0.5rem;
      `;
    default:
      return css``;
  }
};

const StyledButton = styled.button<{
  $variant: string;
  $size: string;
  $isLoading: boolean;
  $fullWidth: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.radii.md};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1;
  text-decoration: none;
  border: 1px solid transparent;
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;
  outline: none;
  position: relative;
  white-space: nowrap;

  ${({ $variant }) => getVariantStyles($variant)}
  ${({ $size }) => getSizeStyles($size)}

  ${({ $isLoading }) =>
    $isLoading &&
    css`
      color: transparent;
      pointer-events: none;
    `}

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

const LoadingSpinner = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 1em;
  height: 1em;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }
`;

const IconWrapper = styled.span<{ $position: 'left' | 'right' }>`
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 1em;
    height: 1em;
  }
`;

const ContentWrapper = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className = '',
      disabled,
      as,
      ...props
    },
    ref
  ) => {
    return (
      <StyledButton
        ref={ref}
        as={as}
        className={className}
        disabled={disabled || isLoading}
        $variant={variant}
        $size={size}
        $isLoading={isLoading}
        $fullWidth={fullWidth}
        {...props}
      >
        {isLoading && <LoadingSpinner />}
        {!isLoading && leftIcon && <IconWrapper $position="left">{leftIcon}</IconWrapper>}
        <ContentWrapper>{children}</ContentWrapper>
        {!isLoading && rightIcon && <IconWrapper $position="right">{rightIcon}</IconWrapper>}
      </StyledButton>
    );
  }
);

Button.displayName = 'Button';

export default Button;
