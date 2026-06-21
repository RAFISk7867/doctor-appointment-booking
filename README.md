# Doctor Appointment Booking System

## Overview
Doctor Appointment Booking System is a full-stack application built with Spring Boot, JWT authentication, MySQL, and React. It supports patients, doctors, and admin users for appointment booking, slot management, and administrative reporting.

## Backend Setup

1. Install Java 21 and Maven.
2. Create MySQL database:
   - Name: `doctor_appointment_system`
3. Update `backend/src/main/resources/application.properties` if needed:
   - `spring.datasource.username=root`
   - `spring.datasource.password=root`
4. Run backend:
   - `cd DoctorAppointmentBookingSystem/backend`
   - `mvn clean package`
   - `mvn spring-boot:run`
5. Backend will be available at `http://localhost:8080`.

## Frontend Setup

1. Install Node.js and npm.
2. Install dependencies:
   - `cd DoctorAppointmentBookingSystem/frontend`
   - `npm install`
3. Run frontend:
   - `npm run dev`
4. Frontend will be available at `http://localhost:5173`.

## Database Setup

Create the database in MySQL and let Spring Boot initialize the schema automatically. Seed data is provided in `backend/src/main/resources/data.sql`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Doctors
- `POST /api/doctors`
- `GET /api/doctors`
- `GET /api/doctors/{id}`
- `PUT /api/doctors/{id}`
- `DELETE /api/doctors/{id}`
- `GET /api/doctors/search?query=`

### Slots
- `POST /api/slots`
- `GET /api/slots`
- `GET /api/slots/doctor/{doctorId}`
- `DELETE /api/slots/{id}`

### Appointments
- `POST /api/appointments`
- `GET /api/appointments`
- `GET /api/appointments/patient/{patientId}`
- `GET /api/appointments/doctor/{doctorId}`
- `PUT /api/appointments/{id}/approve`
- `PUT /api/appointments/{id}/reject`
- `PUT /api/appointments/{id}/complete`
- `PUT /api/appointments/{id}/cancel`

## Project Structure

### Backend
- `backend/pom.xml`
- `backend/src/main/java/com/appointment`
  - `config`
  - `controller`
  - `dto`
  - `entity`
  - `exception`
  - `repository`
  - `security`
  - `service`
  - `service/impl`
  - `util`
- `backend/src/main/resources/application.properties`
- `backend/src/main/resources/data.sql`

### Frontend
- `frontend/package.json`
- `frontend/vite.config.js`
- `frontend/src`
  - `components`
  - `context`
  - `pages`
  - `services`

## Screenshots

Add screenshots after running the application.

## Notes

- JWT token is stored in local storage for frontend requests.
- CORS is configured to allow `http://localhost:5173`.
