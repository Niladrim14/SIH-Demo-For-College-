/**
 * Enhanced Government hierarchy data structure
 * Comprehensive All Indian States & Union Territories -> Departments -> Roles
 */

// Common departments that exist in most states
const commonDepartments = {
  admin: {
    name: "General Administration",
    code: "GA",
    roles: [
      { id: "secretary", title: "Chief Secretary", level: "senior" },
      { id: "collector", title: "District Collector", level: "senior" },
      { id: "tehsildar", title: "Tehsildar", level: "middle" },
      { id: "clerk", title: "Administrative Clerk", level: "junior" },
    ],
  },
  revenue: {
    name: "Revenue Department",
    code: "REV",
    roles: [
      { id: "commissioner", title: "Revenue Commissioner", level: "senior" },
      { id: "sdm", title: "Sub Divisional Magistrate", level: "middle" },
      { id: "patwari", title: "Patwari", level: "junior" },
      { id: "surveyor", title: "Land Surveyor", level: "middle" },
    ],
  },
  police: {
    name: "Police Department",
    code: "POL",
    roles: [
      { id: "dgp", title: "Director General of Police", level: "senior" },
      { id: "sp", title: "Superintendent of Police", level: "senior" },
      { id: "sho", title: "Station House Officer", level: "middle" },
      { id: "constable", title: "Police Constable", level: "junior" },
    ],
  },
  health: {
    name: "Health & Family Welfare",
    code: "HEALTH",
    roles: [
      { id: "director", title: "Director Health Services", level: "senior" },
      { id: "cmo", title: "Chief Medical Officer", level: "senior" },
      { id: "doctor", title: "Medical Officer", level: "middle" },
      { id: "nurse", title: "Staff Nurse", level: "junior" },
    ],
  },
  education: {
    name: "Education Department",
    code: "EDU",
    roles: [
      { id: "director", title: "Director of Education", level: "senior" },
      { id: "deo", title: "District Education Officer", level: "senior" },
      { id: "principal", title: "School Principal", level: "middle" },
      { id: "teacher", title: "Government Teacher", level: "junior" },
    ],
  },
  agriculture: {
    name: "Agriculture Department",
    code: "AGR",
    roles: [
      { id: "director", title: "Director of Agriculture", level: "senior" },
      { id: "jda", title: "Joint Director Agriculture", level: "middle" },
      { id: "officer", title: "Agriculture Officer", level: "middle" },
      { id: "inspector", title: "Agriculture Inspector", level: "junior" },
    ],
  },
  panchayat: {
    name: "Panchayati Raj",
    code: "PRI",
    roles: [
      { id: "ceo", title: "Chief Executive Officer", level: "senior" },
      { id: "bdo", title: "Block Development Officer", level: "middle" },
      { id: "sarpanch", title: "Gram Panchayat Sarpanch", level: "middle" },
      { id: "secretary", title: "Panchayat Secretary", level: "junior" },
    ],
  },
  transport: {
    name: "Transport Department",
    code: "TRANS",
    roles: [
      { id: "secretary", title: "Transport Secretary", level: "senior" },
      { id: "rto", title: "Regional Transport Officer", level: "middle" },
      { id: "arto", title: "Assistant RTO", level: "middle" },
      { id: "inspector", title: "Motor Vehicle Inspector", level: "junior" },
    ],
  },
  forest: {
    name: "Forest Department",
    code: "FOR",
    roles: [
      { id: "conservator", title: "Conservator of Forests", level: "senior" },
      { id: "dfo", title: "Divisional Forest Officer", level: "middle" },
      { id: "range", title: "Range Forest Officer", level: "middle" },
      { id: "guard", title: "Forest Guard", level: "junior" },
    ],
  },
  social: {
    name: "Social Welfare",
    code: "SW",
    roles: [
      { id: "director", title: "Director Social Welfare", level: "senior" },
      { id: "dswo", title: "District Social Welfare Officer", level: "middle" },
      { id: "welfare", title: "Welfare Officer", level: "middle" },
      { id: "assistant", title: "Welfare Assistant", level: "junior" },
    ],
  },
};

