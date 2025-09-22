import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '../atoms';

/**
 * Header Container
 */
const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: ${props => props.theme.zIndex.sticky};
  ${props => props.theme.utils.glassmorphism(0.1, 20)};
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  transition: all var(--transition-normal) var(--ease-out);
`;

/**
 * Header Content
 */
const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-4) var(--spacing-6);
  max-width: 1400px;
  margin: 0 auto;
  
  ${props => props.theme.utils.media.lg} {
    padding: var(--spacing-4) var(--spacing-8);
  }
`;

/**
 * Header Left Section (Logo + Navigation)
 */
const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  flex: 1;
`;

/**
 * Logo Container
 */
const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  font-size: var(--font-size-xl);
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: var(--color-neutral-100);
  text-decoration: none;
  cursor: pointer;
  
  .logo-icon {
    width: 2rem;
    height: 2rem;
    background: ${props => props.theme.utils.gradients.primary};
    border-radius: var(--border-radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
  }
  
  .logo-text {
    background: ${props => props.theme.utils.gradients.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

/**
 * Navigation
 */
const Navigation = styled.nav`
  display: none;
  align-items: center;
  gap: var(--spacing-2);
  
  ${props => props.theme.utils.media.md} {
    display: flex;
  }
`;

/**
 * Nav Link
 */
const NavLink = styled.button`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-4);
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-sm);
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: var(--color-neutral-300);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast) var(--ease-out);
  
  &:hover {
    color: var(--color-neutral-100);
    background: rgba(255, 255, 255, 0.05);
  }
  
  ${props => props.$active && css`
    color: var(--color-primary-400);
    background: rgba(59, 130, 246, 0.1);
    
    &:hover {
      color: var(--color-primary-300);
      background: rgba(59, 130, 246, 0.15);
    }
  `}
`;

/**
 * Header Right Section (Actions + User)
 */
const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
`;

/**
 * Header Actions
 */
const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

/**
 * Notification Button
 */
const NotificationButton = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--border-radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--color-neutral-300);
  cursor: pointer;
  transition: all var(--transition-fast) var(--ease-out);
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--color-neutral-100);
    transform: translateY(-1px);
  }
  
  .notification-badge {
    position: absolute;
    top: -2px;
    right: -2px;
    width: 8px;
    height: 8px;
    background: var(--color-error-500);
    border-radius: 50%;
    border: 2px solid var(--color-neutral-900);
  }
`;

/**
 * User Menu
 */
const UserMenu = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

/**
 * User Button
 */
const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-2);
  border-radius: var(--border-radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all var(--transition-fast) var(--ease-out);
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
  }
`;

/**
 * User Avatar
 */
const UserAvatar = styled.div`
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: ${props => props.theme.utils.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  font-size: var(--font-size-sm);
`;

/**
 * User Info
 */
const UserInfo = styled.div`
  display: none;
  flex-direction: column;
  align-items: flex-start;
  
  ${props => props.theme.utils.media.sm} {
    display: flex;
  }
  
  .user-name {
    font-size: var(--font-size-sm);
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    color: var(--color-neutral-100);
    line-height: 1.2;
  }
  
  .user-role {
    font-size: var(--font-size-xs);
    color: var(--color-neutral-400);
    line-height: 1.2;
  }
`;

/**
 * Mobile Menu Button
 */
const MobileMenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--border-radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--color-neutral-300);
  cursor: pointer;
  transition: all var(--transition-fast) var(--ease-out);
  
  ${props => props.theme.utils.media.md} {
    display: none;
  }
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--color-neutral-100);
  }
`;

/**
 * Default Icons (Simple SVG icons)
 */
const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const MenuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6,9 12,15 18,9"></polyline>
  </svg>
);

/**
 * Header Component
 * 
 * A modern, responsive header with navigation, notifications, and user menu.
 * Features glassmorphism design, sticky positioning, and mobile-responsive layout.
 */
export const Header = ({
  logo = "SIH",
  navigationItems = [],
  activeNavItem,
  onNavItemClick,
  user = {
    name: 'Admin User',
    email: 'admin@sih.gov.in',
    avatar: null,
    role: 'Administrator'
  },
  notifications = [],
  onNotificationClick,
  onMobileMenuClick,
  className,
  ...props
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <HeaderContainer className={className} {...props}>
      <HeaderContent>
        <HeaderLeft>
          <Logo>
            <div className="logo-icon">
              {logo.charAt(0)}
            </div>
            <span className="logo-text">{logo}</span>
          </Logo>
          
          {navigationItems.length > 0 && (
            <Navigation>
              {navigationItems.map((item) => (
                <NavLink
                  key={item.id}
                  $active={activeNavItem === item.id}
                  onClick={() => onNavItemClick?.(item.id)}
                >
                  {item.icon && <span>{item.icon}</span>}
                  {item.label}
                  {item.badge && (
                    <Badge size="xs" variant="primary">
                      {item.badge}
                    </Badge>
                  )}
                </NavLink>
              ))}
            </Navigation>
          )}
        </HeaderLeft>

        <HeaderRight>
          <HeaderActions>
            <NotificationButton onClick={onNotificationClick}>
              <BellIcon />
              {hasNotifications && <div className="notification-badge" />}
            </NotificationButton>
            
            <MobileMenuButton onClick={onMobileMenuClick}>
              <MenuIcon />
            </MobileMenuButton>
          </HeaderActions>

          <UserMenu>
            <UserButton onClick={handleUserMenuToggle}>
              <UserAvatar>
                {user.avatar}
              </UserAvatar>
              <UserInfo>
                <div className="user-name">{user.name}</div>
                <div className="user-role">{user.role}</div>
              </UserInfo>
              <ChevronDownIcon />
            </UserButton>
          </UserMenu>
        </HeaderRight>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;