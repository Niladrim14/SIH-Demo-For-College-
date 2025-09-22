// src/services/api.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

class APIService {
  constructor() {
    this.baseURL = BASE_URL;
    this.authToken = null;
  }

  // Centralized error logging
  logError(message, error) {
    console.error(message, error);
  }

  // Get auth token from localStorage
  getAuthToken() {
    if (!this.authToken) {
      this.authToken = localStorage.getItem("authToken");
    }
    return this.authToken;
  }

  // Set auth token
  setAuthToken(token) {
    this.authToken = token;
    if (token) {
      localStorage.setItem("authToken", token);
    } else {
      localStorage.removeItem("authToken");
    }
  }

  // Base fetch with authentication
  async fetchWithAuth(endpoint, options = {}) {
    const token = this.getAuthToken();

    const config = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const url = endpoint.startsWith("http")
      ? endpoint
      : `${this.baseURL}${endpoint}`;

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error for ${url}:`, error);
      throw error;
    }
  }

  // Basic fetch without authentication for public endpoints
  async basicFetch(endpoint, options = {}) {
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    const url = endpoint.startsWith("http")
      ? endpoint
      : `${this.baseURL}${endpoint}`;

    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  // Dashboard and Issues API - Enhanced for real-time updates
  async getDashboardStats(city, department) {
    try {
      const response = await this.fetchWithAuth(
        `/dashboard/stats?city=${encodeURIComponent(
          city
        )}&department=${encodeURIComponent(department)}&timestamp=${Date.now()}`
      );
      return response;
    } catch (error) {
      this.logError("Failed to fetch dashboard stats:", error);
      // Fallback to mock data
      return this.getMockDashboardStats(city);
    }
  }

  async getIssuesByCity(city, status = "all") {
    try {
      const response = await this.fetchWithAuth(
        `/issues/city/${encodeURIComponent(
          city
        )}?status=${status}&timestamp=${Date.now()}`
      );
      return response;
    } catch (error) {
      this.logError("Failed to fetch issues by city:", error);
      // Fallback to mock data
      return this.getMockIssuesByCity(city, status);
    }
  }

  async getReports(filters = {}) {
    try {
      const queryParams = new URLSearchParams({
        ...filters,
        timestamp: Date.now(),
      }).toString();
      const response = await this.fetchWithAuth(`/reports?${queryParams}`);
      return response;
    } catch (error) {
      this.logError("Failed to fetch reports:", error);
      // Fallback to mock data
      return this.getMockReports();
    }
  }

  async createReport(reportData) {
    try {
      const response = await this.fetchWithAuth("/reports", {
        method: "POST",
        body: JSON.stringify(reportData),
      });
      return response;
    } catch (error) {
      console.error("Failed to create report:", error);
      throw error;
    }
  }

  async updateIssueStatus(issueId, status) {
    try {
      const response = await this.fetchWithAuth(`/issues/${issueId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, updatedAt: new Date().toISOString() }),
      });
      return response;
    } catch (error) {
      console.error("Failed to update issue status:", error);
      throw error;
    }
  }

  // Real-time data synchronization
  async syncDashboardData(city, department) {
    try {
      const [stats, issues, reports] = await Promise.all([
        this.getDashboardStats(city, department),
        this.getIssuesByCity(city),
        this.getReports({ city, department }),
      ]);

      return {
        stats,
        issues,
        reports,
        lastUpdated: new Date().toISOString(),
      };
    } catch (error) {
      this.logError("Failed to sync dashboard data:", error);
      throw error;
    }
  }

  // Analytics API
  async getAnalytics(city, department, timeRange = "30d") {
    try {
      const response = await this.fetchWithAuth(
        `/analytics?city=${encodeURIComponent(
          city
        )}&department=${encodeURIComponent(department)}&range=${timeRange}`
      );
      return response;
    } catch (error) {
      this.logError("Failed to fetch analytics:", error);
      return this.getMockAnalytics(city);
    }
  }

  // Recent updates API
  async getRecentIssueUpdates(city, limit = 10) {
    try {
      const response = await this.fetchWithAuth(
        `/issues/recent?city=${encodeURIComponent(
          city
        )}&limit=${limit}&timestamp=${Date.now()}`
      );
      return response;
    } catch (error) {
      this.logError("Failed to fetch recent updates:", error);
      return [];
    }
  }

  // City Data API
  async getCityData(state, city) {
    try {
      const response = await this.basicFetch(
        `/cities/${encodeURIComponent(state)}/${encodeURIComponent(city)}`
      );
      return response;
    } catch (error) {
      this.logError("API city data failed, using fallback:", error);
      // Return fallback coordinates
      return this.getFallbackCityData(city, state);
    }
  }

  // Fallback city data when API is unavailable
  getFallbackCityData(city, state) {
    const fallbackCities = {
      // Major Metropolitan Cities
      Delhi: { lat: 28.6139, lng: 77.209, state: "Delhi" },
      Mumbai: { lat: 19.076, lng: 72.8777, state: "Maharashtra" },
      Bangalore: { lat: 12.9716, lng: 77.5946, state: "Karnataka" },
      Bengaluru: { lat: 12.9716, lng: 77.5946, state: "Karnataka" },
      Chennai: { lat: 13.0827, lng: 80.2707, state: "Tamil Nadu" },
      Kolkata: { lat: 22.5726, lng: 88.3639, state: "West Bengal" },
      Hyderabad: { lat: 17.385, lng: 78.4867, state: "Telangana" },
      Pune: { lat: 18.5204, lng: 73.8567, state: "Maharashtra" },
      Ahmedabad: { lat: 23.0225, lng: 72.5714, state: "Gujarat" },

      // West Bengal Cities
      Malda: { lat: 25.0961, lng: 88.1435, state: "West Bengal" },
      Durgapur: { lat: 23.5204, lng: 87.3119, state: "West Bengal" },
      Siliguri: { lat: 26.7271, lng: 88.3953, state: "West Bengal" },
      Asansol: { lat: 23.6739, lng: 86.9524, state: "West Bengal" },
      Howrah: { lat: 22.5958, lng: 88.2636, state: "West Bengal" },

      // Uttar Pradesh Cities
      Lucknow: { lat: 26.8467, lng: 80.9462, state: "Uttar Pradesh" },
      Kanpur: { lat: 26.4499, lng: 80.3319, state: "Uttar Pradesh" },
      Agra: { lat: 27.1767, lng: 78.0081, state: "Uttar Pradesh" },
      Varanasi: { lat: 25.3176, lng: 82.9739, state: "Uttar Pradesh" },
      Noida: { lat: 28.5355, lng: 77.391, state: "Uttar Pradesh" },

      // Maharashtra Cities
      Nagpur: { lat: 21.1458, lng: 79.0882, state: "Maharashtra" },
      Nashik: { lat: 19.9975, lng: 73.7898, state: "Maharashtra" },
      Aurangabad: { lat: 19.8762, lng: 75.3433, state: "Maharashtra" },
      Thane: { lat: 19.2183, lng: 72.9781, state: "Maharashtra" },

      // Karnataka Cities
      Mysore: { lat: 12.2958, lng: 76.6394, state: "Karnataka" },
      Mysuru: { lat: 12.2958, lng: 76.6394, state: "Karnataka" },
      Mangalore: { lat: 12.9141, lng: 74.856, state: "Karnataka" },
      Hubli: { lat: 15.3647, lng: 75.124, state: "Karnataka" },

      // Tamil Nadu Cities
      Coimbatore: { lat: 11.0168, lng: 76.9558, state: "Tamil Nadu" },
      Madurai: { lat: 9.9252, lng: 78.1198, state: "Tamil Nadu" },
      Salem: { lat: 11.6643, lng: 78.146, state: "Tamil Nadu" },
      Tiruchirappalli: { lat: 10.7905, lng: 78.7047, state: "Tamil Nadu" },

      // Kerala Cities
      Kochi: { lat: 9.9312, lng: 76.2673, state: "Kerala" },
      Thiruvananthapuram: { lat: 8.5241, lng: 76.9366, state: "Kerala" },
      Kozhikode: { lat: 11.2588, lng: 75.7804, state: "Kerala" },
      Kollam: { lat: 8.8932, lng: 76.6141, state: "Kerala" },

      // Gujarat Cities
      Surat: { lat: 21.1702, lng: 72.8311, state: "Gujarat" },
      Vadodara: { lat: 22.3072, lng: 73.1812, state: "Gujarat" },
      Rajkot: { lat: 22.3039, lng: 70.8022, state: "Gujarat" },
      Bhavnagar: { lat: 21.7645, lng: 72.1519, state: "Gujarat" },

      // Rajasthan Cities
      Jaipur: { lat: 26.9124, lng: 75.7873, state: "Rajasthan" },
      Jodhpur: { lat: 26.2389, lng: 73.0243, state: "Rajasthan" },
      Udaipur: { lat: 24.5854, lng: 73.7125, state: "Rajasthan" },
      Kota: { lat: 25.2138, lng: 75.8648, state: "Rajasthan" },

      // Madhya Pradesh Cities
      Bhopal: { lat: 23.2599, lng: 77.4126, state: "Madhya Pradesh" },
      Indore: { lat: 22.7196, lng: 75.8577, state: "Madhya Pradesh" },
      Jabalpur: { lat: 23.1815, lng: 79.9864, state: "Madhya Pradesh" },
      Gwalior: { lat: 26.2183, lng: 78.1828, state: "Madhya Pradesh" },

      // Punjab Cities
      Amritsar: { lat: 31.634, lng: 74.8723, state: "Punjab" },
      Ludhiana: { lat: 30.901, lng: 75.8573, state: "Punjab" },
      Patiala: { lat: 30.3398, lng: 76.3869, state: "Punjab" },
      Jalandhar: { lat: 31.326, lng: 75.5762, state: "Punjab" },

      // Haryana Cities
      Faridabad: { lat: 28.4089, lng: 77.3178, state: "Haryana" },
      Gurugram: { lat: 28.4595, lng: 77.0266, state: "Haryana" },
      Gurgaon: { lat: 28.4595, lng: 77.0266, state: "Haryana" },
      Panipat: { lat: 29.3909, lng: 76.9635, state: "Haryana" },

      // Other Major Cities
      Patna: { lat: 25.5941, lng: 85.1376, state: "Bihar" },
      Bhubaneswar: { lat: 20.2961, lng: 85.8245, state: "Odisha" },
      Ranchi: { lat: 23.3441, lng: 85.3096, state: "Jharkhand" },
      Raipur: { lat: 21.2514, lng: 81.6296, state: "Chhattisgarh" },
      Guwahati: { lat: 26.1445, lng: 91.7362, state: "Assam" },
      Shimla: { lat: 31.1048, lng: 77.1734, state: "Himachal Pradesh" },
      Dehradun: { lat: 30.3165, lng: 78.0322, state: "Uttarakhand" },
      Srinagar: { lat: 34.0837, lng: 74.7973, state: "Jammu & Kashmir" },
      Chandigarh: { lat: 30.7333, lng: 76.7794, state: "Chandigarh" },
    };

    // Smart city matching with case-insensitive lookup
    const normalizedCity = city?.trim();
    const exactMatch = Object.keys(fallbackCities).find(
      (cityKey) => cityKey.toLowerCase() === normalizedCity?.toLowerCase()
    );

    if (exactMatch) {
      return fallbackCities[exactMatch];
    }

    // Try partial matching for common variations
    const partialMatch = Object.keys(fallbackCities).find(
      (cityKey) =>
        cityKey.toLowerCase().includes(normalizedCity?.toLowerCase()) ||
        normalizedCity?.toLowerCase().includes(cityKey.toLowerCase())
    );

    if (partialMatch) {
      return fallbackCities[partialMatch];
    }

    // State-level fallback coordinates (state centers)
    const stateCoords = {
      "West Bengal": { lat: 22.9868, lng: 87.855, state: "West Bengal" },
      Maharashtra: { lat: 19.7515, lng: 75.7139, state: "Maharashtra" },
      Karnataka: { lat: 15.3173, lng: 75.7139, state: "Karnataka" },
      "Tamil Nadu": { lat: 11.1271, lng: 78.6569, state: "Tamil Nadu" },
      Gujarat: { lat: 23.0225, lng: 72.5714, state: "Gujarat" },
      Rajasthan: { lat: 27.0238, lng: 74.2179, state: "Rajasthan" },
      "Uttar Pradesh": { lat: 26.8467, lng: 80.9462, state: "Uttar Pradesh" },
      "Madhya Pradesh": { lat: 23.4734, lng: 77.9476, state: "Madhya Pradesh" },
      Punjab: { lat: 31.1471, lng: 75.3412, state: "Punjab" },
      Haryana: { lat: 29.0588, lng: 76.0856, state: "Haryana" },
      Kerala: { lat: 10.8505, lng: 76.2711, state: "Kerala" },
      "Andhra Pradesh": { lat: 15.9129, lng: 79.74, state: "Andhra Pradesh" },
      Telangana: { lat: 18.1124, lng: 79.0193, state: "Telangana" },
      Odisha: { lat: 20.9517, lng: 85.0985, state: "Odisha" },
      Bihar: { lat: 25.0961, lng: 85.3131, state: "Bihar" },
      Jharkhand: { lat: 23.6102, lng: 85.2799, state: "Jharkhand" },
      Chhattisgarh: { lat: 21.2787, lng: 81.8661, state: "Chhattisgarh" },
      Assam: { lat: 26.2006, lng: 92.9376, state: "Assam" },
      "Himachal Pradesh": {
        lat: 31.1048,
        lng: 77.1734,
        state: "Himachal Pradesh",
      },
      Uttarakhand: { lat: 30.0668, lng: 79.0193, state: "Uttarakhand" },
      Delhi: { lat: 28.7041, lng: 77.1025, state: "Delhi" },
      Goa: { lat: 15.2993, lng: 74.124, state: "Goa" },
      "Jammu and Kashmir": {
        lat: 34.0837,
        lng: 74.7973,
        state: "Jammu and Kashmir",
      },
      Chandigarh: { lat: 30.7333, lng: 76.7794, state: "Chandigarh" },
      Puducherry: { lat: 11.9416, lng: 79.8083, state: "Puducherry" },
    };

    // Try to find state-level coordinates if city not found
    if (state) {
      const stateMatch = stateCoords[state];
      if (stateMatch) {
        return stateMatch;
      }

      // Try partial state matching
      const partialStateMatch = Object.keys(stateCoords).find(
        (stateName) =>
          stateName.toLowerCase().includes(state.toLowerCase()) ||
          state.toLowerCase().includes(stateName.toLowerCase())
      );

      if (partialStateMatch) {
        return stateCoords[partialStateMatch];
      }
    }

    return {
      lat: 23.5937,
      lng: 78.9629,
      state: state || "Unknown",
    };
  }

  // Mock Data Methods
  getMockDashboardStats(city) {
    return {
      city: city,
      totalIssues: Math.floor(Math.random() * 100) + 50,
      pendingIssues: Math.floor(Math.random() * 30) + 10,
      resolvedIssues: Math.floor(Math.random() * 40) + 20,
      urgentIssues: Math.floor(Math.random() * 10) + 2,
      departments: [
        {
          name: "Roads & Infrastructure",
          issueCount: Math.floor(Math.random() * 20) + 5,
        },
        {
          name: "Water & Sanitation",
          issueCount: Math.floor(Math.random() * 15) + 3,
        },
        {
          name: "Public Safety",
          issueCount: Math.floor(Math.random() * 12) + 2,
        },
        { name: "Utilities", issueCount: Math.floor(Math.random() * 18) + 4 },
      ],
      monthlyStats: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i, 1).toLocaleString("default", {
          month: "short",
        }),
        issues: Math.floor(Math.random() * 50) + 20,
        resolved: Math.floor(Math.random() * 30) + 10,
      })),
    };
  }

  getMockIssuesByCity(city, status) {
    const issues = [];
    const issueTypes = [
      "Road Damage",
      "Water Leak",
      "Street Light",
      "Garbage Collection",
      "Traffic Signal",
    ];
    const priorities = ["High", "Medium", "Low"];
    const statuses = ["Reported", "In Progress", "Resolved", "Closed"];

    for (let i = 0; i < 25; i++) {
      issues.push({
        id: `issue_${city.toLowerCase()}_${i + 1}`,
        title: `${
          issueTypes[Math.floor(Math.random() * issueTypes.length)]
        } Issue #${i + 1}`,
        description: `Mock issue description for ${city}`,
        category: issueTypes[Math.floor(Math.random() * issueTypes.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        status:
          status === "all"
            ? statuses[Math.floor(Math.random() * statuses.length)]
            : status,
        location: {
          address: `Location ${i + 1}, ${city}`,
          coordinates: {
            lat: 22.5726 + (Math.random() - 0.5) * 0.1,
            lng: 88.3639 + (Math.random() - 0.5) * 0.1,
          },
        },
        reportedBy: `citizen_${i + 1}`,
        reportedAt: new Date(
          Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
        department: "Municipal Corporation",
        assignedTo:
          Math.random() > 0.5
            ? `officer_${Math.floor(Math.random() * 5) + 1}`
            : null,
        estimatedResolution: new Date(
          Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000
        ).toISOString(),
        images: [],
        comments: [],
      });
    }

    return {
      city,
      issues,
      total: issues.length,
      summary: {
        reported: issues.filter((i) => i.status === "Reported").length,
        inProgress: issues.filter((i) => i.status === "In Progress").length,
        resolved: issues.filter((i) => i.status === "Resolved").length,
        closed: issues.filter((i) => i.status === "Closed").length,
      },
    };
  }

  getMockReports() {
    return {
      reports: Array.from({ length: 10 }, (_, i) => ({
        id: `report_${i + 1}`,
        title: `Monthly Report ${i + 1}`,
        type: "Monthly Summary",
        generatedAt: new Date(
          Date.now() - i * 24 * 60 * 60 * 1000
        ).toISOString(),
        status: "Generated",
        downloadUrl: "#",
      })),
      total: 10,
    };
  }

  getMockAnalytics(city) {
    return {
      city,
      trends: {
        issueGrowth: Math.random() > 0.5 ? "increasing" : "decreasing",
        resolutionRate: (Math.random() * 30 + 70).toFixed(1) + "%",
        averageResolutionTime: (Math.random() * 5 + 2).toFixed(1) + " days",
      },
      topCategories: [
        { name: "Road Issues", count: Math.floor(Math.random() * 50) + 20 },
        { name: "Water Problems", count: Math.floor(Math.random() * 40) + 15 },
        { name: "Street Lighting", count: Math.floor(Math.random() * 30) + 10 },
      ],
    };
  }
}

// Create singleton instance
const apiService = new APIService();

// Export both the class and instance for flexibility
export { APIService };
export default apiService;
