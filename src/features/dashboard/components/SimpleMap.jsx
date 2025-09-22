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
  console.log('getIndianCityCoordinates called with:', cityName);
  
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
  
  if (!cityName) {
    console.log('getIndianCityCoordinates: No city name provided, returning India center');
    return [23.5937, 78.9629]; // India center
  }
  
  // Smart city matching with variations
  const normalizedCityName = cityName.trim().toLowerCase();
  console.log('getIndianCityCoordinates: Normalized city name:', normalizedCityName);
  
  const exactMatch = Object.keys(cityCoords).find(city => 
    city.toLowerCase() === normalizedCityName
  );
  
  if (exactMatch) {
    console.log('getIndianCityCoordinates: Found exact match:', exactMatch, '→', cityCoords[exactMatch]);
    return cityCoords[exactMatch];
  }
  
  // Try partial matching for common variations
  const partialMatch = Object.keys(cityCoords).find(city => 
    city.toLowerCase().includes(normalizedCityName) || 
    normalizedCityName.includes(city.toLowerCase())
  );
  
  if (partialMatch) {
    console.log('getIndianCityCoordinates: Found partial match:', partialMatch, '→', cityCoords[partialMatch]);
    return cityCoords[partialMatch];
  }
  
  // State-level fallback coordinates (state centers)
  const stateCoords = {
    'West Bengal': [22.9868, 87.8550],
    'Maharashtra': [19.7515, 75.7139],
    'Karnataka': [15.3173, 75.7139],
    'Tamil Nadu': [11.1271, 78.6569],
    'Gujarat': [23.0225, 72.5714],
    'Rajasthan': [27.0238, 74.2179],
    'Uttar Pradesh': [26.8467, 80.9462],
    'Madhya Pradesh': [23.4734, 77.9476],
    'Punjab': [31.1471, 75.3412],
    'Haryana': [29.0588, 76.0856],
    'Kerala': [10.8505, 76.2711],
    'Andhra Pradesh': [15.9129, 79.7400],
    'Telangana': [18.1124, 79.0193],
    'Odisha': [20.9517, 85.0985],
    'Bihar': [25.0961, 85.3131],
    'Jharkhand': [23.6102, 85.2799],
    'Chhattisgarh': [21.2787, 81.8661],
    'Assam': [26.2006, 92.9376],
    'Himachal Pradesh': [31.1048, 77.1734],
    'Uttarakhand': [30.0668, 79.0193],
    'Delhi': [28.7041, 77.1025],
    'Goa': [15.2993, 74.1240],
    'Jammu and Kashmir': [34.0837, 74.7973],
    'Chandigarh': [30.7333, 76.7794],
    'Puducherry': [11.9416, 79.8083]
  };
  
  // Try to find state-level coordinates if city not found
  for (const [stateName, coords] of Object.entries(stateCoords)) {
    if (normalizedCityName.includes(stateName.toLowerCase()) ||
        stateName.toLowerCase().includes(normalizedCityName)) {
      return coords;
    }
  }
  
  // Default to India center if neither city nor state found
  return [23.5937, 78.9629];
};

