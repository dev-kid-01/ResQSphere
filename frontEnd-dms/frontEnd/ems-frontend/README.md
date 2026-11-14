# ResQSphere | Emergency Response & Disaster Management Platform

ResQSphere is a mission-critical emergency response coordination, real-time crisis monitoring, and disaster intelligence platform.

## Features
- **Real-Time Disaster Surveillance**: Track seismic, meteorological, and hydrological hazards across global zones.
- **Incident Command Center**: Comprehensive CRUD management for disaster incidents, casualty counts, and resolution timelines.
- **Role-Based Authentication**: Secure access control for Emergency Coordinators, Field Responders, and Public Safety Analysts with PBKDF2 hashed credentials.
- **Casualty & Impact Analytics**: Dynamic visualization of casualty severity and distribution across disaster categories.
- **Emergency Broadcast Advisories**: Rapid operational bulletins for active disaster fronts.

## Tech Stack
- **Frontend**: React 18, Vite, React Router 6, Bootstrap 5, Lucide Icons, Plus Jakarta Sans typography.
- **Backend**: Spring Boot 3.2.4 (Java 17), Spring Data JPA, RESTful APIs, Secure PBKDF2 Password Hashing.
- **Database**: Embedded H2 Database with persistent MySQL-compatible storage.

## Running the Platform
1. **Backend**:
   ```bash
   cd dms-backend/ems-backend/ems-backend/ems-backend
   ./mvnw spring-boot:run
   ```
   API runs on `http://localhost:8080/api/employees` and `http://localhost:8080/api/auth`.

2. **Frontend**:
   ```bash
   cd frontEnd-dms/frontEnd/ems-frontend
   npm install
   npm run dev
   ```
   Web interface runs on `http://localhost:3000/`.
