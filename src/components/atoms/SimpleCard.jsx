import React from 'react';

/**
 * Simple Card Component - Government Portal
 * Provides a clean, accessible card layout without theme dependencies
 */

const Card = ({ 
  children, 
  className = '', 
  style = {},
  variant = 'default',
  size = 'md',
  hoverable = false,
  ...props 
}) => {
  const baseStyles = {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  };

  const sizeStyles = {
    sm: { padding: '16px', borderRadius: '6px' },
    md: { padding: '24px', borderRadius: '8px' },
    lg: { padding: '32px', borderRadius: '12px' },
    xl: { padding: '40px', borderRadius: '16px' },
  };

  const variantStyles = {
    default: {},
    filled: { backgroundColor: '#f9fafb', border: '1px solid #d1d5db' },
    outline: { backgroundColor: 'transparent', border: '2px solid #d1d5db' },
    elevated: { boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' },
  };

  const hoverStyles = hoverable ? {
    cursor: 'pointer',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    }
  } : {};

  const cardStyles = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...hoverStyles,
    ...style,
  };

  return (
    <div 
      className={`card ${className}`}
      style={cardStyles}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '', style = {}, ...props }) => (
  <div 
    className={`card-header ${className}`}
    style={{
      marginBottom: '16px',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

const CardTitle = ({ children, className = '', style = {}, ...props }) => (
  <h3 
    className={`card-title ${className}`}
    style={{
      fontSize: '1.125rem',
      fontWeight: '600',
      lineHeight: '1.25',
      margin: 0,
      color: '#111827',
      ...style
    }}
    {...props}
  >
    {children}
  </h3>
);

const CardSubtitle = ({ children, className = '', style = {}, ...props }) => (
  <p 
    className={`card-subtitle ${className}`}
    style={{
      fontSize: '0.875rem',
      lineHeight: '1.5',
      margin: '4px 0 0 0',
      color: '#6b7280',
      ...style
    }}
    {...props}
  >
    {children}
  </p>
);

const CardContent = ({ children, className = '', style = {}, ...props }) => (
  <div 
    className={`card-content ${className}`}
    style={{
      flex: 1,
      color: '#374151',
      lineHeight: '1.625',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

const CardFooter = ({ children, className = '', style = {}, ...props }) => (
  <div 
    className={`card-footer ${className}`}
    style={{
      marginTop: '16px',
      paddingTop: '16px',
      borderTop: '1px solid #f3f4f6',
      ...style
    }}
    {...props}
  >
    {children}
  </div>
);

const Badge = ({ children, variant = 'default', className = '', style = {}, ...props }) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 8px',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.025em',
  };

  const variantStyles = {
    default: { backgroundColor: '#f3f4f6', color: '#374151' },
    primary: { backgroundColor: '#dbeafe', color: '#1e40af' },
    success: { backgroundColor: '#d1fae5', color: '#065f46' },
    warning: { backgroundColor: '#fef3c7', color: '#92400e' },
    error: { backgroundColor: '#fee2e2', color: '#991b1b' },
  };

  return (
    <span 
      className={`badge ${className}`}
      style={{
        ...baseStyles,
        ...variantStyles[variant],
        ...style
      }}
      {...props}
    >
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', size = 'md', className = '', style = {}, disabled = false, ...props }) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '500',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
    opacity: disabled ? 0.6 : 1,
  };

  const sizeStyles = {
    sm: { padding: '6px 12px', fontSize: '0.875rem' },
    md: { padding: '8px 16px', fontSize: '0.875rem' },
    lg: { padding: '12px 24px', fontSize: '1rem' },
  };

  const variantStyles = {
    primary: { backgroundColor: '#3b82f6', color: 'white' },
    secondary: { backgroundColor: '#6b7280', color: 'white' },
    outline: { backgroundColor: 'transparent', color: '#3b82f6', border: '1px solid #3b82f6' },
    success: { backgroundColor: '#10b981', color: 'white' },
    warning: { backgroundColor: '#f59e0b', color: 'white' },
    error: { backgroundColor: '#ef4444', color: 'white' },
  };

  return (
    <button 
      className={`button ${className}`}
      style={{
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style
      }}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

// Export all components
export { Card, CardHeader, CardTitle, CardSubtitle, CardContent, CardFooter, Badge, Button };
export default Card;