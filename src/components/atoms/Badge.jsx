import React from 'react';
import styled, { css } from 'styled-components';

/**
 * Badge Variants
 */
const badgeVariants = {
  primary: css`
    background: ${props => props.theme.utils.gradients.primary};
    color: white;
  `,
  
  secondary: css`
    background: var(--color-neutral-700);
    color: var(--color-neutral-200);
  `,
  
  success: css`
    background: var(--color-success-500);
    color: white;
  `,
  
  warning: css`
    background: var(--color-warning-500);
    color: white;
  `,
  
  error: css`
    background: var(--color-error-500);
    color: white;
  `,
  
  info: css`
    background: var(--color-info-500);
    color: white;
  `,
  
  outline: css`
    background: transparent;
    color: var(--color-primary-400);
    border: 1px solid var(--color-primary-500);
  `,
  
  ghost: css`
    background: rgba(255, 255, 255, 0.1);
    color: var(--color-neutral-200);
  `,
};

/**
 * Badge Sizes
 */
const badgeSizes = {
  xs: css`
    height: 1.25rem;
    padding: 0 var(--spacing-2);
    font-size: 0.625rem;
    border-radius: var(--border-radius-base);
  `,
  
  sm: css`
    height: 1.5rem;
    padding: 0 var(--spacing-2);
    font-size: var(--font-size-xs);
    border-radius: var(--border-radius-md);
  `,
  
  md: css`
    height: 1.75rem;
    padding: 0 var(--spacing-3);
    font-size: var(--font-size-sm);
    border-radius: var(--border-radius-md);
  `,
  
  lg: css`
    height: 2rem;
    padding: 0 var(--spacing-4);
    font-size: var(--font-size-base);
    border-radius: var(--border-radius-lg);
  `,
};

/**
 * Styled Badge
 */
const StyledBadge = styled.span`
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-1);
  font-family: var(--font-family-sans);
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  vertical-align: baseline;
  border: none;
  transition: all var(--transition-fast) var(--ease-out);
  
  /* Size variants */
  ${props => badgeSizes[props.$size || 'md']};
  
  /* Color variants */
  ${props => badgeVariants[props.$variant || 'primary']};
  
  /* Interactive */
  ${props => props.$interactive && css`
    cursor: pointer;
    
    &:hover {
      transform: translateY(-1px);
      opacity: 0.9;
    }
    
    &:active {
      transform: translateY(0);
    }
    
    &:focus-visible {
      outline: 2px solid var(--color-primary-500);
      outline-offset: 2px;
    }
  `}
  
  /* Pill shape */
  ${props => props.$pill && css`
    border-radius: var(--border-radius-full);
  `}
  
  /* Dot indicator */
  ${props => props.$dot && css`
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      left: var(--spacing-2);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }
    
    padding-left: calc(var(--spacing-3) + 6px);
  `}
`;

/**
 * Icon Container
 */
const IconContainer = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

/**
 * Close Button
 */
const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  border: none;
  background: none;
  color: currentColor;
  cursor: pointer;
  border-radius: 50%;
  opacity: 0.7;
  transition: all var(--transition-fast) var(--ease-out);
  margin-left: var(--spacing-1);
  
  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.2);
  }
  
  &:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: 1px;
  }
  
  svg {
    width: 0.75rem;
    height: 0.75rem;
  }
`;

/**
 * Default close icon
 */
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

/**
 * Badge Component
 * 
 * A versatile badge component for status indicators, tags, and labels.
 * Supports icons, close buttons, and multiple variants.
 */
export const Badge = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  interactive = false,
  pill = false,
  dot = false,
  leftIcon,
  rightIcon,
  closable = false,
  onClose,
  closeIcon,
  className,
  onClick,
  ...props
}, ref) => {
  const handleClose = (e) => {
    e.stopPropagation();
    if (onClose) {
      onClose(e);
    }
  };
  
  return (
    <StyledBadge
      ref={ref}
      $variant={variant}
      $size={size}
      $interactive={interactive || !!onClick}
      $pill={pill}
      $dot={dot}
      className={className}
      onClick={onClick}
      tabIndex={interactive || onClick ? 0 : undefined}
      role={interactive || onClick ? 'button' : undefined}
      {...props}
    >
      {leftIcon && (
        <IconContainer>
          {leftIcon}
        </IconContainer>
      )}
      
      {children}
      
      {rightIcon && !closable && (
        <IconContainer>
          {rightIcon}
        </IconContainer>
      )}
      
      {closable && (
        <CloseButton
          onClick={handleClose}
          aria-label="Remove"
          tabIndex={-1}
        >
          {closeIcon || <CloseIcon />}
        </CloseButton>
      )}
    </StyledBadge>
  );
});

Badge.displayName = 'Badge';

export default Badge;