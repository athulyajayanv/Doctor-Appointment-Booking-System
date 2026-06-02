# HealthTracker Backend API

Spring Boot backend for the Patient Medicine & Appointment Tracking System.

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Running the Application

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```

3. **Access the API**:
   - API Base URL: `http://localhost:8080/api`
   - H2 Console: `http://localhost:8080/api/h2-console`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/{id}` - Get doctor by ID
- `GET /api/doctors/specialty/{specialty}` - Get doctors by specialty

### Appointments
- `GET /api/appointments` - Get user appointments
- `POST /api/appointments` - Book new appointment
- `GET /api/appointments/upcoming` - Get upcoming appointments
- `PUT /api/appointments/{id}/status` - Update appointment status

### Prescriptions
- `GET /api/prescriptions` - Get user prescriptions
- `GET /api/prescriptions/search` - Search prescriptions
- `GET /api/prescriptions/{id}` - Get prescription by ID

## 🔐 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## 🗄️ Database

- **Development**: H2 in-memory database
- **Console**: Available at `/h2-console`
- **Credentials**: 
  - URL: `jdbc:h2:mem:healthtracker`
  - Username: `sa`
  - Password: `password`

## 📊 Sample Data

The application initializes with:
- 4 sample doctors
- 1 demo user (`john.doe@email.com` / `password123`)
- Sample appointments and prescriptions for demo user

## 🔧 Configuration

Key configuration in `application.yml`:
- Server port: 8080
- Context path: `/api`
- JWT secret and expiration
- Database settings

## 🏗️ Project Structure

```
src/main/java/com/healthtracker/
├── config/          # Configuration classes
├── controller/      # REST controllers
├── dto/            # Data Transfer Objects
├── entity/         # JPA entities
├── repository/     # Data repositories
├── security/       # Security configuration
└── service/        # Business logic services
```