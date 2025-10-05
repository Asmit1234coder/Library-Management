
# Library Management System (Minimal Fullstack Template)

## Overview
This is a minimal full-stack template for a Library Management demo:
- Frontend: React + Vite + TypeScript (simple UI)
- Backend: Spring Boot (Java) + H2 in-memory database

Frontend runs on port 5173, backend on port 8080.

## How to run

### Backend
You need Maven installed, OR run from your IDE (IntelliJ/Eclipse).
In terminal (backend folder):
```
mvn clean install
mvn spring-boot:run
```
If you don't have `mvn`, open the backend folder in your IDE and run `LibraryApplication`.

H2 console: http://localhost:8080/h2-console
JDBC URL: jdbc:h2:mem:librarydb
User: sa
Password: (empty)

### Frontend
From root or frontend folder:
```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Notes
- The backend uses Java 22 (set in pom.xml). If your environment uses a different Java version, change the pom `<java.version>` accordingly.
- CORS is enabled for http://localhost:5173 in the controller.
