/**
 * Comprehensive Government hierarchy data structure
 * All Indian States & Union Territories -> Departments -> Roles
 */

export const governmentData = {
  // Northern States
  "delhi": {
    name: "Delhi (NCT)",
    code: "DL",
    region: "North",
    departments: {
      "municipal": {
        name: "Municipal Corporation of Delhi",
        code: "MCD",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Chief Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "inspector", name: "Building Inspector", level: "middle" }
        ]
      },
      "transport": {
        name: "Transport Department",
        code: "TRANS",
        roles: [
          { id: "secretary", name: "Transport Secretary", level: "senior" },
          { id: "rto", name: "Regional Transport Officer", level: "middle" },
          { id: "inspector", name: "Traffic Inspector", level: "junior" },
          { id: "coordinator", name: "Public Transport Coordinator", level: "middle" }
        ]
      },
      "police": {
        name: "Delhi Police",
        code: "DP",
        roles: [
          { id: "commissioner", name: "Police Commissioner", level: "senior" },
          { id: "dcp", name: "Deputy Commissioner", level: "senior" },
          { id: "sho", name: "Station House Officer", level: "middle" },
          { id: "inspector", name: "Police Inspector", level: "middle" }
        ]
      },
      "health": {
        name: "Health & Family Welfare",
        code: "HEALTH",
        roles: [
          { id: "director", name: "Director Health Services", level: "senior" },
          { id: "cmo", name: "Chief Medical Officer", level: "senior" },
          { id: "doctor", name: "Government Doctor", level: "middle" },
          { id: "nurse", name: "Staff Nurse", level: "junior" }
        ]
      }
    }
  },
  "haryana": {
    name: "Haryana",
    code: "HR",
    region: "North",
    departments: {
      "municipal": {
        name: "Urban Local Bodies",
        code: "ULB",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Ward Supervisor", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      },
      "agriculture": {
        name: "Agriculture & Farmers Welfare",
        code: "AGRI",
        roles: [
          { id: "director", name: "Director Agriculture", level: "senior" },
          { id: "officer", name: "Agriculture Officer", level: "middle" },
          { id: "extension", name: "Extension Officer", level: "junior" },
          { id: "supervisor", name: "Field Supervisor", level: "junior" }
        ]
      }
    }
  },
  "punjab": {
    name: "Punjab",
    code: "PB",
    region: "North",
    departments: {
      "municipal": {
        name: "Local Government",
        code: "LG",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "City Engineer", level: "middle" },
          { id: "officer", name: "Sanitation Officer", level: "middle" },
          { id: "inspector", name: "Health Inspector", level: "junior" }
        ]
      },
      "agriculture": {
        name: "Agriculture Department",
        code: "AGRI",
        roles: [
          { id: "director", name: "Director Agriculture", level: "senior" },
          { id: "deputy", name: "Deputy Director", level: "middle" },
          { id: "officer", name: "Agriculture Officer", level: "junior" },
          { id: "assistant", name: "Agriculture Assistant", level: "junior" }
        ]
      }
    }
  },
  "himachal-pradesh": {
    name: "Himachal Pradesh",
    code: "HP",
    region: "North",
    departments: {
      "forest": {
        name: "Forest Department",
        code: "FOREST",
        roles: [
          { id: "conservator", name: "Conservator of Forests", level: "senior" },
          { id: "dfo", name: "Divisional Forest Officer", level: "middle" },
          { id: "ranger", name: "Forest Range Officer", level: "junior" },
          { id: "guard", name: "Forest Guard", level: "junior" }
        ]
      },
      "tourism": {
        name: "Tourism Department",
        code: "TOURISM",
        roles: [
          { id: "director", name: "Director Tourism", level: "senior" },
          { id: "manager", name: "Tourism Manager", level: "middle" },
          { id: "officer", name: "Tourism Officer", level: "junior" },
          { id: "guide", name: "Tourist Guide", level: "junior" }
        ]
      }
    }
  },
  "uttarakhand": {
    name: "Uttarakhand",
    code: "UK",
    region: "North",
    departments: {
      "disaster": {
        name: "Disaster Management",
        code: "DM",
        roles: [
          { id: "secretary", name: "Secretary Disaster Management", level: "senior" },
          { id: "director", name: "Director Emergency", level: "middle" },
          { id: "officer", name: "Relief Officer", level: "junior" },
          { id: "coordinator", name: "Emergency Coordinator", level: "junior" }
        ]
      },
      "forest": {
        name: "Forest Department",
        code: "FOREST",
        roles: [
          { id: "conservator", name: "Chief Conservator", level: "senior" },
          { id: "dfo", name: "Divisional Forest Officer", level: "middle" },
          { id: "ranger", name: "Forest Ranger", level: "junior" },
          { id: "guard", name: "Forest Guard", level: "junior" }
        ]
      }
    }
  },
  "jammu-kashmir": {
    name: "Jammu & Kashmir",
    code: "JK",
    region: "North",
    departments: {
      "administration": {
        name: "General Administration",
        code: "GA",
        roles: [
          { id: "secretary", name: "Administrative Secretary", level: "senior" },
          { id: "commissioner", name: "Divisional Commissioner", level: "senior" },
          { id: "magistrate", name: "District Magistrate", level: "middle" },
          { id: "tehsildar", name: "Tehsildar", level: "junior" }
        ]
      }
    }
  },

  // Western States
  "maharashtra": {
    name: "Maharashtra",
    code: "MH",
    region: "West",
    departments: {
      "municipal": {
        name: "Municipal Corporation",
        code: "BMC",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Ward Supervisor", level: "junior" },
          { id: "officer", name: "Health Officer", level: "middle" }
        ]
      },
      "revenue": {
        name: "Revenue Department",
        code: "REV",
        roles: [
          { id: "collector", name: "District Collector", level: "senior" },
          { id: "tehsildar", name: "Tehsildar", level: "middle" },
          { id: "vlo", name: "Village Level Officer", level: "junior" },
          { id: "patwari", name: "Patwari", level: "junior" }
        ]
      },
      "irrigation": {
        name: "Water Resources Department",
        code: "WRD",
        roles: [
          { id: "engineer", name: "Superintending Engineer", level: "senior" },
          { id: "executive", name: "Executive Engineer", level: "middle" },
          { id: "assistant", name: "Assistant Engineer", level: "junior" },
          { id: "operator", name: "Plant Operator", level: "junior" }
        ]
      }
    }
  },
  "gujarat": {
    name: "Gujarat",
    code: "GJ",
    region: "West",
    departments: {
      "municipal": {
        name: "Municipal Corporation",
        code: "AMC",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Chief Engineer", level: "middle" },
          { id: "supervisor", name: "Zone Supervisor", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      },
      "industries": {
        name: "Industries & Mines",
        code: "IND",
        roles: [
          { id: "secretary", name: "Industries Secretary", level: "senior" },
          { id: "commissioner", name: "Industries Commissioner", level: "senior" },
          { id: "manager", name: "District Industries Manager", level: "middle" },
          { id: "officer", name: "Industries Extension Officer", level: "junior" }
        ]
      }
    }
  },
  "rajasthan": {
    name: "Rajasthan",
    code: "RJ",
    region: "West",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UDD",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "inspector", name: "Building Inspector", level: "middle" }
        ]
      },
      "water": {
        name: "Public Health Engineering",
        code: "PHED",
        roles: [
          { id: "engineer", name: "Chief Engineer", level: "senior" },
          { id: "executive", name: "Executive Engineer", level: "middle" },
          { id: "assistant", name: "Assistant Engineer", level: "junior" },
          { id: "operator", name: "Water Works Operator", level: "junior" }
        ]
      }
    }
  },
  "goa": {
    name: "Goa",
    code: "GA",
    region: "West",
    departments: {
      "tourism": {
        name: "Tourism Department",
        code: "TOURISM",
        roles: [
          { id: "director", name: "Director Tourism", level: "senior" },
          { id: "manager", name: "Tourism Manager", level: "middle" },
          { id: "officer", name: "Tourism Officer", level: "junior" },
          { id: "inspector", name: "Tourism Inspector", level: "junior" }
        ]
      },
      "environment": {
        name: "Environment Department",
        code: "ENV",
        roles: [
          { id: "secretary", name: "Environment Secretary", level: "senior" },
          { id: "officer", name: "Environment Officer", level: "middle" },
          { id: "inspector", name: "Pollution Control Inspector", level: "junior" },
          { id: "analyst", name: "Environmental Analyst", level: "junior" }
        ]
      }
    }
  },

  // Southern States
  "karnataka": {
    name: "Karnataka",
    code: "KA",
    region: "South",
    departments: {
      "bbmp": {
        name: "BBMP (Bangalore)",
        code: "BBMP",
        roles: [
          { id: "commissioner", name: "BBMP Commissioner", level: "senior" },
          { id: "engineer", name: "Chief Engineer", level: "middle" },
          { id: "supervisor", name: "Zone Supervisor", level: "junior" },
          { id: "inspector", name: "Building Inspector", level: "middle" }
        ]
      },
      "forest": {
        name: "Forest Department",
        code: "FOREST",
        roles: [
          { id: "conservator", name: "Principal Chief Conservator", level: "senior" },
          { id: "dfo", name: "Divisional Forest Officer", level: "middle" },
          { id: "ranger", name: "Forest Range Officer", level: "junior" },
          { id: "guard", name: "Forest Guard", level: "junior" }
        ]
      },
      "it": {
        name: "IT, BT & S&T Department",
        code: "IT",
        roles: [
          { id: "secretary", name: "IT Secretary", level: "senior" },
          { id: "director", name: "IT Director", level: "middle" },
          { id: "manager", name: "Project Manager", level: "junior" },
          { id: "analyst", name: "Systems Analyst", level: "junior" }
        ]
      }
    }
  },
  "tamil-nadu": {
    name: "Tamil Nadu",
    code: "TN",
    region: "South",
    departments: {
      "municipal": {
        name: "Municipal Administration",
        code: "MA",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "City Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "middle" },
          { id: "inspector", name: "Sanitary Inspector", level: "junior" }
        ]
      },
      "industries": {
        name: "Industries Department",
        code: "IND",
        roles: [
          { id: "secretary", name: "Industries Secretary", level: "senior" },
          { id: "director", name: "Director of Industries", level: "senior" },
          { id: "manager", name: "General Manager", level: "middle" },
          { id: "officer", name: "Industries Officer", level: "junior" }
        ]
      }
    }
  },
  "andhra-pradesh": {
    name: "Andhra Pradesh",
    code: "AP",
    region: "South",
    departments: {
      "municipal": {
        name: "Municipal Administration",
        code: "MA",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      },
      "agriculture": {
        name: "Agriculture Department",
        code: "AGRI",
        roles: [
          { id: "director", name: "Director of Agriculture", level: "senior" },
          { id: "officer", name: "Agriculture Officer", level: "middle" },
          { id: "assistant", name: "Agriculture Assistant", level: "junior" },
          { id: "inspector", name: "Agriculture Inspector", level: "junior" }
        ]
      }
    }
  },
  "telangana": {
    name: "Telangana",
    code: "TS",
    region: "South",
    departments: {
      "municipal": {
        name: "Municipal Administration",
        code: "MA",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Chief Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "middle" },
          { id: "supervisor", name: "Ward Supervisor", level: "junior" }
        ]
      },
      "it": {
        name: "IT Department",
        code: "IT",
        roles: [
          { id: "secretary", name: "IT Secretary", level: "senior" },
          { id: "director", name: "IT Director", level: "middle" },
          { id: "manager", name: "IT Manager", level: "junior" },
          { id: "officer", name: "IT Officer", level: "junior" }
        ]
      }
    }
  },
  "kerala": {
    name: "Kerala",
    code: "KL",
    region: "South",
    departments: {
      "municipal": {
        name: "Local Self Government",
        code: "LSG",
        roles: [
          { id: "secretary", name: "LSG Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" }
        ]
      },
      "health": {
        name: "Health & Family Welfare",
        code: "HEALTH",
        roles: [
          { id: "director", name: "Director Health Services", level: "senior" },
          { id: "dmo", name: "District Medical Officer", level: "middle" },
          { id: "doctor", name: "Medical Officer", level: "middle" },
          { id: "nurse", name: "Staff Nurse", level: "junior" }
        ]
      }
    }
  },

  // Eastern States
  "west-bengal": {
    name: "West Bengal",
    code: "WB",
    region: "East",
    departments: {
      "municipal": {
        name: "Municipal Affairs",
        code: "MA",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Borough Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "middle" },
          { id: "inspector", name: "Building Inspector", level: "junior" }
        ]
      },
      "transport": {
        name: "Transport Department",
        code: "TRANSPORT",
        roles: [
          { id: "secretary", name: "Transport Secretary", level: "senior" },
          { id: "director", name: "Transport Director", level: "middle" },
          { id: "rto", name: "Regional Transport Officer", level: "middle" },
          { id: "inspector", name: "Motor Vehicle Inspector", level: "junior" }
        ]
      }
    }
  },
  "odisha": {
    name: "Odisha",
    code: "OR",
    region: "East",
    departments: {
      "municipal": {
        name: "Housing & Urban Development",
        code: "HUD",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      },
      "disaster": {
        name: "Revenue & Disaster Management",
        code: "RDM",
        roles: [
          { id: "secretary", name: "Revenue Secretary", level: "senior" },
          { id: "collector", name: "District Collector", level: "senior" },
          { id: "officer", name: "Relief Officer", level: "middle" },
          { id: "inspector", name: "Revenue Inspector", level: "junior" }
        ]
      }
    }
  },
  "jharkhand": {
    name: "Jharkhand",
    code: "JH",
    region: "East",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UD",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "City Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "middle" },
          { id: "supervisor", name: "Ward Supervisor", level: "junior" }
        ]
      },
      "mines": {
        name: "Mines & Geology",
        code: "MINES",
        roles: [
          { id: "director", name: "Director Mines", level: "senior" },
          { id: "geologist", name: "Chief Geologist", level: "middle" },
          { id: "inspector", name: "Mines Inspector", level: "middle" },
          { id: "officer", name: "Mining Officer", level: "junior" }
        ]
      }
    }
  },
  "bihar": {
    name: "Bihar",
    code: "BR",
    region: "East",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UD",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      },
      "education": {
        name: "Education Department",
        code: "EDU",
        roles: [
          { id: "secretary", name: "Education Secretary", level: "senior" },
          { id: "director", name: "Director Education", level: "senior" },
          { id: "inspector", name: "District Education Officer", level: "middle" },
          { id: "teacher", name: "Government Teacher", level: "junior" }
        ]
      }
    }
  },

  // Central States
  "uttar-pradesh": {
    name: "Uttar Pradesh",
    code: "UP",
    region: "Central",
    departments: {
      "municipal": {
        name: "Nagar Vikas",
        code: "NAGAR",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "City Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "middle" },
          { id: "inspector", name: "Sanitary Inspector", level: "junior" }
        ]
      },
      "rural": {
        name: "Rural Development",
        code: "RURAL",
        roles: [
          { id: "secretary", name: "Rural Development Secretary", level: "senior" },
          { id: "bdo", name: "Block Development Officer", level: "middle" },
          { id: "vdo", name: "Village Development Officer", level: "junior" },
          { id: "gram", name: "Gram Rozgar Sevak", level: "junior" }
        ]
      },
      "public-works": {
        name: "Public Works Department",
        code: "PWD",
        roles: [
          { id: "engineer", name: "Chief Engineer", level: "senior" },
          { id: "executive", name: "Executive Engineer", level: "middle" },
          { id: "assistant", name: "Assistant Engineer", level: "junior" },
          { id: "overseer", name: "Work Overseer", level: "junior" }
        ]
      }
    }
  },
  "madhya-pradesh": {
    name: "Madhya Pradesh",
    code: "MP",
    region: "Central",
    departments: {
      "municipal": {
        name: "Urban Administration",
        code: "UA",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "inspector", name: "Building Inspector", level: "middle" }
        ]
      },
      "forest": {
        name: "Forest Department",
        code: "FOREST",
        roles: [
          { id: "conservator", name: "Principal Chief Conservator", level: "senior" },
          { id: "dfo", name: "Divisional Forest Officer", level: "middle" },
          { id: "ranger", name: "Forest Ranger", level: "junior" },
          { id: "guard", name: "Forest Guard", level: "junior" }
        ]
      }
    }
  },
  "chhattisgarh": {
    name: "Chhattisgarh",
    code: "CG",
    region: "Central",
    departments: {
      "municipal": {
        name: "Urban Administration",
        code: "UA",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "City Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "middle" },
          { id: "supervisor", name: "Ward Supervisor", level: "junior" }
        ]
      },
      "tribal": {
        name: "Tribal Development",
        code: "TRIBAL",
        roles: [
          { id: "secretary", name: "Tribal Development Secretary", level: "senior" },
          { id: "commissioner", name: "Tribal Development Commissioner", level: "senior" },
          { id: "officer", name: "Tribal Development Officer", level: "middle" },
          { id: "coordinator", name: "Tribal Coordinator", level: "junior" }
        ]
      }
    }
  },

  // Northeastern States
  "assam": {
    name: "Assam",
    code: "AS",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UD",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      },
      "flood": {
        name: "Water Resources",
        code: "WR",
        roles: [
          { id: "engineer", name: "Chief Engineer", level: "senior" },
          { id: "executive", name: "Executive Engineer", level: "middle" },
          { id: "assistant", name: "Assistant Engineer", level: "junior" },
          { id: "operator", name: "Pump Operator", level: "junior" }
        ]
      }
    }
  },
  "manipur": {
    name: "Manipur",
    code: "MN",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Municipal Administration",
        code: "MA",
        roles: [
          { id: "director", name: "Director Municipal", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" }
        ]
      }
    }
  },
  "meghalaya": {
    name: "Meghalaya",
    code: "ML",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Urban Affairs",
        code: "UA",
        roles: [
          { id: "secretary", name: "Urban Affairs Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "officer", name: "Health Officer", level: "junior" }
        ]
      }
    }
  },
  "mizoram": {
    name: "Mizoram",
    code: "MZ",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Local Administration",
        code: "LA",
        roles: [
          { id: "secretary", name: "Local Administration Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "officer", name: "Municipal Officer", level: "junior" },
          { id: "clerk", name: "Municipal Clerk", level: "junior" }
        ]
      }
    }
  },
  "nagaland": {
    name: "Nagaland",
    code: "NL",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Municipal Affairs",
        code: "MA",
        roles: [
          { id: "director", name: "Director Municipal", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" }
        ]
      }
    }
  },
  "tripura": {
    name: "Tripura",
    code: "TR",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UD",
        roles: [
          { id: "secretary", name: "Urban Development Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Executive Engineer", level: "middle" },
          { id: "supervisor", name: "Ward Supervisor", level: "junior" }
        ]
      }
    }
  },
  "arunachal-pradesh": {
    name: "Arunachal Pradesh",
    code: "AR",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UD",
        roles: [
          { id: "secretary", name: "Urban Development Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "officer", name: "Municipal Officer", level: "junior" }
        ]
      }
    }
  },
  "sikkim": {
    name: "Sikkim",
    code: "SK",
    region: "Northeast",
    departments: {
      "municipal": {
        name: "Urban Development",
        code: "UD",
        roles: [
          { id: "secretary", name: "Urban Development Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" }
        ]
      },
      "environment": {
        name: "Forest & Environment",
        code: "ENV",
        roles: [
          { id: "secretary", name: "Environment Secretary", level: "senior" },
          { id: "conservator", name: "Chief Conservator", level: "middle" },
          { id: "officer", name: "Environment Officer", level: "junior" },
          { id: "guard", name: "Forest Guard", level: "junior" }
        ]
      }
    }
  },

  // Union Territories
  "andaman-nicobar": {
    name: "Andaman & Nicobar Islands",
    code: "AN",
    region: "Islands",
    departments: {
      "administration": {
        name: "Civil Administration",
        code: "CA",
        roles: [
          { id: "secretary", name: "Chief Secretary", level: "senior" },
          { id: "collector", name: "District Collector", level: "senior" },
          { id: "officer", name: "Administrative Officer", level: "middle" },
          { id: "assistant", name: "Administrative Assistant", level: "junior" }
        ]
      }
    }
  },
  "chandigarh": {
    name: "Chandigarh",
    code: "CH",
    region: "North",
    departments: {
      "municipal": {
        name: "Municipal Corporation",
        code: "MC",
        roles: [
          { id: "commissioner", name: "Municipal Commissioner", level: "senior" },
          { id: "engineer", name: "Chief Engineer", level: "middle" },
          { id: "officer", name: "Medical Officer", level: "middle" },
          { id: "supervisor", name: "Sanitation Supervisor", level: "junior" }
        ]
      }
    }
  },
  "dadra-nagar-haveli": {
    name: "Dadra & Nagar Haveli and Daman & Diu",
    code: "DH",
    region: "West",
    departments: {
      "administration": {
        name: "District Administration",
        code: "DA",
        roles: [
          { id: "collector", name: "District Collector", level: "senior" },
          { id: "magistrate", name: "Sub Divisional Magistrate", level: "middle" },
          { id: "officer", name: "Administrative Officer", level: "junior" },
          { id: "clerk", name: "Administrative Clerk", level: "junior" }
        ]
      }
    }
  },
  "lakshadweep": {
    name: "Lakshadweep",
    code: "LD",
    region: "Islands",
    departments: {
      "administration": {
        name: "Island Administration",
        code: "IA",
        roles: [
          { id: "administrator", name: "Island Administrator", level: "senior" },
          { id: "collector", name: "District Collector", level: "middle" },
          { id: "officer", name: "Island Development Officer", level: "junior" },
          { id: "coordinator", name: "Island Coordinator", level: "junior" }
        ]
      }
    }
  },
  "puducherry": {
    name: "Puducherry",
    code: "PY",
    region: "South",
    departments: {
      "municipal": {
        name: "Local Administration",
        code: "LA",
        roles: [
          { id: "secretary", name: "Local Administration Secretary", level: "senior" },
          { id: "commissioner", name: "Municipal Commissioner", level: "middle" },
          { id: "engineer", name: "Municipal Engineer", level: "middle" },
          { id: "officer", name: "Municipal Officer", level: "junior" }
        ]
      }
    }
  },
  "ladakh": {
    name: "Ladakh",
    code: "LA",
    region: "North",
    departments: {
      "administration": {
        name: "Hill Council Administration",
        code: "HCA",
        roles: [
          { id: "secretary", name: "Chief Executive Councillor", level: "senior" },
          { id: "commissioner", name: "Deputy Commissioner", level: "middle" },
          { id: "officer", name: "Block Development Officer", level: "junior" },
          { id: "coordinator", name: "Development Coordinator", level: "junior" }
        ]
      }
    }
  }
};

