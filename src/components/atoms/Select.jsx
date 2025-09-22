import React, { useState, useRef, useEffect } from 'react';
import styled, { css } from 'styled-components';

/**
 * Select Container
 */
const SelectContainer = styled.div`
  position: relative;
  width: 100%;
`;

/**
 * Select Button
 */
const SelectButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease-out;
  
  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.3);
  }
  
  &:focus {
    outline: none;
    border-color: rgb(59, 130, 246);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  ${props => props.$isOpen && css`
    background: rgba(255, 255, 255, 0.08);
    border-color: rgb(59, 130, 246);
  `}
  
  ${props => props.$hasError && css`
    border-color: rgb(239, 68, 68);
    
    &:focus {
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
  `}
  
  ${props => props.$disabled && css`
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 255, 255, 0.2);
    }
  `}
`;

/**
 * Select Value
 */
const SelectValue = styled.span`
  flex: 1;
  text-align: left;
  color: ${props => props.$placeholder ? 'var(--color-neutral-500)' : 'var(--color-neutral-200)'};
`;

/**
 * Select Icon
 */
const SelectIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: var(--spacing-2);
  color: var(--color-neutral-400);
  transition: transform var(--transition-fast) var(--ease-out);
  
  ${props => props.$isOpen && css`
    transform: rotate(180deg);
  `}
`;

/**
 * Dropdown
 */
const Dropdown = styled.div`
  position: fixed;
  z-index: 1000;
  margin-top: 4px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  max-height: 200px;
  overflow-y: auto;
  opacity: ${props => props.$isOpen ? 1 : 0};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transform: ${props => props.$isOpen ? 'translateY(0)' : 'translateY(-4px)'};
  transition: all 0.15s ease-out;
  
  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }
`;

/**
 * Option Item
 */
const OptionItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 16px;
  color: #374151;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.15s ease-out;
  
  &:hover {
    background-color: #f3f4f6;
  }
  
  ${props => props.$isSelected && css`
    background-color: #3b82f6;
    color: white;
    
    &:hover {
      background-color: #2563eb;
    }
  `}
  
  &:first-child {
    border-radius: 8px 8px 0 0;
  }
  
  &:last-child {
    border-radius: 0 0 8px 8px;
  }
`;

/**
 * Error Message
 */
const ErrorMessage = styled.div`
  margin-top: var(--spacing-2);
  font-size: var(--font-size-xs);
  color: var(--color-error-400);
`;

/**
 * Default Icon
 */
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6,9 12,15 18,9"></polyline>
  </svg>
);

/**
 * Select Component
 */
export const Select = ({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  error,
  className,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const selectRef = useRef(null);

  const selectedOption = options.find(option => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updateDropdownPosition = () => {
    if (selectRef.current) {
      const rect = selectRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  };

  const handleToggle = () => {
    if (!disabled) {
      updateDropdownPosition();
      setIsOpen(!isOpen);
    }
  };

  const handleOptionSelect = (option) => {
    onChange(option.value);
    setIsOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle();
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <SelectContainer ref={selectRef} className={className} {...props}>
      <SelectButton
        $isOpen={isOpen}
        $hasError={!!error}
        $disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        type="button"
      >
        <SelectValue $placeholder={!selectedOption}>
          {selectedOption ? selectedOption.label : placeholder}
        </SelectValue>
        <SelectIcon $isOpen={isOpen}>
          <ChevronDownIcon />
        </SelectIcon>
      </SelectButton>

      <Dropdown 
        $isOpen={isOpen} 
        style={{ 
          top: dropdownPosition.top,
          left: dropdownPosition.left,
          width: dropdownPosition.width
        }}>
        {options.map((option) => (
          <OptionItem
            key={option.value}
            $isSelected={option.value === value}
            onClick={() => handleOptionSelect(option)}
          >
            {option.label}
          </OptionItem>
        ))}
      </Dropdown>

      {error && <ErrorMessage>{error}</ErrorMessage>}
    </SelectContainer>
  );
};

export default Select;