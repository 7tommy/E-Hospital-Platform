# E-Hospital React Frontend

A modern, futuristic React-based frontend for the E-Hospital Intelligent Electronic Healthcare Automation Platform.

## 🚀 Features

### ✅ Implemented Features
- **Futuristic Dark Theme Design** with glassmorphism effects
- **AI-Powered Diagnosis** interface with real-time symptom analysis
- **User Authentication** (Login/Register) with JWT tokens
- **Responsive Navigation** with dynamic user menu
- **Patient Profile Management** with comprehensive medical information
- **Dashboard** with user statistics and quick actions
- **Animated Particle Effects** for enhanced visual appeal
- **Modern UI/UX** with neon glow effects and smooth animations

### 🔄 In Progress Features
- **Appointment Booking System**
- **Doctor Listing and Management**
- **AI Diagnosis History**
- **My Appointments Management**

## 🛠 Tech Stack

- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Bootstrap 5** - UI framework
- **FontAwesome** - Icon library
- **CSS3** - Custom futuristic styling with glassmorphism

## 🎨 Design Features

- **Dark Theme** with cyan/purple gradient accents
- **Glassmorphism Effects** with backdrop blur
- **Neon Glow Animations** on interactive elements
- **Particle Background Effects**
- **Responsive Design** for all screen sizes
- **Smooth Transitions** and hover effects

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/7tommy/E_Hos.git
   cd E_Hos/frontend-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Environment Setup

Create a `.env` file in the `frontend-react` directory:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

## 📁 Project Structure

```
frontend-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Main navigation component
│   │   ├── Navbar.css         # Navigation styling
│   │   └── Particles.js       # Animated background particles
│   ├── contexts/
│   │   └── AuthContext.js     # Global authentication state
│   ├── pages/
│   │   ├── Home.js            # Landing page with AI diagnosis
│   │   ├── Home.css           # Home page styling
│   │   ├── Login.js           # Login form
│   │   ├── Register.js        # Registration form
│   │   ├── Auth.css           # Authentication styling
│   │   ├── Dashboard.js       # User dashboard
│   │   ├── Dashboard.css      # Dashboard styling
│   │   ├── Profile.js         # Patient profile management
│   │   ├── Profile.css        # Profile styling
│   │   ├── AIDiagnosis.js     # AI diagnosis interface
│   │   ├── AIDiagnosis.css    # AI diagnosis styling
│   │   ├── Appointments.js    # Appointment booking (placeholder)
│   │   ├── MyAppointments.js  # My appointments (placeholder)
│   │   ├── DiagnosisHistory.js # Diagnosis history (placeholder)
│   │   └── Doctors.js         # Doctor listing (placeholder)
│   ├── App.js                 # Main app component
│   ├── App.css                # Global styles
│   └── index.js               # App entry point
├── package.json
└── README.md
```

## 🔌 API Integration

The frontend connects to a FastAPI backend with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### AI Diagnosis
- `POST /api/ai-diagnosis/analyze` - Analyze symptoms

### Patient Management
- `GET /api/patients/me` - Get patient profile
- `PUT /api/patients/me` - Update patient profile
- `POST /api/patients/` - Create patient profile

## 🎯 Key Components

### AuthContext
Global state management for user authentication with automatic token handling.

### Navbar
Responsive navigation with dynamic menu based on authentication status.

### Home Page
Landing page featuring:
- Hero section with call-to-action buttons
- AI diagnosis interface
- Feature highlights
- Call-to-action section

### AI Diagnosis Interface
Real-time symptom analysis with:
- Symptom description input
- AI-powered analysis
- Result display with confidence levels
- Urgency indicators

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`

## 👥 Collaboration

### For Contributors
1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit: `git commit -m 'Add feature'`
5. Push: `git push origin feature-name`
6. Create a Pull Request

### Development Workflow
1. Always pull latest changes: `git pull origin main`
2. Create feature branches for new work
3. Test thoroughly before committing
4. Use descriptive commit messages
5. Update documentation as needed

## 🐛 Known Issues

- ESLint warning about unused `currentUser` variable in Profile.js
- Some placeholder pages need implementation

## 📝 TODO

- [ ] Complete appointment booking system
- [ ] Implement doctor listing and management
- [ ] Add AI diagnosis history functionality
- [ ] Create my appointments management
- [ ] Add error boundaries for better error handling
- [ ] Implement loading states for all API calls
- [ ] Add unit tests
- [ ] Optimize bundle size

## 🤝 Contributing

1. Follow the existing code style
2. Use meaningful commit messages
3. Test your changes thoroughly
4. Update documentation as needed
5. Create descriptive pull requests

## 📄 License

This project is part of the E-Hospital platform developed by Edward Abass Tholley & Haja Marie Conteh.

## 📞 Support

For questions or issues, please create an issue in the GitHub repository or contact the development team.

---

**Developed with ❤️ for the future of healthcare**
