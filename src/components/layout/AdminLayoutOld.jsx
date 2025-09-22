import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { appwriteService } from '../../services/appwriteService';

const AdminLayout = ({ children }) => {
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [showContent, setShowContent] = useState('Dashboard');
  const [reports, setReports] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Filters
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  
  const { user } = useAuth();

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  // Load reports when filters change
  useEffect(() => {
    if (showContent === 'Reports') {
      loadReports();
    }
  }, [selectedDepartment, selectedState, selectedCity, showContent]);

  // Load cities when state changes
  useEffect(() => {
    if (selectedState && selectedState !== 'All') {
      loadCitiesByState(selectedState);
    } else {
      setCities([]);
      setSelectedCity('All');
    }
  }, [selectedState]);

  const loadInitialData = async () => {
    try {
      const [departmentsList, statesList] = await Promise.all([
        appwriteService.getDepartments(),
        appwriteService.getStates()
      ]);
      setDepartments(departmentsList);
      setStates(statesList);
    } catch (error) {
      console.error('Error loading initial data:', error);
    }
  };

  const loadCitiesByState = async (state) => {
    try {
      const citiesList = await appwriteService.getCitiesByState(state);
      setCities(citiesList);
    } catch (error) {
      console.error('Error loading cities:', error);
    }
  };

  const loadReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const filters = {
        department: selectedDepartment !== 'All' ? selectedDepartment : undefined,
        state: selectedState !== 'All' ? selectedState : undefined,
        city: selectedCity !== 'All' ? selectedCity : undefined
      };
      
      const reportsData = await appwriteService.getCitizenReports(filters);
      setReports(reportsData);
    } catch (error) {
      console.error('Error loading reports:', error);
      setError('Failed to load reports. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAssignOfficer = async (reportId, officerId, officerName) => {
    try {
      await appwriteService.assignOfficer(reportId, officerId, officerName);
      // Reload reports to reflect changes
      loadReports();
    } catch (error) {
      console.error('Error assigning officer:', error);
    }
  };

  const handleUpdateStatus = async (reportId, newStatus) => {
    try {
      await appwriteService.updateReportStatus(reportId, newStatus);
      // Reload reports to reflect changes
      loadReports();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };
    return {
      'Public Works Department': [
        {
          id: 1,
          citizen: 'Rajesh Kumar',
          phone: '+91-9876543210',
          issue: 'Major pothole causing accidents on MG Road',
          location: 'MG Road, near City Mall, Sector 15, Gurgaon - 122001',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Road & Infrastructure',
          priority: 'HIGH',
          time: '2 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 4,
          citizen: 'Neha Patel',
          phone: '+91-9345678901',
          issue: 'Bridge railing damaged, safety concern for pedestrians',
          location: 'Main Bridge, Yamuna Expressway, Greater Noida - 201308',
          city: 'Greater Noida',
          state: 'Uttar Pradesh',
          category: 'Infrastructure Safety',
          priority: 'HIGH',
          time: '4 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 7,
          citizen: 'Vikram Singh',
          phone: '+91-9567890123',
          issue: 'Damaged sidewalk causing difficulty for elderly citizens',
          location: 'Mall Road, near Bus Stand, Shimla - 171001',
          city: 'Shimla',
          state: 'Himachal Pradesh',
          category: 'Road & Infrastructure',
          priority: 'MEDIUM',
          time: '1 day ago',
          priorityColor: '#f59e0b',
          priorityIcon: '🟠'
        },
        {
          id: 14,
          citizen: 'Manoj Gupta',
          phone: '+91-9123450987',
          issue: 'Road construction incomplete for 6 months',
          location: 'NH-48, Sector 21, Gurgaon - 122015',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Road Construction',
          priority: 'HIGH',
          time: '3 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 15,
          citizen: 'Anita Sharma',
          phone: '+91-9234561098',
          issue: 'Broken streetlight causing accidents at night',
          location: 'Connaught Place Metro Station, New Delhi - 110001',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Road Safety',
          priority: 'HIGH',
          time: '5 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        }
      ],
      'Electricity Board': [
        {
          id: 2,
          citizen: 'Priya Sharma',
          phone: '+91-9123456789',
          issue: 'Street lights not working in residential area',
          location: 'Block A, Green Valley Society, Noida - 201301',
          city: 'Noida',
          state: 'Uttar Pradesh',
          category: 'Electricity & Utilities',
          priority: 'MEDIUM',
          time: '5 hours ago',
          priorityColor: '#f59e0b',
          priorityIcon: '🟠'
        },
        {
          id: 5,
          citizen: 'Arjun Reddy',
          phone: '+91-9234567890',
          issue: 'Power outage in industrial area affecting businesses',
          location: 'Industrial Area Phase 2, Gurgaon - 122016',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Power Supply',
          priority: 'HIGH',
          time: '6 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 8,
          citizen: 'Kavya Nair',
          phone: '+91-9678901234',
          issue: 'Transformer making loud noise, residents concerned',
          location: 'Malleswaram Extension, Bangalore - 560003',
          city: 'Bangalore',
          state: 'Karnataka',
          category: 'Electricity Infrastructure',
          priority: 'MEDIUM',
          time: '8 hours ago',
          priorityColor: '#f59e0b',
          priorityIcon: '🟠'
        },
        {
          id: 16,
          citizen: 'Rahul Verma',
          phone: '+91-9345612789',
          issue: 'Frequent power cuts affecting work from home',
          location: 'Cyber City, DLF Phase 3, Gurgaon - 122002',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Power Supply',
          priority: 'MEDIUM',
          time: '2 hours ago',
          priorityColor: '#f59e0b',
          priorityIcon: '🟠'
        }
      ],
      'Municipal Corporation': [
        {
          id: 3,
          citizen: 'Amit Singh',
          phone: '+91-9876501234',
          issue: 'Public park needs maintenance and cleaning',
          location: 'Central Park, Connaught Place, New Delhi - 110001',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Public Spaces',
          priority: 'LOW',
          time: '1 day ago',
          priorityColor: '#059669',
          priorityIcon: '🟢'
        },
        {
          id: 6,
          citizen: 'Sunita Devi',
          phone: '+91-9456789012',
          issue: 'Overflowing garbage bins near market area',
          location: 'Karol Bagh Market, New Delhi - 110005',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Waste Management',
          priority: 'MEDIUM',
          time: '12 hours ago',
          priorityColor: '#f59e0b',
          priorityIcon: '🟠'
        },
        {
          id: 9,
          citizen: 'Ravi Kumar',
          phone: '+91-9789012345',
          issue: 'Stray dog menace in residential colony',
          location: 'Sector 12, Dwarka, New Delhi - 110078',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Public Safety',
          priority: 'LOW',
          time: '2 days ago',
          priorityColor: '#059669',
          priorityIcon: '🟢'
        },
        {
          id: 17,
          citizen: 'Deepika Agarwal',
          phone: '+91-9456781234',
          issue: 'Park benches broken and need replacement',
          location: 'Leisure Valley Park, Sector 29, Gurgaon - 122001',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Public Spaces',
          priority: 'LOW',
          time: '6 hours ago',
          priorityColor: '#059669',
          priorityIcon: '🟢'
        }
      ],
      'Water & Sanitation': [
        {
          id: 10,
          citizen: 'Meera Joshi',
          phone: '+91-9890123456',
          issue: 'Water leakage from main pipeline causing road damage',
          location: 'Ring Road, Rajouri Garden, New Delhi - 110027',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Water Supply',
          priority: 'HIGH',
          time: '3 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 11,
          citizen: 'Prakash Gupta',
          phone: '+91-9901234567',
          issue: 'Sewage overflow in residential area',
          location: 'Lajpat Nagar, New Delhi - 110024',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Sanitation',
          priority: 'HIGH',
          time: '5 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 18,
          citizen: 'Suresh Chand',
          phone: '+91-9567812345',
          issue: 'Water shortage in residential area for 3 days',
          location: 'Sushant Lok Phase 1, Gurgaon - 122009',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Water Supply',
          priority: 'HIGH',
          time: '1 hour ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        }
      ],
      'Health Department': [
        {
          id: 12,
          citizen: 'Dr. Anjali Verma',
          phone: '+91-9012345678',
          issue: 'Hospital equipment malfunction affecting patient care',
          location: 'Government Hospital, Sector 30, Gurgaon - 122001',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Healthcare Services',
          priority: 'HIGH',
          time: '1 hour ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 19,
          citizen: 'Nurse Rekha Singh',
          phone: '+91-9678123456',
          issue: 'Medicine shortage in primary health center',
          location: 'Primary Health Center, Lajpat Nagar, New Delhi - 110024',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Medical Supplies',
          priority: 'HIGH',
          time: '4 hours ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        }
      ],
      'Traffic Police': [
        {
          id: 13,
          citizen: 'Rohit Sharma',
          phone: '+91-9123450987',
          issue: 'Traffic signal not working causing major congestion',
          location: 'CP Metro Station, Connaught Place, New Delhi - 110001',
          city: 'New Delhi',
          state: 'Delhi',
          category: 'Traffic Management',
          priority: 'HIGH',
          time: '30 minutes ago',
          priorityColor: '#dc2626',
          priorityIcon: '🔴'
        },
        {
          id: 20,
          citizen: 'Pooja Mehta',
          phone: '+91-9789123456',
          issue: 'Illegal parking blocking emergency vehicle access',
          location: 'Golf Course Road, Sector 54, Gurgaon - 122002',
          city: 'Gurgaon',
          state: 'Haryana',
          category: 'Traffic Violations',
          priority: 'MEDIUM',
          time: '2 hours ago',
          priorityColor: '#f59e0b',
          priorityIcon: '🟠'
        }
      ]
    };
  };

  // Filter reports by department, state, and city
  const getFilteredReports = (department, userState, userCity) => {
    const allReports = getAllReports();
    const departmentReports = allReports[department] || [];
    
    return departmentReports.filter(report => {
      const matchesState = !userState || report.state === userState;
      const matchesCity = !userCity || report.city === userCity;
      return matchesState && matchesCity;
    });
  };

  const currentReports = getFilteredReports(user?.department, user?.state, user?.location);
  const pendingCount = currentReports.filter(r => r.priority === 'HIGH').length;
  const mediumCount = currentReports.filter(r => r.priority === 'MEDIUM').length;
  const lowCount = currentReports.filter(r => r.priority === 'LOW').length;

  const handleSectionClick = (section) => {
    setActiveSection(section);
    setShowContent(section);
  };

  const renderContent = () => {
    switch (showContent) {
      case 'Dashboard':
        return children;
        
      case 'Report Issues':
        return (
          <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, color: '#1f2937' }}>
                {user?.department || 'Department'} - {user?.location || user?.state || 'Area'} Reports
              </h2>
              <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                Reports for {user?.department || 'your department'} in {user?.location || 'your area'}, {user?.state || 'India'}
                {currentReports.length === 0 && ' (No reports in this area)'}
              </p>
              <div style={{ 
                background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 50%, #312e81 100%)', 
                color: 'white', 
                padding: '0.75rem 1rem', 
                borderRadius: '6px', 
                marginTop: '0.75rem',
                fontSize: '0.9rem',
                display: 'inline-block'
              }}>
                📍 Viewing: {user?.location || user?.state || 'All Areas'} | 🏢 {user?.department || 'All Departments'}
              </div>
            </div>
            
            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc2626' }}>{pendingCount}</div>
                <div style={{ color: '#7f1d1d', fontSize: '0.9rem' }}>High Priority</div>
              </div>
              <div style={{ background: '#fef3c7', border: '1px solid #fcd34d', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b' }}>{mediumCount}</div>
                <div style={{ color: '#92400e', fontSize: '0.9rem' }}>Medium Priority</div>
              </div>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>{lowCount}</div>
                <div style={{ color: '#065f46', fontSize: '0.9rem' }}>Low Priority</div>
              </div>
              <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb' }}>{currentReports.length}</div>
                <div style={{ color: '#1e40af', fontSize: '0.9rem' }}>Total Reports</div>
              </div>
            </div>

            {/* Citizen Reports List */}
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                <h3 style={{ margin: 0, color: '#1f2937', fontSize: '1.25rem' }}>
                  Local Area Reports - {user?.location || user?.state || 'Area'}
                </h3>
                <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {user?.department || 'Department'} reports from {user?.location || user?.state || 'your assigned area'}
                </p>
              </div>

              {/* Dynamic Citizen Reports */}
              <div style={{ padding: '0' }}>
                {currentReports.length > 0 ? (
                  currentReports.map((report) => (
                    <div key={report.id} style={{ padding: '1.5rem', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ background: report.priorityColor, color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', marginRight: '1rem' }}>
                            {report.priorityIcon} {report.priority}
                          </span>
                          <strong style={{ color: '#1f2937' }}>{report.citizen}</strong>
                          <span style={{ color: '#6b7280', marginLeft: '1rem', fontSize: '0.9rem' }}>{report.phone}</span>
                        </div>
                        <div style={{ color: '#374151', marginBottom: '0.5rem' }}>
                          <strong>Issue:</strong> {report.issue}
                        </div>
                        <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                          <strong>Location:</strong> {report.location}
                        </div>
                        <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                          <strong>Area:</strong> {report.city}, {report.state}
                        </div>
                        <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                          <strong>Category:</strong> {report.category} | <strong>Reported:</strong> {report.time}
                        </div>
                      </div>
                      <div style={{ marginLeft: '2rem', minWidth: '300px' }}>
                        <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '6px', padding: '1rem' }}>
                          <div style={{ marginBottom: '0.75rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.8rem', fontWeight: '600', color: '#374151' }}>Assign To Officer</label>
                            <input type="text" placeholder="Officer ID" style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '0.9rem', marginBottom: '0.25rem' }} />
                            <input type="text" placeholder="Officer Name" style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '0.9rem' }} />
                          </div>
                          <div style={{ marginBottom: '0.75rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.8rem', fontWeight: '600', color: '#374151' }}>Local Unit/Zone</label>
                            <select style={{ width: '100%', padding: '0.5rem', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '0.9rem' }}>
                              <option>{report.city} - {user?.department}</option>
                              <option>{report.city} Zone 1</option>
                              <option>{report.city} Zone 2</option>
                              <option>{report.city} Emergency Unit</option>
                              <option>{report.city} Field Office</option>
                            </select>
                          </div>
                          <button style={{ background: '#10b981', color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', width: '100%' }}>
                            Assign Task
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                    <h4 style={{ margin: '0 0 1rem 0' }}>No Reports in {user?.location || user?.state || 'This Area'}</h4>
                    <p>No citizen reports found for {user?.department || 'your department'} in {user?.location || user?.state || 'this area'}.</p>
                    <div style={{ 
                      background: '#f0f9ff', 
                      border: '1px solid #bae6fd', 
                      borderRadius: '6px', 
                      padding: '1rem', 
                      marginTop: '1rem',
                      fontSize: '0.9rem'
                    }}>
                      <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#1e40af' }}>Location Filter Active:</p>
                      <p style={{ margin: 0 }}>
                        Currently showing reports for: <strong>{user?.location || user?.state || 'Unknown Area'}</strong><br/>
                        Department: <strong>{user?.department || 'Unknown Department'}</strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      
      case 'Guidelines':
        return (
          <div style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Government Administration Guidelines for India</h2>
            <div style={{ marginBottom: '2rem', background: '#fef7ed', border: '1px solid #fed7aa', borderRadius: '8px', padding: '1rem' }}>
              <p style={{ color: '#9a3412', fontWeight: '600', margin: 0 }}>
                "Efficient administration is the backbone of good governance. Every administrative decision impacts millions of citizens."
              </p>
            </div>
            
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Administrative Issue Management Process</h3>
                <ul style={{ lineHeight: '1.6', color: '#4b5563' }}>
                  <li><strong>Issue Assessment:</strong> Evaluate administrative bottlenecks, resource constraints, and procedural gaps</li>
                  <li><strong>Stakeholder Mapping:</strong> Identify all departments, officials, and citizen groups affected by the issue</li>
                  <li><strong>Documentation:</strong> Maintain detailed records of decisions, approvals, and implementation timelines</li>
                  <li><strong>Priority Classification:</strong> Categorize based on public impact, urgency, and available resources</li>
                  <li><strong>Progress Monitoring:</strong> Regular review of implementation status and course correction</li>
                </ul>
              </div>

              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Common Administrative Challenges</h3>
                <ul style={{ lineHeight: '1.6', color: '#4b5563' }}>
                  <li><strong>Resource Management:</strong> Budget allocation, personnel deployment, equipment procurement</li>
                  <li><strong>Inter-departmental Coordination:</strong> Communication gaps, overlapping responsibilities, conflicting priorities</li>
                  <li><strong>Policy Implementation:</strong> Translation of policy directives into actionable ground-level programs</li>
                  <li><strong>Public Service Delivery:</strong> Citizen service optimization, complaint resolution, transparency</li>
                  <li><strong>Technology Integration:</strong> Digital transformation, data management, system interoperability</li>
                </ul>
              </div>

              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Administrative Rights & Responsibilities</h3>
                <ul style={{ lineHeight: '1.6', color: '#4b5563' }}>
                  <li><strong>Decision Making Authority:</strong> Exercise administrative powers within designated jurisdiction and hierarchy</li>
                  <li><strong>Accountability Framework:</strong> Ensure transparent, ethical, and timely execution of administrative duties</li>
                  <li><strong>Public Engagement:</strong> Facilitate citizen participation in governance through consultations and feedback</li>
                  <li><strong>Resource Stewardship:</strong> Efficient utilization of public resources and prevention of wastage</li>
                  <li><strong>Continuous Improvement:</strong> Regular assessment and enhancement of administrative processes</li>
                </ul>
              </div>

              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Administrative Hierarchy & Coordination</h3>
                <ul style={{ lineHeight: '1.6', color: '#4b5563' }}>
                  <li><strong>Central Government:</strong> Policy formulation, national programs, inter-state coordination</li>
                  <li><strong>State Administration:</strong> State-level implementation, resource distribution, monitoring</li>
                  <li><strong>District Administration:</strong> Ground-level execution, citizen interface, local coordination</li>
                  <li><strong>Municipal Bodies:</strong> Urban governance, local services, community development</li>
                  <li><strong>Panchayati Raj:</strong> Rural administration, grassroots governance, local planning</li>
                </ul>
              </div>

              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Administrative Timeline Standards</h3>
                <ul style={{ lineHeight: '1.6', color: '#4b5563' }}>
                  <li><strong>Critical Issues:</strong> 24-48 hours (public safety, emergency services, crisis management)</li>
                  <li><strong>High Priority:</strong> 3-7 days (citizen services, administrative approvals, resource allocation)</li>
                  <li><strong>Medium Priority:</strong> 15-30 days (policy implementation, project planning, system upgrades)</li>
                  <li><strong>Long-term Planning:</strong> 30-90 days (strategic initiatives, infrastructure development, reforms)</li>
                  <li><strong>Escalation Protocol:</strong> Clear chain of command for unresolved administrative issues</li>
                </ul>
              </div>

              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Digital Governance & E-Administration</h3>
                <ul style={{ lineHeight: '1.6', color: '#4b5563' }}>
                  <li><strong>Administrative Dashboards:</strong> Real-time monitoring of departmental performance and citizen services</li>
                  <li><strong>Inter-department Portals:</strong> Seamless information sharing and collaborative decision making</li>
                  <li><strong>Citizen Service Integration:</strong> Unified platforms for service delivery and complaint resolution</li>
                  <li><strong>Data-driven Decisions:</strong> Analytics and reporting for evidence-based policy making</li>
                  <li><strong>Digital Documentation:</strong> Paperless workflows, electronic approvals, and audit trails</li>
                </ul>
              </div>

              <div style={{ background: '#f0f9ff', borderRadius: '8px', padding: '1.5rem', border: '1px solid #bae6fd' }}>
                <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>Administrative Performance Metrics</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>0</div>
                    <div style={{ color: '#4b5563' }}>Tasks Completed</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>0</div>
                    <div style={{ color: '#4b5563' }}>Departments Coordinated</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>0%</div>
                    <div style={{ color: '#4b5563' }}>Administrative Efficiency</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>0 Hours</div>
                    <div style={{ color: '#4b5563' }}>Average Processing Time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'Achievements':
        return (
          <div style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Achievements & Recognition</h2>
            <div style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '3rem 2rem', 
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center',
              border: '2px dashed #e5e7eb'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem', color: '#f59e0b' }}>�</div>
              <h3 style={{ 
                color: '#1e40af', 
                fontSize: '1.5rem', 
                marginBottom: '1rem',
                fontWeight: '600'
              }}>
                Building Excellence in Public Administration!
              </h3>
              <p style={{ 
                color: '#6b7280', 
                fontSize: '1rem', 
                lineHeight: '1.6',
                maxWidth: '500px',
                margin: '0 auto 1.5rem'
              }}>
                As a government administrator, your dedication to efficient public service delivery and citizen welfare will be recognized here. Your achievements in streamlining processes and improving governance will inspire others.
              </p>
              <div style={{
                background: '#fef7ed',
                border: '1px solid #fed7aa',
                borderRadius: '8px',
                padding: '1rem',
                marginTop: '1.5rem'
              }}>
                <p style={{ 
                  color: '#9a3412', 
                  fontWeight: '600',
                  margin: 0,
                  fontSize: '0.9rem'
                }}>
                  💡 Admin Tip: Complete administrative tasks, resolve citizen issues, and implement process improvements to earn recognition badges!
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'Analytics':
        return (
          <div style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#1f2937' }}>Administrative Analytics Dashboard</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                <h3 style={{ color: '#1e40af', fontSize: '2rem', margin: '0.5rem 0' }}>0</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>Administrative Tasks This Month</p>
              </div>
              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                <h3 style={{ color: '#059669', fontSize: '2rem', margin: '0.5rem 0' }}>0%</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>Administrative Efficiency</p>
              </div>
              <div style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                <h3 style={{ color: '#dc2626', fontSize: '2rem', margin: '0.5rem 0' }}>0</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>Pending Administrative Actions</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return children;
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#f5f5f5',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      {/* Sidebar */}
      <div style={{
        width: '280px',
        background: 'linear-gradient(180deg, #1e40af 0%, #1e3a8a 50%, #312e81 100%)',
        color: 'white',
        padding: '1rem',
        boxShadow: '2px 0 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '2rem',
          padding: '1rem',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '8px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '12px',
            fontSize: '20px'
          }}>
            🧹
          </div>
          <div>
            <div style={{
              fontSize: '1.1rem',
              fontWeight: 'bold',
              color: '#ffffff'
            }}>
              Government Admin
            </div>
            <div style={{
              fontSize: '0.85rem',
              color: '#b8e6b8',
              fontWeight: '500'
            }}>
              Control Panel
            </div>
          </div>
        </div>
        
        <nav>
          <div 
            onClick={() => handleSectionClick('Dashboard')}
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              background: activeSection === 'Dashboard' ? 'rgba(255,255,255,0.15)' : 'transparent',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}>
            Dashboard
          </div>
          
          <div 
            onClick={() => handleSectionClick('Report Issues')}
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '6px',
              cursor: 'pointer',
              opacity: activeSection === 'Report Issues' ? '1' : '0.8',
              background: activeSection === 'Report Issues' ? 'rgba(255,255,255,0.15)' : 'transparent',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              if (activeSection !== 'Report Issues') {
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.opacity = '1';
              }
            }}
            onMouseOut={(e) => {
              if (activeSection !== 'Report Issues') {
                e.target.style.background = 'transparent';
                e.target.style.opacity = '0.8';
              }
            }}>
            Administrative Tasks
          </div>
          
          <div 
            onClick={() => handleSectionClick('Guidelines')}
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '6px',
              cursor: 'pointer',
              opacity: activeSection === 'Guidelines' ? '1' : '0.8',
              background: activeSection === 'Guidelines' ? 'rgba(255,255,255,0.15)' : 'transparent',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              if (activeSection !== 'Guidelines') {
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.opacity = '1';
              }
            }}
            onMouseOut={(e) => {
              if (activeSection !== 'Guidelines') {
                e.target.style.background = 'transparent';
                e.target.style.opacity = '0.8';
              }
            }}>
            Admin Guidelines
          </div>
          
          <div 
            onClick={() => handleSectionClick('Achievements')}
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '6px',
              cursor: 'pointer',
              opacity: activeSection === 'Achievements' ? '1' : '0.8',
              background: activeSection === 'Achievements' ? 'rgba(255,255,255,0.15)' : 'transparent',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              if (activeSection !== 'Achievements') {
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.opacity = '1';
              }
            }}
            onMouseOut={(e) => {
              if (activeSection !== 'Achievements') {
                e.target.style.background = 'transparent';
                e.target.style.opacity = '0.8';
              }
            }}>
            Recognition
          </div>
          
          <div 
            onClick={() => handleSectionClick('Analytics')}
            style={{
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '6px',
              cursor: 'pointer',
              opacity: activeSection === 'Analytics' ? '1' : '0.8',
              background: activeSection === 'Analytics' ? 'rgba(255,255,255,0.15)' : 'transparent',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              if (activeSection !== 'Analytics') {
                e.target.style.background = 'rgba(255,255,255,0.1)';
                e.target.style.opacity = '1';
              }
            }}
            onMouseOut={(e) => {
              if (activeSection !== 'Analytics') {
                e.target.style.background = 'transparent';
                e.target.style.opacity = '0.8';
              }
            }}>
            Admin Analytics
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Content Area */}
        <main style={{
          flex: 1,
          overflow: 'auto',
          padding: '2rem'
        }}>
          {showContent ? renderContent() : children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;