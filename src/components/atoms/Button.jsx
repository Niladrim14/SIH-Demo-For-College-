import React from 'react';
import styled, { css } from 'styled-components';

/**
 * Button Variants
 */
const buttonVariants = {
  primary: css`
    background: ${props => props.theme.utils.gradients.primary};
    color: white;
    box-shadow: var(--shadow-md);
    
    &:hover:not(:disabled) {
      background: linear-gradient(135deg, var(--color-primary-600), var(--color-secondary-600));
      box-shadow: var(--shadow-glow);
      transform: translateY(-2px);
    }
  `,
  
  secondary: css`
    ${props => props.theme.utils.glassmorphism(0.1, 10)};
    color: var(--color-neutral-100);
    
    &:hover:not(:disabled) {
      ${props => props.theme.utils.glassmorphism(0.15, 10)};
      transform: translateY(-1px);
    }
  `,
  
  outline: css`
    background: transparent;
    color: var(--color-primary-400);
    border: 1px solid var(--color-primary-500);
    
    &:hover:not(:disabled) {
      background: var(--color-primary-500);
      color: white;
      box-shadow: var(--shadow-glow);
    }
  `,
  
  ghost: css`
    background: transparent;
    color: var(--color-neutral-300);
    
    &:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.05);
      color: white;
    }
  `,
  
  success: css`
    background: ${props => props.theme.utils.gradients.success};
    color: white;
    
    &:hover:not(:disabled) {
      background: linear-gradient(135deg, var(--color-success-600), var(--color-success-700));
    }
  `,
  
  warning: css`
    background: ${props => props.theme.utils.gradients.warning};
    color: white;
    
    &:hover:not(:disabled) {
      background: linear-gradient(135deg, var(--color-warning-600), var(--color-warning-700));
    }
  `,
  
  error: css`
    background: ${props => props.theme.utils.gradients.error};
    color: white;
    
    &:hover:not(:disabled) {
      background: linear-gradient(135deg, var(--color-error-600), var(--color-error-700));
    }
  `,
};

/**
 * Button Sizes
 */
const buttonSizes = {
  xs: css`
    height: 1.75rem;
    padding: 0 var(--spacing-3);
    font-size: var(--font-size-xs);
    border-radius: var(--border-radius-md);
  `,
  
  sm: css`
    height: 2rem;
    padding: 0 var(--spacing-4);
    font-size: var(--font-size-sm);
    border-radius: var(--border-radius-md);
  `,
  
  md: css`
    height: 2.5rem;
    padding: 0 var(--spacing-6);
    font-size: var(--font-size-base);
    border-radius: var(--border-radius-lg);
  `,
  
  lg: css`
    height: 3rem;
    padding: 0 var(--spacing-8);
    font-size: var(--font-size-lg);
    border-radius: var(--border-radius-xl);
  `,
  
  xl: css`
    height: 3.5rem;
    padding: 0 var(--spacing-10);
    font-size: var(--font-size-xl);
    border-radius: var(--border-radius-xl);
  `,
};

/**
 * Styled Button Component
 */
const StyledButton = styled.button`
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  font-family: var(--font-family-sans);
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  line-height: 1;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  border: none;
  outline: none;
  transition: all var(--transition-normal) var(--ease-out);
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
  
  /* Size variants */
  ${props => buttonSizes[props.$size || 'md']};
  
  /* Color variants */
  ${props => buttonVariants[props.$variant || 'primary']};
  
  /* Full width */
  ${props => props.$fullWidth && css`
    width: 100%;
  `};
  
  /* Disabled state */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }
  
  /* Loading state */
  ${props => props.$loading && css`
    color: transparent;
    
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 1rem;
      height: 1rem;
      border: 2px solid transparent;
      border-top: 2px solid currentColor;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
  `};
  
  /* Focus styles */
  &:focus-visible {
    outline: 2px solid var(--color-primary-500);
    outline-offset: 2px;
  }
  
  /* Active state */
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  
  @keyframes spin {
    to {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }
`;

/**
 * Icon wrapper for proper spacing
 */
const IconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  ${props => props.$position === 'left' && css`
    margin-right: var(--spacing-1);
  `}
  
  ${props => props.$position === 'right' && css`
    margin-left: var(--spacing-1);
  `}
`;

/**
 * Button Component
 * 
 * A versatile button component with multiple variants, sizes, and states.
 * Supports icons, loading states, and full accessibility.
 */
export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  type = 'button',
  className,
  onClick,
  ...props
}, ref) => {
  const isDisabled = disabled || loading;
  
  return (
    <StyledButton
      ref={ref}
      type={type}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $loading={loading}
      disabled={isDisabled}
      className={className}
      onClick={onClick}
      aria-disabled={isDisabled}
      aria-busy={loading}
      {...props}
    >
      {leftIcon && !loading && (
        <IconWrapper $position="left">
          {leftIcon}
        </IconWrapper>
      )}
      
      {children}
      
      {rightIcon && !loading && (
        <IconWrapper $position="right">
          {rightIcon}
        </IconWrapper>
      )}
    </StyledButton>
  );
});

Button.displayName = 'Button';

export default Button;