export const governmentData = {
  states: {
    // Northern States
    delhi: {
      name: "Delhi (NCT)",
      code: "DL",
      region: "North",
      departments: {
        ...commonDepartments,
        municipal: {
          name: "Municipal Corporation of Delhi",
          code: "MCD",
          roles: [
            {
              id: "commissioner",
              title: "Municipal Commissioner",
              level: "senior",
            },
            { id: "engineer", title: "Chief Engineer", level: "middle" },
            {
              id: "supervisor",
              title: "Sanitation Supervisor",
              level: "junior",
            },
            { id: "inspector", title: "Building Inspector", level: "middle" },
          ],
        },
        metro: {
          name: "Delhi Metro Rail Corporation",
          code: "DMRC",
          roles: [
            { id: "md", title: "Managing Director", level: "senior" },
            { id: "gm", title: "General Manager", level: "senior" },
            { id: "station", title: "Station Controller", level: "middle" },
            { id: "operator", title: "Train Operator", level: "junior" },
          ],
        },
      },
    },
    haryana: {
      name: "Haryana",
      code: "HR",
      region: "North",
      departments: {
        ...commonDepartments,
        irrigation: {
          name: "Irrigation Department",
          code: "IRR",
          roles: [
            {
              id: "engineer",
              title: "Chief Engineer Irrigation",
              level: "senior",
            },
            { id: "executive", title: "Executive Engineer", level: "middle" },
            { id: "je", title: "Junior Engineer", level: "junior" },
            { id: "operator", title: "Canal Operator", level: "junior" },
          ],
        },
        power: {
          name: "Haryana State Electricity Board",
          code: "HSEB",
          roles: [
            { id: "cmd", title: "Chairman & MD", level: "senior" },
            { id: "se", title: "Superintending Engineer", level: "senior" },
            { id: "lineman", title: "Lineman", level: "junior" },
            { id: "meter", title: "Meter Reader", level: "junior" },
          ],
        },
      },
    },
    punjab: {
      name: "Punjab",
      code: "PB",
      region: "North",
      departments: {
        ...commonDepartments,
        water: {
          name: "Water Supply & Sanitation",
          code: "WSS",
          roles: [
            { id: "engineer", title: "Chief Engineer PHED", level: "senior" },
            { id: "je", title: "Junior Engineer", level: "middle" },
            { id: "operator", title: "Water Works Operator", level: "junior" },
            { id: "valve", title: "Valve Man", level: "junior" },
          ],
        },
        food: {
          name: "Food Corporation of India",
          code: "FCI",
          roles: [
            { id: "gm", title: "General Manager", level: "senior" },
            { id: "manager", title: "District Manager", level: "middle" },
            { id: "inspector", title: "Food Inspector", level: "middle" },
            { id: "watchman", title: "Godown Watchman", level: "junior" },
          ],
        },
      },
    },
    rajasthan: {
      name: "Rajasthan",
      code: "RJ",
      region: "North",
      departments: {
        ...commonDepartments,
        tourism: {
          name: "Tourism Department",
          code: "TOUR",
          roles: [
            { id: "director", title: "Director Tourism", level: "senior" },
            { id: "manager", title: "Tourism Manager", level: "middle" },
            { id: "guide", title: "Tourist Guide", level: "junior" },
            { id: "officer", title: "Information Officer", level: "middle" },
          ],
        },
        mining: {
          name: "Mines & Geology",
          code: "MINES",
          roles: [
            { id: "director", title: "Director Mines", level: "senior" },
            { id: "geologist", title: "Senior Geologist", level: "middle" },
            { id: "inspector", title: "Mining Inspector", level: "middle" },
            { id: "surveyor", title: "Mine Surveyor", level: "junior" },
          ],
        },
      },
    },
    uttarakhand: {
      name: "Uttarakhand",
      code: "UK",
      region: "North",
      departments: {
        ...commonDepartments,
        disaster: {
          name: "Disaster Management",
          code: "DM",
          roles: [
            {
              id: "secretary",
              title: "Disaster Management Secretary",
              level: "senior",
            },
            { id: "commandant", title: "SDRF Commandant", level: "senior" },
            { id: "rescue", title: "Rescue Officer", level: "middle" },
            { id: "volunteer", title: "Emergency Volunteer", level: "junior" },
          ],
        },
      },
    },
    himachal: {
      name: "Himachal Pradesh",
      code: "HP",
      region: "North",
      departments: {
        ...commonDepartments,
        horticulture: {
          name: "Horticulture Department",
          code: "HORT",
          roles: [
            { id: "director", title: "Director Horticulture", level: "senior" },
            { id: "officer", title: "Horticulture Officer", level: "middle" },
            {
              id: "inspector",
              title: "Horticulture Inspector",
              level: "junior",
            },
            { id: "gardner", title: "Government Gardner", level: "junior" },
          ],
        },
      },
    },
    jk: {
      name: "Jammu & Kashmir",
      code: "JK",
      region: "North",
      departments: {
        ...commonDepartments,
        border: {
          name: "Border Management",
          code: "BM",
          roles: [
            { id: "adgp", title: "ADGP Border", level: "senior" },
            { id: "commandant", title: "BSF Commandant", level: "senior" },
            {
              id: "officer",
              title: "Border Security Officer",
              level: "middle",
            },
            { id: "jawan", title: "Border Security Jawan", level: "junior" },
          ],
        },
      },
    },
    ladakh: {
      name: "Ladakh",
      code: "LA",
      region: "North",
      departments: {
        ...commonDepartments,
        hill: {
          name: "Hill Council",
          code: "HC",
          roles: [
            { id: "cec", title: "Chief Executive Councillor", level: "senior" },
            {
              id: "councillor",
              title: "Executive Councillor",
              level: "middle",
            },
            {
              id: "coordinator",
              title: "Development Coordinator",
              level: "middle",
            },
            {
              id: "assistant",
              title: "Administrative Assistant",
              level: "junior",
            },
          ],
        },
      },
    },

    // Southern States
    karnataka: {
      name: "Karnataka",
      code: "KA",
      region: "South",
      departments: {
        ...commonDepartments,
        it: {
          name: "Information Technology",
          code: "IT",
          roles: [
            { id: "secretary", title: "IT Secretary", level: "senior" },
            { id: "director", title: "IT Director", level: "senior" },
            { id: "manager", title: "Project Manager", level: "middle" },
            { id: "developer", title: "Software Developer", level: "junior" },
          ],
        },
        biotechnology: {
          name: "Biotechnology",
          code: "BT",
          roles: [
            {
              id: "director",
              title: "Director Biotechnology",
              level: "senior",
            },
            { id: "scientist", title: "Senior Scientist", level: "middle" },
            { id: "research", title: "Research Officer", level: "middle" },
            { id: "technician", title: "Lab Technician", level: "junior" },
          ],
        },
      },
    },
    tamilnadu: {
      name: "Tamil Nadu",
      code: "TN",
      region: "South",
      departments: {
        ...commonDepartments,
        handloom: {
          name: "Handlooms & Textiles",
          code: "HT",
          roles: [
            {
              id: "commissioner",
              title: "Handloom Commissioner",
              level: "senior",
            },
            { id: "manager", title: "Cooperative Manager", level: "middle" },
            { id: "inspector", title: "Handloom Inspector", level: "middle" },
            { id: "weaver", title: "Master Weaver", level: "junior" },
          ],
        },
        fisheries: {
          name: "Fisheries Department",
          code: "FISH",
          roles: [
            { id: "director", title: "Director of Fisheries", level: "senior" },
            {
              id: "officer",
              title: "Fisheries Development Officer",
              level: "middle",
            },
            { id: "inspector", title: "Fisheries Inspector", level: "middle" },
            { id: "assistant", title: "Fisheries Assistant", level: "junior" },
          ],
        },
      },
    },
    kerala: {
      name: "Kerala",
      code: "KL",
      region: "South",
      departments: {
        ...commonDepartments,
        spices: {
          name: "Spice Board",
          code: "SB",
          roles: [
            { id: "chairman", title: "Spice Board Chairman", level: "senior" },
            { id: "manager", title: "Quality Manager", level: "middle" },
            { id: "inspector", title: "Spice Inspector", level: "middle" },
            { id: "grader", title: "Spice Grader", level: "junior" },
          ],
        },
        rubber: {
          name: "Rubber Board",
          code: "RB",
          roles: [
            { id: "director", title: "Executive Director", level: "senior" },
            { id: "officer", title: "Development Officer", level: "middle" },
            { id: "extension", title: "Extension Officer", level: "middle" },
            { id: "inspector", title: "Plantation Inspector", level: "junior" },
          ],
        },
      },
    },
    andhra: {
      name: "Andhra Pradesh",
      code: "AP",
      region: "South",
      departments: {
        ...commonDepartments,
        marine: {
          name: "Marine Fisheries",
          code: "MF",
          roles: [
            {
              id: "commissioner",
              title: "Fisheries Commissioner",
              level: "senior",
            },
            { id: "captain", title: "Fisheries Captain", level: "middle" },
            { id: "officer", title: "Marine Officer", level: "middle" },
            { id: "inspector", title: "Harbor Inspector", level: "junior" },
          ],
        },
      },
    },
    telangana: {
      name: "Telangana",
      code: "TS",
      region: "South",
      departments: {
        ...commonDepartments,
        irrigation: {
          name: "Irrigation & CAD",
          code: "IRR",
          roles: [
            { id: "engineer", title: "Engineer-in-Chief", level: "senior" },
            { id: "se", title: "Superintending Engineer", level: "senior" },
            { id: "ee", title: "Executive Engineer", level: "middle" },
            { id: "ae", title: "Assistant Engineer", level: "junior" },
          ],
        },
      },
    },

    // Eastern States
    westbengal: {
      name: "West Bengal",
      code: "WB",
      region: "East",
      departments: {
        ...commonDepartments,
        jute: {
          name: "Jute & Textiles",
          code: "JUTE",
          roles: [
            { id: "commissioner", title: "Jute Commissioner", level: "senior" },
            { id: "manager", title: "Mill Manager", level: "middle" },
            {
              id: "supervisor",
              title: "Production Supervisor",
              level: "middle",
            },
            { id: "worker", title: "Skilled Worker", level: "junior" },
          ],
        },
        coal: {
          name: "Coal India Limited",
          code: "CIL",
          roles: [
            { id: "cmd", title: "Chairman & MD", level: "senior" },
            { id: "gm", title: "General Manager", level: "senior" },
            { id: "manager", title: "Mining Manager", level: "middle" },
            { id: "supervisor", title: "Mining Supervisor", level: "junior" },
          ],
        },
      },
    },
    odisha: {
      name: "Odisha",
      code: "OR",
      region: "East",
      departments: {
        ...commonDepartments,
        steel: {
          name: "Steel & Mines",
          code: "SM",
          roles: [
            { id: "secretary", title: "Steel Secretary", level: "senior" },
            { id: "director", title: "Director Mines", level: "senior" },
            { id: "geologist", title: "Senior Geologist", level: "middle" },
            { id: "surveyor", title: "Mine Surveyor", level: "junior" },
          ],
        },
      },
    },
    jharkhand: {
      name: "Jharkhand",
      code: "JH",
      region: "East",
      departments: {
        ...commonDepartments,
        tribal: {
          name: "Tribal Welfare",
          code: "TW",
          roles: [
            {
              id: "commissioner",
              title: "Tribal Welfare Commissioner",
              level: "senior",
            },
            {
              id: "officer",
              title: "Tribal Development Officer",
              level: "middle",
            },
            { id: "coordinator", title: "Tribal Coordinator", level: "middle" },
            {
              id: "assistant",
              title: "Tribal Welfare Assistant",
              level: "junior",
            },
          ],
        },
      },
    },
    bihar: {
      name: "Bihar",
      code: "BR",
      region: "East",
      departments: {
        ...commonDepartments,
        flood: {
          name: "Water Resources (Flood Control)",
          code: "WR",
          roles: [
            { id: "engineer", title: "Chief Engineer WR", level: "senior" },
            { id: "se", title: "Superintending Engineer", level: "senior" },
            { id: "ee", title: "Executive Engineer", level: "middle" },
            { id: "je", title: "Junior Engineer", level: "junior" },
          ],
        },
      },
    },
    sikkim: {
      name: "Sikkim",
      code: "SK",
      region: "East",
      departments: {
        ...commonDepartments,
        earthquake: {
          name: "Earthquake Engineering",
          code: "EE",
          roles: [
            { id: "director", title: "Director SDRM", level: "senior" },
            { id: "engineer", title: "Seismic Engineer", level: "middle" },
            { id: "officer", title: "Safety Officer", level: "middle" },
            { id: "inspector", title: "Building Inspector", level: "junior" },
          ],
        },
      },
    },

    // Western States
    maharashtra: {
      name: "Maharashtra",
      code: "MH",
      region: "West",
      departments: {
        ...commonDepartments,
        industrial: {
          name: "Industries Department",
          code: "IND",
          roles: [
            { id: "secretary", title: "Industries Secretary", level: "senior" },
            {
              id: "commissioner",
              title: "Industries Commissioner",
              level: "senior",
            },
            { id: "manager", title: "Project Manager", level: "middle" },
            {
              id: "officer",
              title: "Industrial Promotion Officer",
              level: "junior",
            },
          ],
        },
        cooperative: {
          name: "Cooperation Department",
          code: "COOP",
          roles: [
            {
              id: "registrar",
              title: "Registrar Cooperative",
              level: "senior",
            },
            { id: "jregistrar", title: "Joint Registrar", level: "middle" },
            {
              id: "inspector",
              title: "Cooperative Inspector",
              level: "middle",
            },
            { id: "clerk", title: "Cooperative Clerk", level: "junior" },
          ],
        },
      },
    },
    gujarat: {
      name: "Gujarat",
      code: "GJ",
      region: "West",
      departments: {
        ...commonDepartments,
        petrochemical: {
          name: "Petrochemicals & Petroleum",
          code: "PP",
          roles: [
            { id: "director", title: "Director Industries", level: "senior" },
            { id: "manager", title: "Refinery Manager", level: "middle" },
            { id: "engineer", title: "Chemical Engineer", level: "middle" },
            { id: "operator", title: "Plant Operator", level: "junior" },
          ],
        },
      },
    },
    goa: {
      name: "Goa",
      code: "GA",
      region: "West",
      departments: {
        ...commonDepartments,
        ports: {
          name: "Ports Department",
          code: "PORTS",
          roles: [
            { id: "captain", title: "Port Captain", level: "senior" },
            { id: "officer", title: "Marine Officer", level: "middle" },
            { id: "inspector", title: "Port Inspector", level: "middle" },
            { id: "worker", title: "Port Worker", level: "junior" },
          ],
        },
      },
    },

    // Central States
    mp: {
      name: "Madhya Pradesh",
      code: "MP",
      region: "Central",
      departments: {
        ...commonDepartments,
        tribal: {
          name: "Tribal Affairs",
          code: "TA",
          roles: [
            {
              id: "commissioner",
              title: "Tribal Affairs Commissioner",
              level: "senior",
            },
            {
              id: "officer",
              title: "Tribal Development Officer",
              level: "middle",
            },
            { id: "coordinator", title: "Tribal Coordinator", level: "middle" },
            { id: "assistant", title: "Tribal Assistant", level: "junior" },
          ],
        },
      },
    },
    chhattisgarh: {
      name: "Chhattisgarh",
      code: "CG",
      region: "Central",
      departments: {
        ...commonDepartments,
        mineral: {
          name: "Mineral Resources",
          code: "MR",
          roles: [
            { id: "secretary", title: "Mineral Secretary", level: "senior" },
            { id: "director", title: "Director Geology", level: "senior" },
            { id: "geologist", title: "Geologist", level: "middle" },
            { id: "inspector", title: "Mining Inspector", level: "junior" },
          ],
        },
      },
    },
    up: {
      name: "Uttar Pradesh",
      code: "UP",
      region: "Central",
      departments: {
        ...commonDepartments,
        sugar: {
          name: "Sugar Industry",
          code: "SUGAR",
          roles: [
            {
              id: "commissioner",
              title: "Sugar Commissioner",
              level: "senior",
            },
            { id: "manager", title: "Mill Manager", level: "middle" },
            { id: "chemist", title: "Sugar Chemist", level: "middle" },
            {
              id: "supervisor",
              title: "Production Supervisor",
              level: "junior",
            },
          ],
        },
      },
    },

    // Northeast States
    assam: {
      name: "Assam",
      code: "AS",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        tea: {
          name: "Tea Board",
          code: "TB",
          roles: [
            { id: "chairman", title: "Tea Board Chairman", level: "senior" },
            { id: "manager", title: "Estate Manager", level: "middle" },
            { id: "taster", title: "Tea Taster", level: "middle" },
            { id: "plucking", title: "Plucking Supervisor", level: "junior" },
          ],
        },
        petroleum: {
          name: "Oil India Limited",
          code: "OIL",
          roles: [
            { id: "cmd", title: "Chairman & MD", level: "senior" },
            { id: "gm", title: "General Manager", level: "senior" },
            { id: "engineer", title: "Petroleum Engineer", level: "middle" },
            { id: "technician", title: "Drilling Technician", level: "junior" },
          ],
        },
      },
    },
    arunachal: {
      name: "Arunachal Pradesh",
      code: "AR",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        border: {
          name: "Border Affairs",
          code: "BA",
          roles: [
            {
              id: "secretary",
              title: "Border Affairs Secretary",
              level: "senior",
            },
            {
              id: "officer",
              title: "Border Development Officer",
              level: "middle",
            },
            { id: "coordinator", title: "Border Coordinator", level: "middle" },
            { id: "scout", title: "Border Scout", level: "junior" },
          ],
        },
      },
    },
    manipur: {
      name: "Manipur",
      code: "MN",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        handloom: {
          name: "Handloom & Handicrafts",
          code: "HH",
          roles: [
            { id: "director", title: "Director Handloom", level: "senior" },
            { id: "officer", title: "Handloom Officer", level: "middle" },
            { id: "instructor", title: "Weaving Instructor", level: "middle" },
            { id: "artisan", title: "Master Artisan", level: "junior" },
          ],
        },
      },
    },
    meghalaya: {
      name: "Meghalaya",
      code: "ML",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        autonomous: {
          name: "Autonomous District Councils",
          code: "ADC",
          roles: [
            { id: "cec", title: "Chief Executive Member", level: "senior" },
            { id: "secretary", title: "Council Secretary", level: "middle" },
            { id: "officer", title: "Development Officer", level: "middle" },
            { id: "clerk", title: "Council Clerk", level: "junior" },
          ],
        },
      },
    },
    mizoram: {
      name: "Mizoram",
      code: "MZ",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        bamboo: {
          name: "Bamboo Development",
          code: "BD",
          roles: [
            { id: "director", title: "Director Bamboo", level: "senior" },
            {
              id: "officer",
              title: "Bamboo Development Officer",
              level: "middle",
            },
            { id: "extension", title: "Extension Officer", level: "middle" },
            { id: "grower", title: "Bamboo Grower", level: "junior" },
          ],
        },
      },
    },
    nagaland: {
      name: "Nagaland",
      code: "NL",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        village: {
          name: "Village & Town Councils",
          code: "VTC",
          roles: [
            { id: "chairman", title: "Council Chairman", level: "senior" },
            { id: "secretary", title: "Village Secretary", level: "middle" },
            {
              id: "coordinator",
              title: "Development Coordinator",
              level: "middle",
            },
            { id: "worker", title: "Village Worker", level: "junior" },
          ],
        },
      },
    },
    tripura: {
      name: "Tripura",
      code: "TR",
      region: "Northeast",
      departments: {
        ...commonDepartments,
        rubber: {
          name: "Rubber Development",
          code: "RD",
          roles: [
            { id: "director", title: "Director Rubber", level: "senior" },
            {
              id: "officer",
              title: "Rubber Development Officer",
              level: "middle",
            },
            { id: "extension", title: "Extension Officer", level: "middle" },
            { id: "tapper", title: "Rubber Tapper", level: "junior" },
          ],
        },
      },
    },

    // Union Territories
    chandigarh: {
      name: "Chandigarh",
      code: "CH",
      region: "North",
      departments: {
        ...commonDepartments,
        municipal: {
          name: "Municipal Corporation",
          code: "MC",
          roles: [
            {
              id: "commissioner",
              title: "Municipal Commissioner",
              level: "senior",
            },
            { id: "engineer", title: "Chief Engineer", level: "middle" },
            { id: "inspector", title: "Health Inspector", level: "middle" },
            {
              id: "supervisor",
              title: "Sanitation Supervisor",
              level: "junior",
            },
          ],
        },
      },
    },
    puducherry: {
      name: "Puducherry",
      code: "PY",
      region: "South",
      departments: {
        ...commonDepartments,
        french: {
          name: "French Quarter Heritage",
          code: "FQH",
          roles: [
            { id: "director", title: "Heritage Director", level: "senior" },
            { id: "curator", title: "Museum Curator", level: "middle" },
            { id: "guide", title: "Heritage Guide", level: "middle" },
            { id: "keeper", title: "Heritage Keeper", level: "junior" },
          ],
        },
      },
    },
    andaman: {
      name: "Andaman & Nicobar Islands",
      code: "AN",
      region: "Islands",
      departments: {
        ...commonDepartments,
        shipping: {
          name: "Shipping Corporation",
          code: "SCI",
          roles: [
            { id: "captain", title: "Ship Captain", level: "senior" },
            { id: "officer", title: "Marine Officer", level: "middle" },
            { id: "engineer", title: "Marine Engineer", level: "middle" },
            { id: "crew", title: "Ship Crew", level: "junior" },
          ],
        },
      },
    },
    lakshadweep: {
      name: "Lakshadweep",
      code: "LD",
      region: "Islands",
      departments: {
        ...commonDepartments,
        fisheries: {
          name: "Fisheries Development",
          code: "FD",
          roles: [
            { id: "director", title: "Director Fisheries", level: "senior" },
            { id: "officer", title: "Fisheries Officer", level: "middle" },
            { id: "inspector", title: "Fisheries Inspector", level: "middle" },
            { id: "assistant", title: "Fisheries Assistant", level: "junior" },
          ],
        },
      },
    },
    dadra: {
      name: "Dadra & Nagar Haveli and Daman & Diu",
      code: "DN",
      region: "West",
      departments: {
        ...commonDepartments,
        excise: {
          name: "Excise Department",
          code: "EXC",
          roles: [
            {
              id: "commissioner",
              title: "Excise Commissioner",
              level: "senior",
            },
            { id: "officer", title: "Excise Officer", level: "middle" },
            { id: "inspector", title: "Excise Inspector", level: "middle" },
            { id: "guard", title: "Excise Guard", level: "junior" },
          ],
        },
      },
    },
  },

  // Demo credentials with comprehensive coverage
  demoCredentials: [
    {
      username: "admin001",
      password: "delhi123",
      name: "Rajesh Kumar",
      state: "Delhi",
      department: "Municipal Corporation",
      role: "Municipal Commissioner",
    },
    {
      username: "health01",
      password: "kar456",
      name: "Dr. Priya Sharma",
      state: "Karnataka",
      department: "Health & Family Welfare",
      role: "Director Health Services",
    },
    {
      username: "police01",
      password: "mah789",
      name: "Suresh Patil",
      state: "Maharashtra",
      department: "Police Department",
      role: "Superintendent of Police",
    },
    {
      username: "edu001",
      password: "tn123",
      name: "Meera Rajan",
      state: "Tamil Nadu",
      department: "Education Department",
      role: "Director of Education",
    },
    {
      username: "agri01",
      password: "pb456",
      name: "Harpreet Singh",
      state: "Punjab",
      department: "Agriculture Department",
      role: "Director of Agriculture",
    },
    {
      username: "forest01",
      password: "as789",
      name: "Ravi Gogoi",
      state: "Assam",
      department: "Forest Department",
      role: "Conservator of Forests",
    },
    {
      username: "rev001",
      password: "up123",
      name: "Amit Gupta",
      state: "Uttar Pradesh",
      department: "Revenue Department",
      role: "Revenue Commissioner",
    },
    {
      username: "trans01",
      password: "gj456",
      name: "Kiran Patel",
      state: "Gujarat",
      department: "Transport Department",
      role: "Transport Secretary",
    },
    {
      username: "it001",
      password: "ka789",
      name: "Deepak Rao",
      state: "Karnataka",
      department: "Information Technology",
      role: "IT Secretary",
    },
    {
      username: "mine01",
      password: "or123",
      name: "Sanjay Mishra",
      state: "Odisha",
      department: "Steel & Mines",
      role: "Director Mines",
    },
    {
      username: "tea001",
      password: "as456",
      name: "Pallavi Das",
      state: "Assam",
      department: "Tea Board",
      role: "Tea Board Chairman",
    },
    {
      username: "tour01",
      password: "rj789",
      name: "Vikram Singh",
      state: "Rajasthan",
      department: "Tourism Department",
      role: "Director Tourism",
    },
    {
      username: "border01",
      password: "jk123",
      name: "Ashok Sharma",
      state: "Jammu & Kashmir",
      department: "Border Management",
      role: "ADGP Border",
    },
    {
      username: "tribal01",
      password: "jh456",
      name: "Sunita Oraon",
      state: "Jharkhand",
      department: "Tribal Welfare",
      role: "Tribal Welfare Commissioner",
    },
    {
      username: "port01",
      password: "ga789",
      name: "Carlos D'Silva",
      state: "Goa",
      department: "Ports Department",
      role: "Port Captain",
    },
    {
      username: "spice01",
      password: "kl123",
      name: "Ravi Nair",
      state: "Kerala",
      department: "Spice Board",
      role: "Spice Board Chairman",
    },
    {
      username: "power01",
      password: "hr456",
      name: "Mohan Lal",
      state: "Haryana",
      department: "Haryana State Electricity Board",
      role: "Chairman & MD",
    },
    {
      username: "steel01",
      password: "or789",
      name: "Biju Patra",
      state: "Odisha",
      department: "Steel & Mines",
      role: "Steel Secretary",
    },
    {
      username: "sugar01",
      password: "up234",
      name: "Ram Chandra",
      state: "Uttar Pradesh",
      department: "Sugar Industry",
      role: "Sugar Commissioner",
    },
    {
      username: "oil001",
      password: "as567",
      name: "Mukesh Saikia",
      state: "Assam",
      department: "Oil India Limited",
      role: "Chairman & MD",
    },
  ],
};

