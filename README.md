# 🏥 E-Hospital Platform

An intelligent electronic healthcare platform with AI-driven diagnosis, automated appointment booking, and secure patient data management.

![E-Hospital Platform](https://img.shields.io/badge/Status-Active-brightgreen)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Latest-green)
![SQLite](https://img.shields.io/badge/Database-SQLite-lightblue)

## ✨ Features

### 🤖 AI-Powered Healthcare
- **AI First Aid Assistant**: Get immediate medical guidance and first aid recommendations
- **Symptom Analysis**: AI-driven preliminary diagnosis with confidence scores
- **24/7 Medical Support**: Available round the clock for health queries

### 👥 User Management
- **Multi-Role System**: Patients, Doctors, and Administrators
- **Secure Authentication**: JWT-based authentication with password hashing
- **Profile Management**: Comprehensive user profiles with medical history

### 🩺 Doctor Management
- **Specialist Directory**: Browse doctors by specialization
- **Detailed Profiles**: Education, certifications, experience, and ratings
- **Availability Tracking**: Real-time doctor availability and schedules

### 📅 Appointment System
- **Easy Booking**: Simple appointment scheduling interface
- **Status Tracking**: Monitor appointment status (scheduled, confirmed, completed)
- **Medical Records**: Comprehensive medical history and treatment plans

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Modern Interface**: Clean, professional healthcare-focused design
- **Smooth Animations**: Enhanced user experience with CSS animations

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/E-Hospital-Platform.git
   cd E-Hospital-Platform
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Initialize database**
   ```bash
   python init_db.py
   ```

5. **Run the application**
   ```bash
   python main.py
   ```

6. **Access the application**
   - Open your browser and go to `http://localhost:8000`
   - The application will be running with sample data

## 🔐 Sample Login Credentials

### Admin
- **Email**: `admin@ehospital.com`
- **Password**: `admin123`

### Patients
- **Email**: `john.doe@example.com`
- **Password**: `patient123`

### Doctors
- **Email**: `dr.cardiologist@ehospital.com`
- **Password**: `doctor123`

## 🏗️ Project Structure

```
E-Hospital-Platform/
├── backend/
│   ├── core/           # Core configuration and security
│   ├── database/       # Database models and connection
│   ├── routers/        # API endpoints
│   └── schemas/        # Pydantic models
├── frontend/
│   ├── static/
│   │   ├── css/        # Stylesheets
│   │   ├── js/         # JavaScript files
│   │   └── images/     # Static images
│   └── index.html      # Main HTML file
├── uploads/            # File uploads
├── logs/              # Application logs
├── main.py            # Application entry point
├── init_db.py         # Database initialization
└── requirements.txt   # Python dependencies
```

## 🛠️ Technology Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **SQLAlchemy**: SQL toolkit and Object-Relational Mapping (ORM)
- **SQLite**: Lightweight, serverless database
- **Pydantic**: Data validation using Python type annotations
- **JWT**: JSON Web Tokens for authentication

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: Interactive functionality
- **Bootstrap 5**: Responsive UI framework
- **Font Awesome**: Icon library

### AI Integration
- **OpenAI API**: AI-powered medical assistance
- **ChromaDB**: Vector database for AI features

## 📊 Database Schema

The application uses the following main entities:

- **Users**: Base user accounts (patients, doctors, admins)
- **Patients**: Patient-specific medical information
- **Doctors**: Doctor profiles and specializations
- **Appointments**: Booking and scheduling system
- **Medical Records**: Treatment history and diagnoses
- **AI Diagnoses**: AI-generated medical insights

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### Doctors
- `GET /api/doctors/` - List all doctors
- `GET /api/doctors/{id}` - Get doctor details

### Appointments
- `POST /api/appointments/` - Book appointment
- `GET /api/appointments/my-appointments` - Get user appointments

### AI Chat
- `POST /api/chat` - AI medical assistance

## 🎯 Key Features in Detail

### AI Medical Assistant
- Provides immediate first aid guidance
- Analyzes symptoms and suggests preliminary diagnoses
- Recommends appropriate specialists
- Available 24/7 for health queries

### Appointment Management
- Easy booking interface with doctor selection
- Real-time availability checking
- Appointment status tracking
- Medical record integration

### Security Features
- Password hashing with bcrypt
- JWT token-based authentication
- CORS protection
- Input validation and sanitization

## 🚀 Deployment

The application is ready for deployment on various platforms:

- **Local Development**: Run with `python main.py`
- **Production**: Use `main_production.py` for production deployment
- **Docker**: Container-ready with included Dockerfile
- **Cloud Platforms**: Compatible with AWS, Google Cloud, Azure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- FastAPI community for the excellent framework
- Bootstrap team for the responsive UI components
- Font Awesome for the comprehensive icon library
- OpenAI for AI capabilities

## 📞 Support

If you have any questions or need support, please:
- Open an issue on GitHub
- Contact: your.email@example.com

---

**Made with ❤️ for better healthcare accessibility**