/**
 * Enhanced demo login credentials with broader coverage
 */
export const demoCredentials = [
  // Delhi
  { employeeId: "DL001", password: "delhi123", state: "delhi", department: "municipal", role: "commissioner", name: "Dr. Rajesh Kumar", email: "rajesh.kumar@mcd.gov.in" },
  { employeeId: "DL002", password: "transport123", state: "delhi", department: "transport", role: "secretary", name: "Ms. Priya Sharma", email: "priya.sharma@transport.delhi.gov.in" },
  { employeeId: "DL003", password: "police123", state: "delhi", department: "police", role: "commissioner", name: "Mr. Vikram Singh", email: "vikram.singh@delhipolice.gov.in" },
  
  // Maharashtra
  { employeeId: "MH001", password: "mumbai123", state: "maharashtra", department: "municipal", role: "commissioner", name: "Dr. Sunita Patil", email: "sunita.patil@bmc.gov.in" },
  { employeeId: "MH002", password: "revenue123", state: "maharashtra", department: "revenue", role: "collector", name: "Mr. Ashish Deshmukh", email: "ashish.deshmukh@maharashtra.gov.in" },
  
  // Karnataka
  { employeeId: "KA001", password: "bangalore123", state: "karnataka", department: "bbmp", role: "commissioner", name: "Dr. Rakesh Reddy", email: "rakesh.reddy@bbmp.gov.in" },
  { employeeId: "KA002", password: "forest123", state: "karnataka", department: "forest", role: "conservator", name: "Ms. Lakshmi Nair", email: "lakshmi.nair@forest.kar.gov.in" },
  { employeeId: "KA003", password: "it123", state: "karnataka", department: "it", role: "secretary", name: "Mr. Suresh Babu", email: "suresh.babu@itbt.kar.gov.in" },
  
  // Uttar Pradesh
  { employeeId: "UP001", password: "lucknow123", state: "uttar-pradesh", department: "municipal", role: "commissioner", name: "Mr. Anil Gupta", email: "anil.gupta@nagar.up.gov.in" },
  { employeeId: "UP002", password: "rural123", state: "uttar-pradesh", department: "rural", role: "secretary", name: "Dr. Meera Agarwal", email: "meera.agarwal@rural.up.gov.in" },
  
  // Gujarat
  { employeeId: "GJ001", password: "gandhinagar123", state: "gujarat", department: "municipal", role: "commissioner", name: "Mr. Kiran Patel", email: "kiran.patel@amc.gov.in" },
  { employeeId: "GJ002", password: "industries123", state: "gujarat", department: "industries", role: "secretary", name: "Ms. Nisha Shah", email: "nisha.shah@industries.gujarat.gov.in" },
  
  // Tamil Nadu
  { employeeId: "TN001", password: "chennai123", state: "tamil-nadu", department: "municipal", role: "commissioner", name: "Dr. Kamala Kannan", email: "kamala.kannan@tn.gov.in" },
  { employeeId: "TN002", password: "industries123", state: "tamil-nadu", department: "industries", role: "secretary", name: "Mr. Ravi Shankar", email: "ravi.shankar@industries.tn.gov.in" },
  
  // West Bengal
  { employeeId: "WB001", password: "kolkata123", state: "west-bengal", department: "municipal", role: "commissioner", name: "Ms. Anjali Banerjee", email: "anjali.banerjee@kmc.gov.in" },
  { employeeId: "WB002", password: "transport123", state: "west-bengal", department: "transport", role: "secretary", name: "Mr. Subrata Das", email: "subrata.das@transport.wb.gov.in" },
  
  // Rajasthan
  { employeeId: "RJ001", password: "jaipur123", state: "rajasthan", department: "municipal", role: "commissioner", name: "Dr. Manoj Sharma", email: "manoj.sharma@jmc.gov.in" },
  { employeeId: "RJ002", password: "water123", state: "rajasthan", department: "water", role: "engineer", name: "Mr. Dinesh Kumar", email: "dinesh.kumar@phed.rajasthan.gov.in" },
  
  // Haryana
  { employeeId: "HR001", password: "chandigarh123", state: "haryana", department: "municipal", role: "commissioner", name: "Ms. Pooja Aggarwal", email: "pooja.aggarwal@haryana.gov.in" },
  
  // Punjab
  { employeeId: "PB001", password: "ludhiana123", state: "punjab", department: "municipal", role: "commissioner", name: "Mr. Gurdeep Singh", email: "gurdeep.singh@punjab.gov.in" },
  
  // Kerala
  { employeeId: "KL001", password: "kochi123", state: "kerala", department: "municipal", role: "secretary", name: "Dr. Priya Nair", email: "priya.nair@lsg.kerala.gov.in" },
  
  // Assam
  { employeeId: "AS001", password: "guwahati123", state: "assam", department: "municipal", role: "commissioner", name: "Mr. Rupam Gogoi", email: "rupam.gogoi@assam.gov.in" }
];

