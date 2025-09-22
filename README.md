# SIH Government Dashboard

A comprehensive government administration dashboard built for the Smart India Hackathon (SIH). This web application provides government officials with tools to manage civic issues, track reports, visualize data on interactive maps, and efficiently handle administrative tasks.

## 🌟 Features

### 🗺️ Interactive Maps

- **Dynamic City Support**: Supports 100+ Indian cities with accurate coordinates
- **Real-time Issue Visualization**: Display civic issues as markers on the map
- **City-specific Zoom Levels**: Automatic zoom and bounds adjustment for optimal city viewing
- **Smart Coordinate System**: Comprehensive fallback system for accurate location mapping

### 📊 Dashboard Management

- **Real-time Data**: Live updates of civic issues and administrative metrics
- **Role-based Access**: Different views for Admin and Super Admin roles
- **Location-specific Data**: Filtered data based on user's assigned location
- **Performance Analytics**: Track resolution rates, response times, and citizen satisfaction

### 🎯 Issue Management

- **Issue Tracking**: Comprehensive system for tracking civic reports
- **Status Management**: Update issue status (Pending, In Progress, Completed)
- **Priority System**: High, Medium, Low priority classification
- **Department-wise Filtering**: Filter issues by department and location

### 👥 User Management

- **Multi-role Support**: Admin, Super Admin, and Department-specific roles
- **Location-based Access**: Users see data relevant to their assigned areas
- **Secure Authentication**: Firebase-based authentication system
- **Profile Management**: User profile with department, role, and location info

### 📱 Responsive Design

- **Mobile-friendly**: Responsive design that works on all devices
- **Modern UI**: Clean, professional interface with government branding
- **Accessibility**: Following modern accessibility standards

## 🛠️ Technology Stack

### Frontend

- **React 19.1.1**: Modern React with hooks and context
- **Vite 7.1.6**: Fast build tool and development server
- **React Router DOM 7.9.1**: Client-side routing
- **Styled Components 6.1.19**: CSS-in-JS styling
- **Leaflet & React-Leaflet**: Interactive maps
- **Recharts 3.2.1**: Data visualization charts
- **Lucide React**: Modern icon library

### Backend Services

- **Firebase 12.3.0**: Authentication and real-time database
- **Appwrite 20.0.0**: Backend services and API management

### Development Tools

- **ESLint 9.35.0**: Code linting and quality
- **TypeScript Support**: Type definitions included
- **Vite Plugin React**: Fast React development

## 📁 Project Structure

```
SIH/
├── public/                     # Static assets
│   └── vite.svg               # Vite logo
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── atoms/            # Basic UI elements (Button, Input, Card, etc.)
│   │   ├── common/           # Shared components (Modal, StatusBadge)
│   │   ├── layout/           # Layout components (AdminLayout, Header, Sidebar)
│   │   └── organisms/        # Complex UI components
│   ├── features/             # Feature-based modules
│   │   ├── auth/            # Authentication components
│   │   │   ├── components/  # LoginForm
│   │   │   └── pages/       # LoginPage
│   │   ├── dashboard/       # Dashboard features
│   │   │   ├── components/  # Map, ReportDetailsModal, etc.
│   │   │   └── pages/       # DashboardPage
│   │   ├── reports/         # Report management
│   │   │   ├── components/  # ReportCard
│   │   │   └── pages/       # ReportListPage
│   │   └── userManagement/  # User management
│   │       ├── components/  # UserTable
│   │       └── pages/       # ManageUserPage
│   ├── hooks/               # Custom React hooks
│   │   ├── userAuth.js      # Authentication hook
│   │   ├── useReports.js    # Reports management hook
│   │   ├── userFetch.js     # Data fetching hook
│   │   └── useDashboard.js  # Dashboard data hook
│   ├── lib/                 # Utility libraries
│   │   └── formatDate.js    # Date formatting utilities
│   ├── routes/              # Routing configuration
│   │   ├── index.jsx        # Main router setup
│   │   ├── ProtectedRoute.jsx # Route protection
│   │   └── SuperAdminRoute.jsx # Super admin routes
│   ├── services/            # API and external services
│   │   ├── api.js           # Main API service
│   │   ├── authService.js   # Authentication service
│   │   └── reportService.js # Report management service
│   ├── store/               # State management
│   │   └── authStore.js     # Authentication state
│   ├── assets/              # Project assets
│   │   ├── icons/           # Icon files
│   │   └── images/          # Image files
│   ├── config/              # Configuration files
│   │   └── index.js         # App configuration
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .gitignore               # Git ignore file
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.js           # Vite configuration
└── README.md                # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher
- **Git**: For version control

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd SIH
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add your configuration:

   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_APPWRITE_ENDPOINT=your_appwrite_endpoint
   VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📜 Available Scripts

### Development

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality check
```

### Advanced Commands

```bash
# Clear cache and restart (if needed)
rm -rf node_modules/.vite dist .vite
npm install
npm run dev

# Build and preview production
npm run build
npm run preview
```

## 🔧 Configuration

### Vite Configuration (`vite.config.js`)

- React plugin for fast development
- Build optimizations for production
- Development server configuration

### ESLint Configuration (`eslint.config.js`)

- React-specific linting rules
- Code quality and consistency checks
- Modern JavaScript standards

### Tailwind CSS (`tailwind.config.js`)

- Utility-first CSS framework
- Custom color schemes and spacing
- Responsive design utilities

## 🌍 Map System

### Supported Cities (100+)

The application includes comprehensive coordinate data for major Indian cities including:

- **Metro Cities**: Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad
- **State Capitals**: All 28 state capitals and 8 union territory capitals
- **Major Cities**: 50+ major urban centers
- **Tier-2 Cities**: Important regional centers

### Map Features

- **Dynamic Zoom**: City-size based zoom levels (10-14)
- **Bounds Support**: Automatic fitting to city boundaries
- **Fallback System**: Multiple coordinate sources for reliability
- **Real-time Markers**: Live issue tracking on map

## 🔐 Authentication & Authorization

### User Roles

- **Citizen**: Can report issues and track status
- **Admin**: Manage local area issues and reports
- **Super Admin**: System-wide administration and user management

### Security Features

- Firebase Authentication integration
- Role-based route protection
- Secure API endpoints
- Session management

## 📊 Data Management

### Real-time Updates

- Live dashboard data refresh
- Automatic issue status synchronization
- Real-time user activity tracking

### API Integration

- RESTful API design
- Comprehensive error handling
- Fallback data systems
- Efficient caching strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow ESLint configuration
- Use meaningful variable and function names
- Add comments for complex logic
- Maintain consistent file structure

## 📝 License

This project is developed for the Smart India Hackathon and is intended for educational and government use.

## 📞 Support

For support and questions:

- **Email**: [Your Email]
- **GitHub Issues**: Create an issue in this repository
- **Documentation**: Check the code comments and this README

## 🎯 Smart India Hackathon

This project was developed as part of the Smart India Hackathon initiative to create innovative solutions for government administration and citizen services. The goal is to improve efficiency in handling civic issues and enhance the interface between citizens and government departments.

### Key Objectives

- **Digital Governance**: Modernize government administration processes
- **Citizen Engagement**: Improve citizen-government interaction
- **Data-Driven Decisions**: Provide analytics for better policy making
- **Efficiency**: Reduce response times and improve issue resolution

---

_Built with ❤️ for Smart India Hackathon_