// Get appropriate zoom level and bounds for different city sizes
const getCityViewSettings = (cityName) => {
  console.log('getCityViewSettings called for:', cityName);
  
  // City size categories with appropriate zoom levels
  const citySettings = {
    // Mega Cities (Population > 10M) - Show wider area
    'Delhi': { zoom: 10, bounds: [[28.4, 76.8], [28.9, 77.5]] },
    'Mumbai': { zoom: 10, bounds: [[18.8, 72.6], [19.3, 73.0]] },
    'Kolkata': { zoom: 10, bounds: [[22.4, 88.2], [22.7, 88.5]] },
    
    // Major Cities (Population 5-10M) - Medium zoom
    'Bangalore': { zoom: 11, bounds: [[12.8, 77.4], [13.1, 77.8]] },
    'Bengaluru': { zoom: 11, bounds: [[12.8, 77.4], [13.1, 77.8]] },
    'Chennai': { zoom: 11, bounds: [[12.8, 80.1], [13.2, 80.4]] },
    'Hyderabad': { zoom: 11, bounds: [[17.2, 78.2], [17.6, 78.7]] },
    'Pune': { zoom: 11, bounds: [[18.4, 73.6], [18.7, 74.0]] },
    'Ahmedabad': { zoom: 11, bounds: [[22.9, 72.4], [23.2, 72.8]] },
    
    // Large Cities (Population 1-5M) - Higher zoom
    'Surat': { zoom: 12, bounds: [[21.1, 72.7], [21.3, 73.0]] },
    'Jaipur': { zoom: 12, bounds: [[26.8, 75.6], [27.0, 75.9]] },
    'Lucknow': { zoom: 12, bounds: [[26.7, 80.8], [27.0, 81.1]] },
    'Kanpur': { zoom: 12, bounds: [[26.3, 80.2], [26.6, 80.5]] },
    'Nagpur': { zoom: 12, bounds: [[21.0, 78.9], [21.3, 79.2]] },
    'Indore': { zoom: 12, bounds: [[22.6, 75.7], [22.8, 75.9]] },
    'Thane': { zoom: 12, bounds: [[19.1, 72.9], [19.3, 73.1]] },
    'Bhopal': { zoom: 12, bounds: [[23.2, 77.3], [23.4, 77.5]] },
    'Visakhapatnam': { zoom: 12, bounds: [[17.6, 83.1], [17.8, 83.4]] },
    'Pimpri Chinchwad': { zoom: 12, bounds: [[18.6, 73.7], [18.8, 73.9]] },
    'Patna': { zoom: 12, bounds: [[25.5, 85.0], [25.7, 85.3]] },
    'Vadodara': { zoom: 12, bounds: [[22.2, 73.1], [22.4, 73.3]] },
    'Ludhiana': { zoom: 12, bounds: [[30.8, 75.8], [31.0, 76.0]] },
    'Agra': { zoom: 12, bounds: [[27.1, 77.9], [27.3, 78.1]] },
    'Nashik': { zoom: 12, bounds: [[19.9, 73.7], [20.1, 73.9]] },
    'Faridabad': { zoom: 12, bounds: [[28.3, 77.2], [28.5, 77.4]] },
    'Meerut': { zoom: 12, bounds: [[28.9, 77.6], [29.1, 77.8]] },
    'Rajkot': { zoom: 12, bounds: [[22.2, 70.7], [22.4, 70.9]] },
    'Kalyan Dombivali': { zoom: 12, bounds: [[19.2, 73.1], [19.4, 73.3]] },
    'Vasai Virar': { zoom: 12, bounds: [[19.3, 72.7], [19.5, 72.9]] },
    'Varanasi': { zoom: 12, bounds: [[25.2, 82.9], [25.4, 83.1]] },
    'Srinagar': { zoom: 12, bounds: [[34.0, 74.7], [34.2, 74.9]] },
    'Aurangabad': { zoom: 12, bounds: [[19.8, 75.2], [20.0, 75.4]] },
    'Dhanbad': { zoom: 12, bounds: [[23.7, 86.4], [23.9, 86.6]] },
    'Amritsar': { zoom: 12, bounds: [[31.5, 74.8], [31.7, 75.0]] },
    'Navi Mumbai': { zoom: 12, bounds: [[19.0, 73.0], [19.2, 73.2]] },
    'Allahabad': { zoom: 12, bounds: [[25.4, 81.8], [25.6, 82.0]] },
    'Prayagraj': { zoom: 12, bounds: [[25.4, 81.8], [25.6, 82.0]] },
    'Ranchi': { zoom: 12, bounds: [[23.3, 85.2], [23.5, 85.4]] },
    'Howrah': { zoom: 12, bounds: [[22.5, 88.2], [22.7, 88.4]] },
    'Coimbatore': { zoom: 12, bounds: [[10.9, 76.9], [11.1, 77.1]] },
    'Jabalpur': { zoom: 12, bounds: [[23.1, 79.9], [23.3, 80.1]] },
    'Gwalior': { zoom: 12, bounds: [[26.1, 78.1], [26.3, 78.3]] },
    'Vijayawada': { zoom: 12, bounds: [[16.4, 80.5], [16.6, 80.7]] },
    'Jodhpur': { zoom: 12, bounds: [[26.2, 73.0], [26.4, 73.2]] },
    'Madurai': { zoom: 12, bounds: [[9.8, 78.0], [10.0, 78.2]] },
    'Raipur': { zoom: 12, bounds: [[21.2, 81.6], [21.4, 81.8]] },
    'Kota': { zoom: 12, bounds: [[25.1, 75.8], [25.3, 76.0]] },
    
    // Medium Cities (Population 500K-1M) - Higher zoom
    'Chandigarh': { zoom: 13, bounds: [[30.7, 76.7], [30.8, 76.8]] },
    'Guwahati': { zoom: 13, bounds: [[26.1, 91.7], [26.2, 91.8]] },
    'Solapur': { zoom: 13, bounds: [[17.6, 75.8], [17.7, 75.9]] },
    'Hubli Dharwad': { zoom: 13, bounds: [[15.3, 75.1], [15.4, 75.2]] },
    'Tiruchirappalli': { zoom: 13, bounds: [[10.7, 78.6], [10.8, 78.7]] },
    'Bareilly': { zoom: 13, bounds: [[28.3, 79.4], [28.4, 79.5]] },
    'Mysore': { zoom: 13, bounds: [[12.2, 76.6], [12.3, 76.7]] },
    'Tiruppur': { zoom: 13, bounds: [[11.1, 77.3], [11.2, 77.4]] },
    'Gurgaon': { zoom: 13, bounds: [[28.4, 77.0], [28.5, 77.1]] },
    'Gurugram': { zoom: 13, bounds: [[28.4, 77.0], [28.5, 77.1]] },
    'Aligarh': { zoom: 13, bounds: [[27.8, 78.0], [27.9, 78.1]] },
    'Jalandhar': { zoom: 13, bounds: [[31.3, 75.5], [31.4, 75.6]] },
    'Bhubaneswar': { zoom: 13, bounds: [[20.2, 85.8], [20.3, 85.9]] },
    'Salem': { zoom: 13, bounds: [[11.6, 78.1], [11.7, 78.2]] },
    'Warangal': { zoom: 13, bounds: [[17.9, 79.5], [18.0, 79.6]] },
    'Mira Bhayandar': { zoom: 13, bounds: [[19.2, 72.8], [19.3, 72.9]] },
    'Thiruvananthapuram': { zoom: 13, bounds: [[8.4, 76.9], [8.5, 77.0]] },
    'Bhiwandi': { zoom: 13, bounds: [[19.2, 73.0], [19.3, 73.1]] },
    'Saharanpur': { zoom: 13, bounds: [[29.9, 77.5], [30.0, 77.6]] },
    'Guntur': { zoom: 13, bounds: [[16.2, 80.4], [16.3, 80.5]] },
    'Amravati': { zoom: 13, bounds: [[20.9, 77.7], [21.0, 77.8]] },
    'Bikaner': { zoom: 13, bounds: [[28.0, 73.3], [28.1, 73.4]] },
    'Noida': { zoom: 13, bounds: [[28.5, 77.3], [28.6, 77.4]] },
    'Jamshedpur': { zoom: 13, bounds: [[22.7, 86.1], [22.8, 86.2]] },
    'Bhilai Nagar': { zoom: 13, bounds: [[21.2, 81.4], [21.3, 81.5]] },
    'Cuttack': { zoom: 13, bounds: [[20.4, 85.8], [20.5, 85.9]] },
    'Firozabad': { zoom: 13, bounds: [[27.1, 78.3], [27.2, 78.4]] },
    'Kochi': { zoom: 13, bounds: [[9.9, 76.2], [10.0, 76.3]] },
    'Bhavnagar': { zoom: 13, bounds: [[21.7, 72.1], [21.8, 72.2]] },
    'Dehradun': { zoom: 13, bounds: [[30.3, 78.0], [30.4, 78.1]] },
    'Durgapur': { zoom: 13, bounds: [[23.4, 87.3], [23.5, 87.4]] },
    'Asansol': { zoom: 13, bounds: [[23.6, 86.9], [23.7, 87.0]] },
    'Rourkela': { zoom: 13, bounds: [[22.2, 84.8], [22.3, 84.9]] },
    'Nanded': { zoom: 13, bounds: [[19.1, 77.2], [19.2, 77.3]] },
    'Kolhapur': { zoom: 13, bounds: [[16.6, 74.2], [16.7, 74.3]] },
    'Ajmer': { zoom: 13, bounds: [[26.4, 74.6], [26.5, 74.7]] },
    'Akola': { zoom: 13, bounds: [[20.7, 77.0], [20.8, 77.1]] },
    'Gulbarga': { zoom: 13, bounds: [[17.3, 76.8], [17.4, 76.9]] },
    'Jamnagar': { zoom: 13, bounds: [[22.4, 70.0], [22.5, 70.1]] },
    'Ujjain': { zoom: 13, bounds: [[23.1, 75.7], [23.2, 75.8]] },
    'Loni': { zoom: 13, bounds: [[28.7, 77.2], [28.8, 77.3]] },
    'Siliguri': { zoom: 13, bounds: [[26.7, 88.4], [26.8, 88.5]] },
    'Jhansi': { zoom: 13, bounds: [[25.4, 78.5], [25.5, 78.6]] },
    'Ulhasnagar': { zoom: 13, bounds: [[19.2, 73.1], [19.3, 73.2]] },
    'Jammu': { zoom: 13, bounds: [[32.7, 74.8], [32.8, 74.9]] },
    'Sangli Miraj Kupwad': { zoom: 13, bounds: [[16.8, 74.5], [16.9, 74.6]] },
    'Mangalore': { zoom: 13, bounds: [[12.8, 74.8], [12.9, 74.9]] },
    'Erode': { zoom: 13, bounds: [[11.3, 77.7], [11.4, 77.8]] },
    'Belgaum': { zoom: 13, bounds: [[15.8, 74.4], [15.9, 74.5]] },
    'Ambattur': { zoom: 13, bounds: [[13.1, 80.1], [13.2, 80.2]] },
    'Tirunelveli': { zoom: 13, bounds: [[8.7, 77.6], [8.8, 77.7]] },
    'Malegaon': { zoom: 13, bounds: [[20.5, 74.5], [20.6, 74.6]] },
    'Gaya': { zoom: 13, bounds: [[24.7, 84.9], [24.8, 85.0]] },
    'Udaipur': { zoom: 13, bounds: [[24.5, 73.6], [24.6, 73.7]] },
    'Kakinada': { zoom: 13, bounds: [[16.9, 82.2], [17.0, 82.3]] },
    
    // Smaller Cities (Population < 500K) - City-level zoom
    'Malda': { zoom: 14, bounds: [[25.0, 88.1], [25.2, 88.2]] },
    'Darjeeling': { zoom: 14, bounds: [[27.0, 88.2], [27.1, 88.3]] },
    'Krishnanagar': { zoom: 14, bounds: [[23.4, 88.4], [23.5, 88.5]] },
    'Balurghat': { zoom: 14, bounds: [[25.2, 88.7], [25.3, 88.8]] },
    'Raiganj': { zoom: 14, bounds: [[25.6, 88.1], [25.7, 88.2]] },
    'Cooch Behar': { zoom: 14, bounds: [[26.3, 89.4], [26.4, 89.5]] },
    'Purulia': { zoom: 14, bounds: [[23.3, 86.3], [23.4, 86.4]] },
    'Bankura': { zoom: 14, bounds: [[23.2, 87.0], [23.3, 87.1]] },
    'Bishnupur': { zoom: 14, bounds: [[23.0, 87.3], [23.1, 87.4]] },
    'Tamluk': { zoom: 14, bounds: [[22.2, 87.9], [22.3, 88.0]] },
    'Diamond Harbour': { zoom: 14, bounds: [[22.1, 88.1], [22.2, 88.2]] },
    'Haldia': { zoom: 14, bounds: [[22.0, 88.0], [22.1, 88.1]] },
    'Contai': { zoom: 14, bounds: [[21.7, 87.7], [21.8, 87.8]] },
    'Jhargram': { zoom: 14, bounds: [[22.4, 86.9], [22.5, 87.0]] },
    'Rampurhat': { zoom: 14, bounds: [[24.1, 87.7], [24.2, 87.8]] },
  };
  
  const normalizedCityName = cityName ? cityName.toLowerCase().trim() : '';
  
  // Try exact match first
  for (const [city, settings] of Object.entries(citySettings)) {
    if (city.toLowerCase() === normalizedCityName) {
      console.log('getCityViewSettings: Found exact match for', cityName, ':', settings);
      return settings;
    }
  }
  
  // Try partial match
  for (const [city, settings] of Object.entries(citySettings)) {
    if (city.toLowerCase().includes(normalizedCityName) || normalizedCityName.includes(city.toLowerCase())) {
      console.log('getCityViewSettings: Found partial match for', cityName, ':', settings);
      return settings;
    }
  }
  
  // Default settings for unknown cities
  const defaultSettings = { zoom: 13, bounds: null };
  console.log('getCityViewSettings: Using default settings for', cityName, ':', defaultSettings);
  return defaultSettings;
};

