import React from 'react';
import styled, { css } from 'styled-components';

/**
 * Card Variants
 */
const cardVariants = {
  default: css`
    ${props => props.theme.utils.glassmorphism(0.05, 10)};
    border: 1px solid rgba(255, 255, 255, 0.1);
  `,
  
  filled: css`
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
  `,
  
  outline: css`
    background: transparent;
    border: 1px solid var(--color-neutral-600);
  `,
  
  elevated: css`
    ${props => props.theme.utils.glassmorphism(0.08, 15)};
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: var(--shadow-xl);
  `,
  
  gradient: css`
    background: ${props => props.theme.utils.gradients.dark};
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: var(--shadow-lg);
  `,
};

/**
 * Card Sizes
 */
const cardSizes = {
  sm: css`
    padding: var(--spacing-4);
    border-radius: var(--border-radius-lg);
  `,
  
  md: css`
    padding: var(--spacing-6);
    border-radius: var(--border-radius-xl);
  `,
  
  lg: css`
    padding: var(--spacing-8);
    border-radius: var(--border-radius-2xl);
  `,
  
  xl: css`
    padding: var(--spacing-10);
    border-radius: var(--border-radius-3xl);
  `,
};

/**
 * Styled Card Container
 */
const StyledCard = styled.div`
  /* Base styles */
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all var(--transition-normal) var(--ease-out);
  overflow: hidden;
  
  /* Size variants */
  ${props => cardSizes[props.$size || 'md']};
  
  /* Style variants */
  ${props => cardVariants[props.$variant || 'default']};
  
  /* Hover effects */
  ${props => props.$hoverable && css`
    cursor: pointer;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-xl);
      border-color: rgba(255, 255, 255, 0.2);
    }
    
    &:active {
      transform: translateY(0);
    }
  `}
  
  /* Interactive styles */
  ${props => props.$interactive && css`
    cursor: pointer;
    
    &:hover {
      ${props => props.theme.utils.glassmorphism(0.1, 10)};
    }
    
    &:focus-visible {
      outline: 2px solid var(--color-primary-500);
      outline-offset: 2px;
    }
  `}
  
  /* Full height */
  ${props => props.$fullHeight && css`
    height: 100%;
  `}
`;

/**
 * Card Header
 */
const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-4);
  
  ${props => props.$noBorder || css`
    padding-bottom: var(--spacing-4);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  `}
`;

/**
 * Card Title
 */
const CardTitle = styled.h3`
  font-size: var(--font-size-lg);
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: var(--color-neutral-100);
  margin: 0;
  line-height: ${props => props.theme.typography.lineHeight.tight};
`;

/**
 * Card Subtitle
 */
const CardSubtitle = styled.p`
  font-size: var(--font-size-sm);
  color: var(--color-neutral-400);
  margin: var(--spacing-1) 0 0 0;
  line-height: ${props => props.theme.typography.lineHeight.normal};
`;

/**
 * Card Content
 */
const CardContent = styled.div`
  flex: 1;
  color: var(--color-neutral-200);
  line-height: ${props => props.theme?.typography?.lineHeight?.relaxed || '1.625'};
  
  /* Spacing for common elements */
  > * + * {
    margin-top: var(--spacing-3);
  }
  
  p {
    margin: 0;
  }
  
  ul, ol {
    margin: 0;
    padding-left: var(--spacing-5);
  }
`;

/**
 * Card Footer
 */
const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--spacing-6);
  
  ${props => props.$noBorder || css`
    padding-top: var(--spacing-4);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  `}
  
  /* Stack on small screens */
  ${props => props.theme.utils.media.sm} {
    flex-direction: ${props => props.$stackOnMobile ? 'column' : 'row'};
    gap: ${props => props.$stackOnMobile ? 'var(--spacing-3)' : '0'};
  }
`;

/**
 * Card Actions (for buttons in footer)
 */
const CardActions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  
  ${props => props.$align === 'left' && css`
    justify-content: flex-start;
  `}
  
  ${props => props.$align === 'center' && css`
    justify-content: center;
  `}
  
  ${props => props.$align === 'right' && css`
    justify-content: flex-end;
  `}
`;

/**
 * Card Component
 * 
 * A flexible card component with multiple variants and built-in header/footer sections.
 * Supports hover effects, interactive states, and responsive design.
 */
export const Card = React.forwardRef(({
  children,
  title,
  subtitle,
  headerActions,
  footer,
  variant = 'default',
  size = 'md',
  hoverable = false,
  interactive = false,
  fullHeight = false,
  noBorderHeader = false,
  noBorderFooter = false,
  className,
  onClick,
  ...props
}, ref) => {
  const hasHeader = title || subtitle || headerActions;
  const hasFooter = !!footer;
  
  return (
    <StyledCard
      ref={ref}
      $variant={variant}
      $size={size}
      $hoverable={hoverable}
      $interactive={interactive}
      $fullHeight={fullHeight}
      className={className}
      onClick={onClick}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : undefined}
      {...props}
    >
      {hasHeader && (
        <CardHeader $noBorder={noBorderHeader}>
          <div>
            {title && <CardTitle>{title}</CardTitle>}
            {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
          </div>
          {headerActions && (
            <CardActions $align="right">
              {headerActions}
            </CardActions>
          )}
        </CardHeader>
      )}
      
      <CardContent>
        {children}
      </CardContent>
      
      {hasFooter && (
        <CardFooter $noBorder={noBorderFooter}>
          {footer}
        </CardFooter>
      )}
    </StyledCard>
  );
});

Card.displayName = 'Card';

// Export sub-components for advanced usage
export { CardHeader, CardTitle, CardSubtitle, CardContent, CardFooter, CardActions };

export default Card;