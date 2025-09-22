import React from 'react';
import styled from 'styled-components';
import { Header } from '../organisms/Header';

/**
 * Super Admin Layout Container
 */
const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${props => props.theme.colors.background.primary};
`;

/**
 * Main Content Area
 */
const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

/**
 * Content Area
 */
const ContentArea = styled.div`
  flex: 1;
  overflow: auto;
  padding: var(--spacing-6);
  
  ${props => props.theme.utils.media.lg} {
    padding: var(--spacing-8);
  }
`;

export const SuperAdminLayout = ({ children }) => {
  return (
    <LayoutContainer>
      <MainContent>
        <Header />
        <ContentArea>
          {children}
        </ContentArea>
      </MainContent>
    </LayoutContainer>
  );
};

export default SuperAdminLayout;