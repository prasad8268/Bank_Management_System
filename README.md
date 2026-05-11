# Full-Stack Bank Management System

A modern, full-stack Bank Management System built with Spring Boot, React, and Tailwind CSS.

## Features
- **User Authentication**: Secure registration and login using JWT.
- **Customer Dashboard**: View all accounts and their current balances.
- **Transactions**: Deposit and withdraw money securely.
- **Fund Transfer**: Transfer funds between active accounts.
- **Transaction History**: Comprehensive view of all past transactions.
- **Admin Panel**: Manage users and freeze/unfreeze compromised accounts.

## Technology Stack
### Backend
- Java 17
- Spring Boot 3
- Spring Security (JWT based)
- Spring Data JPA (Hibernate)
- MySQL Database

### Frontend
- React.js (Vite)
- Tailwind CSS v4
- React Router
- Axios
- Lucide React (Icons)

## Prerequisites
- Java 17+
- Node.js 18+
- MySQL Server

## Setup Instructions

### 1. Database Setup
1. Ensure MySQL is running locally on port 3306.
2. The default credentials configured in `backend/src/main/resources/application.properties` are:
   - URL: `jdbc:mysql://localhost:3306/bank_db`
   - Username: `root`
   - Password: `root`
3. The database `bank_db` will be created automatically if it doesn't exist, thanks to the `createDatabaseIfNotExist=true` parameter.

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Build and run the Spring Boot application using Maven:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(On Windows, use `mvnw.cmd spring-boot:run` or your local `mvn` installation)*
3. The backend will start on `http://localhost:8080`.

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. The frontend will be accessible at `http://localhost:5173`.

## Default Admin User
To test the admin features, you can manually change a registered user's role to `ROLE_ADMIN` in the MySQL `users` table:
```sql
UPDATE users SET role = 'ROLE_ADMIN' WHERE username = 'your_username';
```

## Architecture
- Clean Architecture principles applied.
- DTO pattern used for secure data transfer.
- Centralized exception handling (via HTTP status codes).
- Axios interceptors automatically attach the JWT token to requests.
