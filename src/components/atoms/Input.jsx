import React, { useState, useRef } from 'react';
import styled, { css } from 'styled-components';

/**
 * Input Variants
 */
const inputVariants = {
  default: css`
    ${props => props.theme.utils.glassmorphism(0.05, 10)};
    border: 1px solid rgba(255, 255, 255, 0.1);
    
    &:focus {
      ${props => props.theme.utils.glassmorphism(0.1, 10)};
      border-color: var(--color-primary-500);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
  `,
  
  filled: css`
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    
    &:focus {
      background: var(--color-neutral-750);
      border-color: var(--color-primary-500);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
  `,
  
  outline: css`
    background: transparent;
    border: 1px solid var(--color-neutral-600);
    
    &:focus {
      border-color: var(--color-primary-500);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
  `,
};

/**
 * Input Sizes
 */
const inputSizes = {
  sm: css`
    height: 2rem;
    padding: 0 var(--spacing-3);
    font-size: var(--font-size-sm);
    border-radius: var(--border-radius-md);
  `,
  
  md: css`
    height: 2.5rem;
    padding: 0 var(--spacing-4);
    font-size: var(--font-size-base);
    border-radius: var(--border-radius-lg);
  `,
  
  lg: css`
    height: 3rem;
    padding: 0 var(--spacing-5);
    font-size: var(--font-size-lg);
    border-radius: var(--border-radius-xl);
  `,
};

/**
 * Input Container
 */
const InputContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  width: 100%;
`;

/**
 * Input Label
 */
const InputLabel = styled.label`
  font-size: var(--font-size-sm);
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: var(--color-neutral-200);
  cursor: pointer;
  
  ${props => props.$required && css`
    &::after {
      content: ' *';
      color: var(--color-error-500);
    }
  `}
`;

/**
 * Input Wrapper (for icons)
 */
const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

/**
 * Styled Input
 */
const StyledInput = styled.input`
  width: 100%;
  font-family: var(--font-family-sans);
  color: var(--color-neutral-200);
  background: transparent;
  border: none;
  outline: none;
  transition: all var(--transition-normal) var(--ease-out);
  
  /* Size variants */
  ${props => inputSizes[props.$size || 'md']};
  
  /* Style variants */
  ${props => inputVariants[props.$variant || 'default']};
  
  /* Padding adjustments for icons */
  ${props => props.$hasLeftIcon && css`
    padding-left: var(--spacing-10);
  `}
  
  ${props => props.$hasRightIcon && css`
    padding-right: var(--spacing-10);
  `}
  
  /* Placeholder styles */
  &::placeholder {
    color: var(--color-neutral-500);
  }
  
  /* Disabled state */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--color-neutral-800);
  }
  
  /* Error state */
  ${props => props.$error && css`
    border-color: var(--color-error-500) !important;
    
    &:focus {
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
  `}
  
  /* Success state */
  ${props => props.$success && css`
    border-color: var(--color-success-500) !important;
    
    &:focus {
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1) !important;
    }
  `}
`;

/**
 * Icon Container
 */
const IconContainer = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-neutral-400);
  pointer-events: none;
  z-index: 1;
  
  ${props => props.$position === 'left' && css`
    left: var(--spacing-3);
  `}
  
  ${props => props.$position === 'right' && css`
    right: var(--spacing-3);
  `}
`;

/**
 * Helper Text
 */
const HelperText = styled.div`
  font-size: var(--font-size-xs);
  color: var(--color-neutral-400);
  
  ${props => props.$error && css`
    color: var(--color-error-500);
  `}
  
  ${props => props.$success && css`
    color: var(--color-success-500);
  `}
`;

/**
 * Character Counter
 */
const CharacterCounter = styled.div`
  font-size: var(--font-size-xs);
  color: var(--color-neutral-500);
  text-align: right;
  
  ${props => props.$isOverLimit && css`
    color: var(--color-error-500);
  `}
`;

/**
 * Input Component
 * 
 * A versatile input component with support for:
 * - Multiple variants and sizes
 * - Left and right icons
 * - Error and success states
 * - Helper text and character counting
 * - Full accessibility support
 */
export const Input = React.forwardRef(({
  label,
  helperText,
  errorMessage,
  successMessage,
  leftIcon,
  rightIcon,
  variant = 'default',
  size = 'md',
  required = false,
  maxLength,
  showCharacterCount = false,
  type = 'text',
  className,
  id,
  ...props
}, ref) => {
  const [value, setValue] = useState(props.value || props.defaultValue || '');
  const inputRef = useRef(null);
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  // Handle controlled/uncontrolled input
  const handleChange = (e) => {
    const newValue = e.target.value;
    if (!props.value) {
      setValue(newValue);
    }
    if (props.onChange) {
      props.onChange(e);
    }
  };
  
  const currentValue = props.value !== undefined ? props.value : value;
  const hasError = !!errorMessage;
  const hasSuccess = !!successMessage && !hasError;
  const isOverLimit = maxLength && currentValue.length > maxLength;
  
  const displayHelperText = errorMessage || successMessage || helperText;
  
  return (
    <InputContainer className={className}>
      {label && (
        <InputLabel htmlFor={inputId} $required={required}>
          {label}
        </InputLabel>
      )}
      
      <InputWrapper>
        {leftIcon && (
          <IconContainer $position="left">
            {leftIcon}
          </IconContainer>
        )}
        
        <StyledInput
          ref={ref || inputRef}
          id={inputId}
          type={type}
          $variant={variant}
          $size={size}
          $hasLeftIcon={!!leftIcon}
          $hasRightIcon={!!rightIcon}
          $error={hasError}
          $success={hasSuccess}
          value={currentValue}
          onChange={handleChange}
          maxLength={maxLength}
          aria-invalid={hasError}
          aria-describedby={
            displayHelperText ? `${inputId}-helper` : undefined
          }
          {...props}
        />
        
        {rightIcon && (
          <IconContainer $position="right">
            {rightIcon}
          </IconContainer>
        )}
      </InputWrapper>
      
      {(displayHelperText || (showCharacterCount && maxLength)) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          {displayHelperText && (
            <HelperText 
              id={`${inputId}-helper`}
              $error={hasError}
              $success={hasSuccess}
            >
              {displayHelperText}
            </HelperText>
          )}
          
          {showCharacterCount && maxLength && (
            <CharacterCounter $isOverLimit={isOverLimit}>
              {currentValue.length}/{maxLength}
            </CharacterCounter>
          )}
        </div>
      )}
    </InputContainer>
  );
});

Input.displayName = 'Input';

export default Input;