/**
 * Helper functions
 */
export const getStatesList = () => {
  return Object.keys(governmentData).map(key => ({
    id: key,
    name: governmentData[key].name,
    code: governmentData[key].code,
    region: governmentData[key].region
  })).sort((a, b) => {
    // Sort by region first, then by name
    if (a.region !== b.region) {
      const regionOrder = ['North', 'West', 'South', 'East', 'Central', 'Northeast', 'Islands'];
      return regionOrder.indexOf(a.region) - regionOrder.indexOf(b.region);
    }
    return a.name.localeCompare(b.name);
  });
};

export const getStatesByRegion = () => {
  const states = getStatesList();
  const regions = {};
  
  states.forEach(state => {
    if (!regions[state.region]) {
      regions[state.region] = [];
    }
    regions[state.region].push(state);
  });
  
  return regions;
};

export const getDepartmentsByState = (stateId) => {
  const state = governmentData[stateId];
  if (!state) return [];
  
  return Object.keys(state.departments).map(key => ({
    id: key,
    name: state.departments[key].name,
    code: state.departments[key].code
  }));
};

export const getRolesByDepartment = (stateId, departmentId) => {
  const department = governmentData[stateId]?.departments[departmentId];
  if (!department) return [];
  
  return department.roles;
};

export const validateCredentials = (employeeId, password) => {
  return demoCredentials.find(cred => 
    cred.employeeId === employeeId && cred.password === password
  );
};

export const getUserHierarchy = (stateId, departmentId, roleId) => {
  const state = governmentData[stateId];
  const department = state?.departments[departmentId];
  const role = department?.roles.find(r => r.id === roleId);
  
  return {
    state: state?.name,
    stateCode: state?.code,
    region: state?.region,
    department: department?.name,
    departmentCode: department?.code,
    role: role?.name,
    level: role?.level
  };
};