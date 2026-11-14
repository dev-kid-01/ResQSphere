# ResQSphere - Unified Disaster Management & Emergency Response Platform

ResQSphere is a next-generation disaster management and emergency response coordination platform engineered to empower civil protection authorities, first responders, and emergency managers during critical crisis events.

![ResQSphere Platform](frontEnd-dms/frontEnd/ems-frontend/public/resqsphere-logo.svg)

## Core Capabilities
1. **Real-Time Disaster Surveillance**: Continuous incident monitoring across hurricane, earthquake, flood, wildfire, and cyclone vectors.
2. **Emergency Response Coordination**: Unified operational protocols, dispatch manifests, and triage coordination.
3. **Disaster Records Command**: Full CRUD records management with audit timestamps, severity classifications, and situation reports.
4. **Casualty Tracking & Logistics**: Verified casualty logs, displaced population metrics, and historical impact registries.
5. **Secure Authentication & Access Control**: Secure PBKDF2 password encryption with role-based field access (Coordinators, Responders, Analysts).
6. **Live Broadcast Advisories**: Instant operational bulletins and evacuation directives.

## Architecture
- **Frontend**: React 18 + Vite + Lucide Icons + Bootstrap 5 + Modern SaaS Dashboard UI.
- **Backend**: Spring Boot 3.2.4 REST API (Java 17, Spring Data JPA, Hibernate, PBKDF2 cryptography).
- **Storage**: Persistent H2 database with MySQL compatibility mode.

## Quick Start
1. **Launch Backend API**:
   ```powershell
   cd dms-backend\ems-backend\ems-backend\ems-backend
   .\mvnw.cmd spring-boot:run
   ```
2. **Launch Frontend Platform**:
   ```powershell
   cd frontEnd-dms\frontEnd\ems-frontend
   npm run dev
   ```
3. Open `http://localhost:3000/` in your browser.

### Default Demonstration Accounts
- **Administrator / Coordinator**: `admin@resqsphere.io` / `Password123!`
- **Field Responder**: `responder@resqsphere.io` / `Password123!`
