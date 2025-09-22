import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import stateLocations from '../data/stateLocations';

const EnhancedGovernmentLogin = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedState, setSelectedState] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [locationType, setLocationType] = useState('city'); // 'city' or 'village'
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
  ];

  const departments = {
    city: [
      'Police Department', 'Health Department', 'Education Department',
      'Public Works Department', 'Revenue Department', 'Forest Department',
      'Transport Department', 'Municipal Corporation', 'District Collectorate',
      'Agriculture Department', 'Social Welfare Department', 'Tourism Department',
      'Urban Development Authority', 'Metropolitan Development Authority',
      'City Planning Department', 'Traffic Police Department'
    ],
    village: [
      'Panchayat Office', 'Block Development Office', 'Primary Health Center',
      'Rural Development Department', 'Agriculture Extension Office',
      'Village Revenue Office', 'Krishi Vigyan Kendra', 'Veterinary Dispensary',
      'Rural Post Office', 'MNREGA Office', 'Forest Range Office',
      'Rural Education Office'
    ]
  };

  const roles = {
    // City departments
    'Police Department': ['Sub Inspector', 'Inspector', 'Assistant Commissioner', 'Deputy Commissioner'],
    'Health Department': ['Medical Officer', 'Health Inspector', 'District Health Officer', 'Chief Medical Officer'],
    'Education Department': ['Block Education Officer', 'District Education Officer', 'Principal', 'Teacher'],
    'Public Works Department': ['Assistant Engineer', 'Executive Engineer', 'Superintendent Engineer', 'Chief Engineer'],
    'Revenue Department': ['Tehsildar', 'Sub Divisional Magistrate', 'District Magistrate', 'Revenue Inspector'],
    'Forest Department': ['Forest Guard', 'Forest Ranger', 'Divisional Forest Officer', 'Conservator of Forests'],
    'Transport Department': ['Motor Vehicle Inspector', 'Regional Transport Officer', 'Secretary Transport', 'Transport Commissioner'],
    'Municipal Corporation': ['Health Officer', 'Executive Officer', 'Municipal Commissioner', 'Mayor'],
    'District Collectorate': ['Block Development Officer', 'Sub Collector', 'District Collector', 'Additional Collector'],
    'Agriculture Department': ['Agriculture Officer', 'Joint Director', 'Director Agriculture', 'Additional Director'],
    'Social Welfare Department': ['Welfare Officer', 'District Welfare Officer', 'Project Director', 'Commissioner'],
    'Tourism Department': ['Tourism Officer', 'Assistant Director', 'Director Tourism', 'Secretary Tourism'],
    'Urban Development Authority': ['Assistant Planner', 'Town Planner', 'Chief Town Planner', 'Development Commissioner'],
    'Metropolitan Development Authority': ['Project Officer', 'Assistant Commissioner', 'Commissioner', 'Chairman'],
    'City Planning Department': ['Junior Planner', 'Senior Planner', 'Chief Planner', 'Planning Commissioner'],
    'Traffic Police Department': ['Traffic Constable', 'Traffic Inspector', 'Assistant Commissioner Traffic', 'Joint Commissioner Traffic'],
    
    // Village departments
    'Panchayat Office': ['Panchayat Secretary', 'Sarpanch', 'Block Panchayat Officer', 'District Panchayat Officer'],
    'Block Development Office': ['Village Extension Officer', 'Block Development Officer', 'Assistant Development Officer', 'Project Director'],
    'Primary Health Center': ['ANM', 'Staff Nurse', 'Medical Officer', 'Block Medical Officer'],
    'Rural Development Department': ['Field Assistant', 'Project Officer', 'Assistant Director', 'District Rural Development Officer'],
    'Agriculture Extension Office': ['Agriculture Assistant', 'Agriculture Extension Officer', 'Block Agriculture Officer', 'District Agriculture Officer'],
    'Village Revenue Office': ['Patwari', 'Lekhpal', 'Village Revenue Officer', 'Tehsildar'],
    'Krishi Vigyan Kendra': ['Subject Matter Specialist', 'Program Coordinator', 'Senior Scientist', 'Head KVK'],
    'Veterinary Dispensary': ['Veterinary Assistant', 'Veterinary Officer', 'Deputy Director', 'Joint Director Animal Husbandry'],
    'Rural Post Office': ['Postal Assistant', 'Postmaster', 'Assistant Superintendent', 'Superintendent'],
    'MNREGA Office': ['Job Card Assistant', 'Program Officer', 'Block Program Officer', 'District Program Coordinator'],
    'Forest Range Office': ['Forest Guard', 'Forester', 'Range Forest Officer', 'Deputy Conservator of Forests'],
    'Rural Education Office': ['Primary Teacher', 'Head Teacher', 'Block Resource Coordinator', 'District Education Officer']
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedState && selectedDepartment && selectedRole && selectedLocation && credentials.username && credentials.password) {
      login({
        username: credentials.username,
        state: selectedState,
        department: selectedDepartment,
        role: selectedRole,
        location: selectedLocation,
        locationType: locationType
      });
      
      // Navigate to dashboard after successful login
      navigate('/dashboard', { replace: true });
    }
  };

  // Handle state change to reset dependent selections
  const handleStateChange = (state) => {
    setSelectedState(state);
    setSelectedDepartment('');
    setSelectedRole('');
    setSelectedLocation('');
  };

  // Handle location type change (city/village)
  const handleLocationTypeChange = (type) => {
    setLocationType(type);
    setSelectedLocation('');
    setSelectedDepartment('');
    setSelectedRole('');
  };

  // Get available departments based on location type
  const getAvailableDepartments = () => {
    return locationType === 'city' ? departments.city : departments.village;
  };

  // Get available locations for selected state
  const getAvailableLocations = () => {
    if (!selectedState || !stateLocations[selectedState]) return [];
    return locationType === 'city' 
      ? stateLocations[selectedState].cities 
      : stateLocations[selectedState].villages;
  };

  const useDemoCredentials = () => {
    setCredentials({ username: 'DEMO001', password: 'demo123' });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f4c75 0%, #3282b8 50%, #bbe1fa 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Georgia, "Times New Roman", serif',
      position: 'relative'
    }}>
      {/* Government Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        zIndex: 1
      }} />
      
      <div style={{
        background: 'white',
        border: '3px solid #FF9933',
        borderRadius: '8px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,153,51,0.1)',
        width: '100%',
        maxWidth: '900px',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        minHeight: '600px'
      }}>
        {/* Government Header Stripe */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #FF9933 33%, #FFFFFF 33%, #FFFFFF 66%, #138808 66%)',
          borderRadius: '5px 5px 0 0'
        }} />
        
        {/* Left Panel - Selections */}
        <div style={{
          flex: '1',
          padding: '50px 30px 40px 40px',
          borderRight: '2px solid #FF9933',
          background: 'linear-gradient(135deg, #fef7e6, #fff7ed)'
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            {/* Ashoka Chakra */}
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto 15px',
              background: '#000080',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px solid #FF9933',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px'
              }}>
                ☸
              </div>
            </div>
            
            <h1 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#000080',
              margin: '0 0 5px 0',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              भारत सरकार
            </h1>
            <h2 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#000080',
              margin: '0 0 8px 0'
            }}>
              Government of India
            </h2>
            <div style={{
              width: '60px',
              height: '2px',
              background: '#FF9933',
              margin: '12px auto',
            }} />
          </div>

          {/* Selection Form */}
          <div>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#000080',
              margin: '0 0 20px 0',
              textAlign: 'center',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Department Selection
            </h3>

            {/* State Selection */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '12px',
                fontWeight: '700',
                color: '#000080',
                marginBottom: '8px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                State / Union Territory
              </label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedDepartment('');
                  setSelectedRole('');
                }}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: '2px solid #FF9933',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: 'white',
                  outline: 'none',
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                  fontFamily: 'Georgia, serif'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#000080';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#FF9933';
                }}
              >
                <option value="">Select your state...</option>
                {indianStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* Location Selection */}
            {selectedState && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#000080',
                  marginBottom: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Location Type
                </label>
                
                {/* Modern Location Type Toggle */}
                <div style={{
                  display: 'flex',
                  background: '#f8fafc',
                  borderRadius: '8px',
                  padding: '4px',
                  marginBottom: '16px',
                  border: '1px solid #e2e8f0'
                }}>
                  <button
                    type="button"
                    onClick={() => handleLocationTypeChange('city')}
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      background: locationType === 'city' ? '#000080' : 'transparent',
                      color: locationType === 'city' ? 'white' : '#64748b',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: locationType === 'city' ? '0 2px 4px rgba(0,0,128,0.2)' : 'none'
                    }}
                  >
                    Urban/City
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLocationTypeChange('village')}
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      background: locationType === 'village' ? '#000080' : 'transparent',
                      color: locationType === 'village' ? 'white' : '#64748b',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: locationType === 'village' ? '0 2px 4px rgba(0,0,128,0.2)' : 'none'
                    }}
                  >
                    Rural/Village
                  </button>
                </div>

                <label style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#000080',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Select {locationType === 'city' ? 'City' : 'Village'}
                </label>

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: 'white',
                    outline: 'none',
                    transition: 'all 0.2s ease',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    color: '#1e293b',
                    cursor: 'pointer'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#000080';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0,0,128,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="">Choose your {locationType}...</option>
                  {getAvailableLocations().map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Department Selection */}
            {selectedLocation && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#000080',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Department
                </label>
                <select
                  value={selectedDepartment}
                  onChange={(e) => {
                    setSelectedDepartment(e.target.value);
                    setSelectedRole('');
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid #FF9933',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: 'white',
                    outline: 'none',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                    fontFamily: 'Georgia, serif'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#000080';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#FF9933';
                  }}
                >
                  <option value="">Select your department...</option>
                  {getAvailableDepartments().map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Role Selection */}
            {selectedDepartment && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#000080',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Role
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '2px solid #FF9933',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: 'white',
                    outline: 'none',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                    fontFamily: 'Georgia, serif'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#000080';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#FF9933';
                  }}
                >
                  <option value="">Select your role...</option>
                  {roles[selectedDepartment]?.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div style={{
          flex: '1',
          padding: '50px 40px 40px 30px',
          background: 'white'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '700',
              color: '#000080',
              margin: '0 0 8px 0',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              Secure Authentication
            </h3>
            <p style={{
              color: '#4a5568',
              fontSize: '14px',
              margin: 0,
              fontStyle: 'italic'
            }}>
              Digital India Portal
            </p>
            <div style={{
              width: '60px',
              height: '2px',
              background: '#FF9933',
              margin: '15px auto',
            }} />
          </div>

          <form onSubmit={handleSubmit}>
            {/* Show login form only if ALL selections from first section are completed */}
            {selectedState && selectedLocation && selectedDepartment && selectedRole ? (
              <>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '700',
                    color: '#000080',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Government ID
                  </label>
                  <input
                    type="text"
                    value={credentials.username}
                    onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                    placeholder="GOVID123456"
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '2px solid #FF9933',
                      borderRadius: '4px',
                      fontSize: '15px',
                      backgroundColor: '#fafafa',
                      outline: 'none',
                      transition: 'all 0.2s',
                      fontFamily: 'Georgia, serif'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#000080';
                      e.target.style.backgroundColor = 'white';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#FF9933';
                      e.target.style.backgroundColor = '#fafafa';
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '700',
                    color: '#000080',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Password
                  </label>
                  <input
                    type="password"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    placeholder="Enter your password"
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '2px solid #FF9933',
                      borderRadius: '4px',
                      fontSize: '15px',
                      backgroundColor: '#fafafa',
                      outline: 'none',
                      transition: 'all 0.2s',
                      fontFamily: 'Georgia, serif'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#000080';
                      e.target.style.backgroundColor = 'white';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#FF9933';
                      e.target.style.backgroundColor = '#fafafa';
                    }}
                  />
                </div>

                {/* Demo Credentials */}
                <div style={{
                  background: 'linear-gradient(135deg, #fef7e6, #fff7ed)',
                  border: '2px solid #FF9933',
                  borderRadius: '6px',
                  padding: '16px',
                  marginBottom: '24px'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '10px',
                    gap: '8px'
                  }}>
                    <div style={{
                      width: '18px',
                      height: '18px',
                      background: '#FF9933',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '10px',
                      fontWeight: 'bold'
                    }}>
                      !
                    </div>
                    <p style={{
                      fontSize: '12px',
                      color: '#000080',
                      margin: 0,
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Demo Credentials
                    </p>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '13px',
                    fontFamily: 'Georgia, serif'
                  }}>
                    <div style={{ color: '#4a5568' }}><strong style={{ color: '#000080' }}>Gov ID:</strong> DEMO001</div>
                    <div style={{ color: '#4a5568' }}><strong style={{ color: '#000080' }}>Password:</strong> demo123</div>
                  </div>
                  <button
                    type="button"
                    onClick={useDemoCredentials}
                    style={{
                      marginTop: '12px',
                      padding: '8px 16px',
                      background: 'linear-gradient(135deg, #FF9933, #ff7f00)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      transition: 'all 0.2s',
                      fontFamily: 'Georgia, serif'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, #e68a00, #FF9933)';
                      e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, #FF9933, #ff7f00)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    Use Demo Credentials
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '16px',
                    background: 'linear-gradient(135deg, #000080, #0f4c75)',
                    color: 'white',
                    border: '2px solid #FF9933',
                    borderRadius: '4px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontFamily: 'Georgia, serif',
                    boxShadow: '0 4px 12px rgba(0,0,128,0.3)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(0,0,128,0.4)';
                    e.target.style.background = 'linear-gradient(135deg, #0f4c75, #000080)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(0,0,128,0.3)';
                    e.target.style.background = 'linear-gradient(135deg, #000080, #0f4c75)';
                  }}
                >
                  Access Government Portal
                </button>
              </>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: '#4a5568'
              }}>
                <div style={{
                  fontSize: '48px',
                  marginBottom: '16px'
                }}>
                  🔒
                </div>
                <p style={{
                  fontSize: '14px',
                  fontStyle: 'italic',
                  lineHeight: '1.6',
                  marginBottom: '12px'
                }}>
                  Please complete all selections from the Department Selection section:
                </p>
                <div style={{
                  fontSize: '13px',
                  color: '#000080',
                  fontWeight: '600',
                  lineHeight: '1.8',
                  textAlign: 'left',
                  maxWidth: '280px',
                  margin: '0 auto'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '4px',
                    color: selectedState ? '#10b981' : '#ef4444'
                  }}>
                    <span style={{ marginRight: '8px' }}>
                      {selectedState ? '✅' : '❌'}
                    </span>
                    State / Union Territory
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '4px',
                    color: selectedLocation ? '#10b981' : '#ef4444'
                  }}>
                    <span style={{ marginRight: '8px' }}>
                      {selectedLocation ? '✅' : '❌'}
                    </span>
                    Location ({locationType === 'city' ? 'City' : 'Village'})
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '4px',
                    color: selectedDepartment ? '#10b981' : '#ef4444'
                  }}>
                    <span style={{ marginRight: '8px' }}>
                      {selectedDepartment ? '✅' : '❌'}
                    </span>
                    Department
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '4px',
                    color: selectedRole ? '#10b981' : '#ef4444'
                  }}>
                    <span style={{ marginRight: '8px' }}>
                      {selectedRole ? '✅' : '❌'}
                    </span>
                    Role
                  </div>
                </div>
                <p style={{
                  fontSize: '12px',
                  fontStyle: 'italic',
                  color: '#6b7280',
                  marginTop: '16px'
                }}>
                  Authentication form will appear once all selections are complete
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnhancedGovernmentLogin;