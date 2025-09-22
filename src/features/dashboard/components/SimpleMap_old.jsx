import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../../services/api';

// Fix for default markers in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different issue types
const createCustomIcon = (color, priority) => {
  const iconColor = priority === 'High' ? '#dc2626' : 
                   priority === 'Medium' ? '#f59e0b' : '#10b981';
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="
      background-color: ${iconColor};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: white;
      font-weight: bold;
    ">!</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

// Shared comprehensive Indian cities coordinates database
const getIndianCityCoordinates = (cityName) => {
  const cityCoords = {
    // Major Metropolitan Cities
    'Delhi': [28.6139, 77.2090],
    'Mumbai': [19.0760, 72.8777],
    'Bangalore': [12.9716, 77.5946],
    'Bengaluru': [12.9716, 77.5946],
    'Chennai': [13.0827, 80.2707],
    'Kolkata': [22.5726, 88.3639],
    'Hyderabad': [17.3850, 78.4867],
    'Pune': [18.5204, 73.8567],
    'Ahmedabad': [23.0225, 72.5714],
    
    // West Bengal Cities
    'Malda': [25.0961, 88.1435],
    'Durgapur': [23.5204, 87.3119],
    'Siliguri': [26.7271, 88.3953],
    'Asansol': [23.6739, 86.9524],
    'Howrah': [22.5958, 88.2636],
    
    // Uttar Pradesh Cities
    'Lucknow': [26.8467, 80.9462],
    'Kanpur': [26.4499, 80.3319],
    'Agra': [27.1767, 78.0081],
    'Varanasi': [25.3176, 82.9739],
    'Noida': [28.5355, 77.3910],
    'Ghaziabad': [28.6692, 77.4538],
    
    // Maharashtra Cities
    'Nagpur': [21.1458, 79.0882],
    'Nashik': [19.9975, 73.7898],
    'Aurangabad': [19.8762, 75.3433],
    'Thane': [19.2183, 72.9781],
    'Navi Mumbai': [19.0330, 73.0297],
    
    // Karnataka Cities
    'Mysore': [12.2958, 76.6394],
    'Mysuru': [12.2958, 76.6394],
    'Hubli': [15.3647, 75.1240],
    'Mangalore': [12.9141, 74.8560],
    
    // Tamil Nadu Cities
    'Coimbatore': [11.0168, 76.9558],
    'Madurai': [9.9252, 78.1198],
    'Salem': [11.6643, 78.1460],
    'Tiruchirappalli': [10.7905, 78.7047],
    
    // Kerala Cities
    'Kochi': [9.9312, 76.2673],
    'Thiruvananthapuram': [8.5241, 76.9366],
    'Kozhikode': [11.2588, 75.7804],
    'Kollam': [8.8932, 76.6141],
    
    // Gujarat Cities
    'Surat': [21.1702, 72.8311],
    'Vadodara': [22.3072, 73.1812],
    'Rajkot': [22.3039, 70.8022],
    'Bhavnagar': [21.7645, 72.1519],
    
    // Rajasthan Cities
    'Jaipur': [26.9124, 75.7873],
    'Jodhpur': [26.2389, 73.0243],
    'Udaipur': [24.5854, 73.7125],
    'Kota': [25.2138, 75.8648],
    
    // Madhya Pradesh Cities
    'Bhopal': [23.2599, 77.4126],
    'Indore': [22.7196, 75.8577],
    'Jabalpur': [23.1815, 79.9864],
    'Gwalior': [26.2183, 78.1828],
    
    // Punjab Cities
    'Amritsar': [31.6340, 74.8723],
    'Ludhiana': [30.9010, 75.8573],
    'Jalandhar': [31.3260, 75.5762],
    
    // Haryana Cities
    'Faridabad': [28.4089, 77.3178],
    'Gurugram': [28.4595, 77.0266],
    'Gurgaon': [28.4595, 77.0266],
    
    // Other Major Cities
    'Patna': [25.5941, 85.1376],
    'Bhubaneswar': [20.2961, 85.8245],
    'Ranchi': [23.3441, 85.3096],
    'Raipur': [21.2514, 81.6296],
    'Guwahati': [26.1445, 91.7362],
    'Shimla': [31.1048, 77.1734],
    'Dehradun': [30.3165, 78.0322],
    'Srinagar': [34.0837, 74.7973],
    'Chandigarh': [30.7333, 76.7794],
    'Panaji': [15.4909, 73.8278],
    'Puducherry': [11.9416, 79.8083]
  };
  
  if (!cityName) return [23.5937, 78.9629]; // India center
  
  // Smart city matching with variations
  const normalizedCityName = cityName.trim().toLowerCase();
  const exactMatch = Object.keys(cityCoords).find(city => 
    city.toLowerCase() === normalizedCityName
  );
  
  if (exactMatch) {
    return cityCoords[exactMatch];
  }
  
  // Try partial matching for common variations
  const partialMatch = Object.keys(cityCoords).find(city => 
    city.toLowerCase().includes(normalizedCityName) || 
    normalizedCityName.includes(city.toLowerCase())
  );
  
  if (partialMatch) {
    return cityCoords[partialMatch];
  }
  
  // Default to India center if city not found
  return [23.5937, 78.9629];
};

// City coordinates mapping - real coordinates from backend
const getCityCoordinates = async (cityName, stateName) => {
  try {
    const cityData = await api.getCityData(stateName, cityName);
    return cityData.coordinates || [23.5937, 78.9629]; // Default to India center
  } catch (error) {
    console.warn('Failed to get city coordinates:', error);
    // Use the shared comprehensive database
    return getIndianCityCoordinates(cityName);
  }
};

// Map controller component
const MapController = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  
  return null;
};

const ErrorBoundary = ({ children, fallback }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const resetError = () => setHasError(false);
    window.addEventListener('error', resetError);
    return () => window.removeEventListener('error', resetError);
  }, []);

  if (hasError) {
    return fallback || (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        background: '#fef2f2',
        borderRadius: '12px',
        border: '2px solid #fecaca'
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🗺️</div>
        <div style={{ color: '#dc2626', fontWeight: 'bold' }}>Map Error</div>
        <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
          Unable to load map. Please refresh the page.
        </div>
      </div>
    );
  }

  return children;
};

// Map controller component
const MapController = ({ center, zoom }) => {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  
  return null;
};

const SimpleMap = ({ user, dashboardData, onIssueStatusUpdate }) => {
  console.log('SimpleMap - User data:', user); // Debug log
  
  // Wait for user data to load before initializing
  if (!user) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center',
        background: '#f8fafc',
        borderRadius: '12px',
        border: '2px solid #e2e8f0'
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
        <div style={{ color: '#1976d2', fontWeight: 'bold' }}>Loading User Profile...</div>
        <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
          Please wait while we load your location data
        </div>
      </div>
    );
  }
  // Get initial coordinates based on user location using shared function
  const getInitialCoordinates = (userLocation) => {
    return getIndianCityCoordinates(userLocation);
  };
  
  const [mapCenter, setMapCenter] = useState(getInitialCoordinates(user?.location));
  const [issueMarkers, setIssueMarkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState(user?.location || 'Malda');
  const [selectedState, setSelectedState] = useState(user?.state || 'West Bengal');
  
  console.log('SimpleMap - Initial city/state:', selectedCity, selectedState); // Debug log

  // Load map data from backend
  const loadMapData = async (city, state) => {
    setLoading(true);
    setError(null);
    
    try {
      // Get city coordinates from backend
      const coordinates = await getCityCoordinates(city, state);
      setMapCenter(coordinates);

      // Get issue markers from backend with real-time data
      let markers = [];
      
      if (dashboardData?.issues) {
        // Use real-time dashboard data if available
        markers = dashboardData.issues;
      } else {
        // Fetch from backend API
        const issueData = await api.getIssuesByCity(city, 'all');
        markers = issueData.issues || issueData || [];
      }

      // Ensure markers have coordinates
      const validMarkers = Array.isArray(markers) ? markers.map(marker => ({
        ...marker,
        coordinates: marker.location?.coordinates 
          ? [marker.location.coordinates.lat, marker.location.coordinates.lng]
          : marker.coordinates || [
            coordinates[0] + (Math.random() - 0.5) * 0.02,
            coordinates[1] + (Math.random() - 0.5) * 0.02
          ]
      })) : [];

      setIssueMarkers(validMarkers);
      
    } catch (error) {
      console.error('Failed to load map data:', error);
      setError('Failed to load map data. Using fallback data.');
      
      // Use fallback with real coordinates
      const coordinates = await getCityCoordinates(city, state);
      setMapCenter(coordinates);
      
      // Generate fallback markers
      const fallbackMarkers = await api.getIssuesByCity(city, 'all');
      setIssueMarkers(Array.isArray(fallbackMarkers.issues) ? fallbackMarkers.issues : []);
      
    } finally {
      setLoading(false);
    }
  };

  // Update selected city/state when user data changes
  useEffect(() => {
    if (user?.location && user?.state) {
      console.log('SimpleMap - Updating city/state from user:', user.location, user.state);
      setSelectedCity(user.location);
      setSelectedState(user.state);
    }
  }, [user?.location, user?.state]);

  // Load data on component mount and when city changes
  useEffect(() => {
    loadMapData(selectedCity, selectedState);
  }, [selectedCity, selectedState, dashboardData]);

  // Handle issue status update
  const handleIssueUpdate = async (issueId, newStatus) => {
    try {
      if (onIssueStatusUpdate) {
        await onIssueStatusUpdate(issueId, newStatus);
      } else {
        await api.updateIssueStatus(issueId, newStatus);
      }
      
      // Refresh map data
      await loadMapData(selectedCity, selectedState);
      
    } catch (error) {
      console.error('Failed to update issue:', error);
      alert('Failed to update issue status. Please try again.');
    }
  };

  if (loading) {
    return (
      <div style={{ 
        height: '500px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f9fafb',
        borderRadius: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🗺️</div>
          <div style={{ color: '#1976d2', fontWeight: 'bold' }}>Loading Real-time Map Data...</div>
          <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
            Fetching issues and coordinates for {selectedCity}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Current Location Display */}
      <div style={{ 
        marginBottom: '1rem', 
        display: 'flex', 
        gap: '1rem', 
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <div style={{ 
          background: '#f3f4f6', 
          padding: '0.5rem 1rem', 
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          📍 <strong>{selectedCity}, {selectedState}</strong>
        </div>
        
        <div style={{ 
          background: '#f3f4f6', 
          padding: '0.5rem 1rem', 
          borderRadius: '8px',
          fontSize: '0.9rem'
        }}>
          🎯 Real-time Issues: <strong>{issueMarkers.length}</strong>
        </div>

        <button
          onClick={() => loadMapData(selectedCity, selectedState)}
          style={{
            background: '#1976d2',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          🔄 Refresh Data
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div style={{
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          padding: '0.75rem',
          marginBottom: '1rem',
          color: '#dc2626',
          fontSize: '0.9rem'
        }}>
          {error}
        </div>
      )}

      {/* Map Container */}
      <div style={{ 
        height: '500px', 
        borderRadius: '12px', 
        overflow: 'hidden',
        border: '2px solid #e5e7eb'
      }}>
        <MapContainer
          center={mapCenter}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <MapController center={mapCenter} zoom={12} />
          
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Issue Markers */}
          {Array.isArray(issueMarkers) && issueMarkers.map((issue, index) => (
            <Marker
              key={issue.id || index}
              position={issue.coordinates}
              icon={createCustomIcon('#1976d2', issue.priority)}
            >
              <Popup>
                <div style={{ minWidth: '250px', padding: '0.5rem' }}>
                  <h4 style={{ 
                    margin: '0 0 0.5rem 0', 
                    color: '#1f2937',
                    fontSize: '1rem'
                  }}>
                    {issue.title}
                  </h4>
                  
                  <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.75rem' }}>
                    {issue.description}
                  </div>
                  
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                    fontSize: '0.8rem'
                  }}>
                    <div>
                      <strong>Priority:</strong>
                      <span style={{ 
                        color: issue.priority === 'High' ? '#dc2626' : 
                               issue.priority === 'Medium' ? '#f59e0b' : '#10b981',
                        fontWeight: 'bold'
                      }}> {issue.priority}</span>
                    </div>
                    <div>
                      <strong>Status:</strong> {issue.status}
                    </div>
                    <div>
                      <strong>Department:</strong> {issue.department}
                    </div>
                    <div>
                      <strong>Reported:</strong> {new Date(issue.reportedAt).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {issue.status !== 'Resolved' && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {issue.status === 'Open' && (
                        <button
                          onClick={() => handleIssueUpdate(issue.id, 'In Progress')}
                          style={{
                            background: '#f59e0b',
                            color: 'white',
                            border: 'none',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          Start Work
                        </button>
                      )}
                      
                      {issue.status === 'In Progress' && (
                        <button
                          onClick={() => handleIssueUpdate(issue.id, 'Resolved')}
                          style={{
                            background: '#10b981',
                            color: 'white',
                            border: 'none',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Map Legend */}
      <div style={{ 
        marginTop: '1rem', 
        display: 'flex', 
        gap: '1rem', 
        fontSize: '0.85rem',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            width: '16px', 
            height: '16px', 
            borderRadius: '50%', 
            background: '#dc2626' 
          }}></div>
          High Priority
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            width: '16px', 
            height: '16px', 
            borderRadius: '50%', 
            background: '#f59e0b' 
          }}></div>
          Medium Priority
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            width: '16px', 
            height: '16px', 
            borderRadius: '50%', 
            background: '#10b981' 
          }}></div>
          Low Priority
        </div>
        <div style={{ color: '#666', fontStyle: 'italic' }}>
          📡 Live data from {selectedCity} • Click markers for details & actions
        </div>
      </div>
    </div>
  );
};

export default SimpleMap;