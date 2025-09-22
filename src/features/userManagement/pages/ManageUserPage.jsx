import React, { useState } from 'react';
import { Card, Badge, Button } from '../../../components/atoms';
import styled from 'styled-components';

const PageContainer = styled.div`
  padding: var(--spacing-6);
  max-width: 1200px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  margin-bottom: var(--spacing-8);
  
  h1 {
    font-size: var(--font-size-3xl);
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.text.primary};
    margin-bottom: var(--spacing-2);
  }
  
  p {
    color: ${props => props.theme.colors.text.secondary};
    font-size: var(--font-size-lg);
  }
`;

const UserGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-6);
`;

const UserCard = styled(Card)`
  padding: var(--spacing-6);
  transition: all var(--transition-normal) var(--ease-out);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
  
  .user-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
    margin-bottom: var(--spacing-4);
    
    .avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: var(--font-size-xl);
      font-weight: ${props => props.theme.typography.fontWeight.bold};
    }
    
    .user-info {
      .name {
        font-size: var(--font-size-lg);
        font-weight: ${props => props.theme.typography.fontWeight.semibold};
        color: ${props => props.theme.colors.text.primary};
        margin-bottom: var(--spacing-1);
      }
      
      .email {
        color: ${props => props.theme.colors.text.secondary};
        font-size: var(--font-size-sm);
      }
    }
  }
  
  .user-details {
    margin-bottom: var(--spacing-4);
    
    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--spacing-2);
      
      .label {
        color: ${props => props.theme.colors.text.secondary};
        font-size: var(--font-size-sm);
      }
      
      .value {
        color: ${props => props.theme.colors.text.primary};
        font-weight: ${props => props.theme.typography.fontWeight.medium};
      }
    }
  }
  
  .user-actions {
    display: flex;
    gap: var(--spacing-2);
    justify-content: flex-end;
  }
`;

export const ManageUserPage = () => {
  const [users] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@gov.in',
      role: 'Municipal Commissioner',
      department: 'Municipal Corporation',
      state: 'Delhi',
      status: 'Active',
      lastLogin: '2024-09-20'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@gov.in',
      role: 'Health Director',
      department: 'Health & Family Welfare',
      state: 'Karnataka',
      status: 'Active',
      lastLogin: '2024-09-19'
    },
    {
      id: 3,
      name: 'Suresh Patil',
      email: 'suresh.patil@gov.in',
      role: 'Police Superintendent',
      department: 'Police Department',
      state: 'Maharashtra',
      status: 'Inactive',
      lastLogin: '2024-09-15'
    },
    {
      id: 4,
      name: 'Meera Rajan',
      email: 'meera.rajan@gov.in',
      role: 'Education Director',
      department: 'Education Department',
      state: 'Tamil Nadu',
      status: 'Active',
      lastLogin: '2024-09-20'
    }
  ]);

  const getStatusBadgeVariant = (status) => {
    return status === 'Active' ? 'success' : 'warning';
  };

  const getUserInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <PageContainer>
      <PageHeader>
        <h1>User Management</h1>
        <p>Manage government officials and their access permissions</p>
      </PageHeader>

      <UserGrid>
        {users.map((user) => (
          <UserCard key={user.id}>
            <div className="user-header">
              <div className="avatar">
                {getUserInitials(user.name)}
              </div>
              <div className="user-info">
                <div className="name">{user.name}</div>
                <div className="email">{user.email}</div>
              </div>
            </div>

            <div className="user-details">
              <div className="detail-row">
                <span className="label">Role:</span>
                <span className="value">{user.role}</span>
              </div>
              <div className="detail-row">
                <span className="label">Department:</span>
                <span className="value">{user.department}</span>
              </div>
              <div className="detail-row">
                <span className="label">State:</span>
                <span className="value">{user.state}</span>
              </div>
              <div className="detail-row">
                <span className="label">Status:</span>
                <Badge variant={getStatusBadgeVariant(user.status)}>
                  {user.status}
                </Badge>
              </div>
              <div className="detail-row">
                <span className="label">Last Login:</span>
                <span className="value">{user.lastLogin}</span>
              </div>
            </div>

            <div className="user-actions">
              <Button variant="outline" size="sm">
                Edit
              </Button>
              <Button variant="primary" size="sm">
                View Details
              </Button>
            </div>
          </UserCard>
        ))}
      </UserGrid>
    </PageContainer>
  );
};

export default ManageUserPage;