// Region organization for UI
export const REGIONS = {
  north: {
    name: "Northern Region",
    icon: "🏔️",
    states: [
      "delhi",
      "haryana",
      "punjab",
      "rajasthan",
      "uttarakhand",
      "himachal",
      "jk",
      "ladakh",
      "chandigarh",
    ],
  },
  south: {
    name: "Southern Region",
    icon: "🌴",
    states: [
      "karnataka",
      "tamilnadu",
      "kerala",
      "andhra",
      "telangana",
      "puducherry",
    ],
  },
  east: {
    name: "Eastern Region",
    icon: "🌅",
    states: ["westbengal", "odisha", "jharkhand", "bihar", "sikkim"],
  },
  west: {
    name: "Western Region",
    icon: "🌊",
    states: ["maharashtra", "gujarat", "goa", "dadra"],
  },
  central: {
    name: "Central Region",
    icon: "🏛️",
    states: ["mp", "chhattisgarh", "up"],
  },
  northeast: {
    name: "Northeast Region",
    icon: "🍃",
    states: [
      "assam",
      "arunachal",
      "manipur",
      "meghalaya",
      "mizoram",
      "nagaland",
      "tripura",
    ],
  },
  islands: {
    name: "Island Territories",
    icon: "🏝️",
    states: ["andaman", "lakshadweep"],
  },
};

// Helper functions
export const getStatesByRegion = (region) => {
  return (
    REGIONS[region]?.states.map((stateCode) => ({
      code: stateCode,
      ...governmentData.states[stateCode],
    })) || []
  );
};

export const getDepartmentsByState = (stateCode) => {
  return governmentData.states[stateCode]?.departments || {};
};

export const getRolesByDepartment = (stateCode, deptCode) => {
  return governmentData.states[stateCode]?.departments[deptCode]?.roles || [];
};

export const validateCredentials = (
  username,
  password,
  stateCode,
  deptCode,
  roleId
) => {
  const demo = governmentData.demoCredentials.find(
    (cred) => cred.username === username && cred.password === password
  );

  if (demo) {
    return {
      success: true,
      user: demo,
    };
  }

  return {
    success: false,
    error: "Invalid credentials",
  };
};