// City coordinates mapping - real coordinates from backend
const getCityCoordinates = async (cityName, stateName) => {
  try {
    console.log('getCityCoordinates: Trying API for', cityName, stateName);
    const cityData = await api.getCityData(stateName, cityName);
    console.log('getCityCoordinates: API returned:', cityData);
    return cityData.coordinates || [23.5937, 78.9629]; // Default to India center
  } catch (error) {
    console.warn('getCityCoordinates: API failed, using fallback for', cityName);
    // Use the shared comprehensive database
    const fallbackCoords = getIndianCityCoordinates(cityName);
    console.log('getCityCoordinates: Fallback coordinates:', fallbackCoords);
    return fallbackCoords;
  }
};

// Map controller component with bounds support
const MapController = ({ center, zoom, bounds }) => {
  const map = useMap();
  
  useEffect(() => {
    // Force map invalidation after a short delay to ensure proper rendering
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 100);
    
    // Also invalidate on window resize
    const handleResize = () => {
      map.invalidateSize();
    };
    
    window.addEventListener('resize', handleResize);
    
    if (bounds && Array.isArray(bounds) && bounds.length === 2) {
      // If bounds are provided, fit the map to show the entire area
      console.log('MapController - Fitting bounds:', bounds);
      map.fitBounds(bounds, { padding: [20, 20] });
    } else if (center && center.length === 2) {
      // Otherwise, use center and zoom
      console.log('MapController - Setting view to:', center, 'zoom:', zoom);
      map.setView(center, zoom);
    }
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [center, zoom, bounds, map]);
  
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

// Enhanced Map Component with dynamic city support
const SimpleMap = ({ user, dashboardData, onIssueStatusUpdate }) => {
  console.log('SimpleMap - User data:', user); // Debug log
  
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
    console.log('SimpleMap - Getting coordinates for user location:', userLocation);
    const coords = getIndianCityCoordinates(userLocation);
    console.log('SimpleMap - Initial coordinates for', userLocation, ':', coords);
    return coords;
  };
  
  // DEBUGGING: Test useState behavior
  console.log('=== DEBUGGING USESTATE ===');
  const testCoords = [25.0961, 88.1435];
  console.log('testCoords before useState:', testCoords);
  const [testState, setTestState] = useState(testCoords);
  console.log('testState after useState:', testState);
  console.log('=== END DEBUGGING ===');
  
  // Use actual user location, not hardcoded coordinates
  console.log('SimpleMap - About to call getInitialCoordinates with:', user?.location);
  const initialCoords = getInitialCoordinates(user?.location);
  console.log('SimpleMap - initialCoords result:', initialCoords);
  
  // Force the correct coordinates - bypass useState issues
  const correctCoords = user?.location === 'Malda' ? [25.0961, 88.1435] : initialCoords;
  console.log('SimpleMap - correctCoords:', correctCoords);
  
  const [mapCenter, setMapCenter] = useState(correctCoords);
  console.log('SimpleMap - mapCenter initialized to:', mapCenter);
  
  // Force correct coordinates immediately if they're wrong
  useEffect(() => {
    if (user?.location && mapCenter[0] === 23.5937 && mapCenter[1] === 78.9629) {
      // If coordinates are still at India center, force correct city coordinates
      const correctCoords = getIndianCityCoordinates(user.location);
      console.log('SimpleMap - Forcing correct coordinates for', user.location, ':', correctCoords);
      setMapCenter(correctCoords);
    }
  }, [mapCenter, user?.location]);
  
  // BRUTE FORCE: Override any wrong coordinates for ANY city
  const finalMapCenter = (() => {
    if (!user?.location) return mapCenter;
    
    // If coordinates are at India center, override with correct city coordinates
    if (mapCenter[0] === 23.5937 && mapCenter[1] === 78.9629) {
      const correctCoords = getIndianCityCoordinates(user.location);
      console.log('SimpleMap - Overriding India center with correct coords for', user.location, ':', correctCoords);
      return correctCoords;
    }
    
    return mapCenter;
  })();
  console.log('SimpleMap - finalMapCenter (after override check):', finalMapCenter);
  
  // Get city-specific view settings (zoom and bounds)
  const cityViewSettings = getCityViewSettings(user?.location || 'Malda');
  console.log('SimpleMap - City view settings for', user?.location, ':', cityViewSettings);
  
  const [issueMarkers, setIssueMarkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState(user?.location || 'Malda');
  const [selectedState, setSelectedState] = useState(user?.state || 'West Bengal');
  
  console.log('SimpleMap - Initial city/state:', selectedCity, selectedState); // Debug log
  console.log('SimpleMap - Current mapCenter:', mapCenter); // Debug log
  console.log('SimpleMap - User location from props:', user?.location); // Debug log
  
  // Update mapCenter when user data becomes available
  useEffect(() => {
    if (user?.location) {
      const correctCoords = getIndianCityCoordinates(user.location);
      console.log('SimpleMap - User data loaded, updating mapCenter to:', correctCoords);
      setMapCenter(correctCoords);
    }
  }, [user?.location]);

  // Load map data from backend
  const loadMapData = async (city, state) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('SimpleMap - Loading data for:', city, state); // Debug log
      
      // Get city coordinates
      const coordinates = await getCityCoordinates(city, state);
      console.log('SimpleMap - Setting map center to:', coordinates); // Debug log
      setMapCenter(coordinates);
      
      // Load issues for the city
      const issuesData = await api.getIssuesByCity(city, 'all');
      console.log('SimpleMap - Issues data received:', issuesData); // Debug log
      
      if (issuesData?.issues && Array.isArray(issuesData.issues)) {
        // Create markers for map display
        const markers = issuesData.issues.map((issue, index) => ({
          id: issue.id || `issue-${index}`,
          position: issue.location?.coordinates 
            ? [issue.location.coordinates.lat, issue.location.coordinates.lng]
            : issue.coordinates || [
                coordinates[0] + (Math.random() - 0.5) * 0.01,
                coordinates[1] + (Math.random() - 0.5) * 0.01
              ],
          title: issue.title || 'Civic Issue',
          description: issue.description || 'No description available',
          priority: issue.priority || 'Medium',
          status: issue.status || 'Open',
          department: issue.department || 'General',
          reportedDate: issue.reportedAt || issue.reportedDate || new Date().toISOString()
        }));
        
        setIssueMarkers(markers);
      } else {
        console.log('SimpleMap - No issues data or invalid format'); // Debug log
        setIssueMarkers([]);
      }
    } catch (error) {
      console.error('SimpleMap - Error loading map data:', error);
      setError(`Failed to load map data: ${error.message}`);
      setIssueMarkers([]);
    } finally {
      setLoading(false);
    }
  };

  // Load data when component mounts or city/state changes
  useEffect(() => {
    if (selectedCity && selectedState) {
      loadMapData(selectedCity, selectedState);
    }
  }, [selectedCity, selectedState]);

  // Update city/state when user data changes
  useEffect(() => {
    if (user?.location && user?.state) {
      setSelectedCity(user.location);
      setSelectedState(user.state);
    }
  }, [user]);

  const handleStatusUpdate = async (issueId, newStatus) => {
    try {
      await api.updateIssueStatus(issueId, newStatus);
      
      // Update local state
      setIssueMarkers(prev => 
        prev.map(marker => 
          marker.id === issueId 
            ? { ...marker, status: newStatus }
            : marker
        )
      );
      
      // Notify parent component
      if (onIssueStatusUpdate) {
        onIssueStatusUpdate(issueId, newStatus);
      }
    } catch (error) {
      console.error('Failed to update issue status:', error);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center',
        background: '#f8fafc',
        borderRadius: '12px',
        border: '2px solid #e2e8f0'
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🗺️</div>
        <div style={{ color: '#1976d2', fontWeight: 'bold' }}>Loading Map Data...</div>
        <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
          Fetching issues for {selectedCity}, {selectedState}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center',
        background: '#fef2f2',
        borderRadius: '12px',
        border: '2px solid #fecaca'
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚠️</div>
        <div style={{ color: '#dc2626', fontWeight: 'bold' }}>Map Error</div>
        <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
          {error}
        </div>
        <button 
          onClick={() => loadMapData(selectedCity, selectedState)}
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            background: '#dc2626',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      {/* Debug Controls */}
      <div style={{ marginBottom: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
        <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>
          Debug: Current center: [{finalMapCenter[0]}, {finalMapCenter[1]}] | City: {selectedCity} | Zoom: {cityViewSettings.zoom}
          {cityViewSettings.bounds && <span> | Bounds: [{cityViewSettings.bounds[0].join(',')}, {cityViewSettings.bounds[1].join(',')}]</span>}
        </div>
        <button 
          onClick={() => {
            const maldaCoords = [25.0961, 88.1435];
            console.log('Manual refresh - setting to Malda:', maldaCoords);
            setMapCenter(maldaCoords);
          }}
          style={{
            padding: '0.5rem 1rem',
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            marginRight: '0.5rem'
          }}
        >
          Force Malda Center
        </button>
        <button 
          onClick={() => loadMapData(selectedCity, selectedState)}
          style={{
            padding: '0.5rem 1rem',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Reload Map Data
        </button>
      </div>
      
      <div style={{ 
        width: '100%', 
        height: '70vh', 
        minHeight: '500px',
        borderRadius: '12px', 
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1
      }}>
        <MapContainer
          center={finalMapCenter}
          zoom={cityViewSettings.zoom}
          style={{ height: '100%', width: '100%', borderRadius: '12px' }}
          key={`${finalMapCenter[0]}-${finalMapCenter[1]}-${cityViewSettings.zoom}`}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapController 
            center={finalMapCenter} 
            zoom={cityViewSettings.zoom}
            bounds={cityViewSettings.bounds}
          />
          
          {issueMarkers.map((marker) => (
            <Marker 
              key={marker.id}
              position={marker.position} 
              icon={createCustomIcon('#dc2626', marker.priority)}
            >
              <Popup>
                <div style={{ minWidth: '250px', maxWidth: '300px' }}>
                  <h3 style={{ 
                    margin: '0 0 10px 0', 
                    color: '#1f2937',
                    fontSize: '1.1rem',
                    fontWeight: 'bold'
                  }}>
                    {marker.title}
                  </h3>
                  
                  <div style={{ marginBottom: '8px' }}>
                    <strong>Description:</strong>
                    <div style={{ 
                      marginTop: '4px', 
                      color: '#6b7280',
                      fontSize: '0.9rem',
                      lineHeight: '1.4'
                    }}>
                      {marker.description}
                    </div>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    gap: '12px', 
                    marginBottom: '8px',
                    fontSize: '0.85rem'
                  }}>
                    <div>
                      <strong>Priority:</strong>
                      <span style={{ 
                        marginLeft: '4px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        background: marker.priority === 'High' ? '#fef2f2' : 
                                   marker.priority === 'Medium' ? '#fffbeb' : '#f0fdf4',
                        color: marker.priority === 'High' ? '#dc2626' : 
                               marker.priority === 'Medium' ? '#f59e0b' : '#10b981'
                      }}>
                        {marker.priority}
                      </span>
                    </div>
                    
                    <div>
                      <strong>Status:</strong>
                      <span style={{ 
                        marginLeft: '4px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        background: marker.status === 'Resolved' ? '#f0fdf4' : 
                                   marker.status === 'In Progress' ? '#fffbeb' : '#fef2f2',
                        color: marker.status === 'Resolved' ? '#10b981' : 
                               marker.status === 'In Progress' ? '#f59e0b' : '#dc2626'
                      }}>
                        {marker.status}
                      </span>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '12px', fontSize: '0.85rem' }}>
                    <div><strong>Department:</strong> {marker.department}</div>
                    <div><strong>Reported:</strong> {new Date(marker.reportedDate).toLocaleDateString()}</div>
                  </div>
                  
                  {marker.status !== 'Resolved' && (
                    <div style={{ 
                      display: 'flex', 
                      gap: '8px', 
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid #e5e7eb'
                    }}>
                      <button
                        onClick={() => handleStatusUpdate(marker.id, 'In Progress')}
                        style={{
                          flex: 1,
                          padding: '6px 12px',
                          fontSize: '0.8rem',
                          background: '#f59e0b',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Start Work
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(marker.id, 'Resolved')}
                        style={{
                          flex: 1,
                          padding: '6px 12px',
                          fontSize: '0.8rem',
                          background: '#10b981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Mark Resolved
                      </button>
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
    </ErrorBoundary>
  );
};

export default SimpleMap;