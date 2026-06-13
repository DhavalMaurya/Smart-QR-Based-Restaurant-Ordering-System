# Smart QR-Based Restaurant Ordering System

A full-stack, real-time QR-based digital menu and order management system designed for modern restaurants. This system allows guests to scan a table-specific QR code, browse the digital menu, and add items to a shared cart synced in real-time across multiple users sitting at the same table.

## 🌟 Key Features

- **Multi-Tenant Architecture:** A single application instance can securely serve multiple restaurants independently.
- **Real-Time Shared Cart:** Guests at the same table experience instant shopping cart synchronization using WebSockets (STOMP & SockJS).
- **Owner Dashboard:** A secure admin panel for restaurant owners to manage categories, menu items, tables, and generate printable QR codes.
- **Table Session Management:** Automatically handles session creation when guests scan QR codes, maintaining state without requiring user registration.
- **Role-Based Authentication:** Protected API endpoints using JWT-based authentication for restaurant owners.

---

## 🛠️ Tech Stack

**Frontend:**
- React.js with Vite
- Tailwind CSS
- React Router DOM
- Context API for State Management
- SockJS & STOMP client (Real-time updates)

**Backend:**
- Java & Spring Boot
- Spring Security + JWT
- Spring Data JPA / Hibernate
- WebSocket (STOMP Message Broker)
- MySQL Database

---

## 🏗️ Backend Architecture

The Spring Boot backend is structured using a clean, layered **MVC + Service** pattern:

1. **Controllers (`@RestController`):** Handles incoming HTTP requests. Separates public endpoints (for customer menus) from protected endpoints (for owner management).
2. **WebSocket Controllers (`@Controller`):** Manages STOMP messaging topics (e.g., `/topic/cart/{cartId}`) to broadcast state changes across all connected clients at a table.
3. **Services (`@Service`):** Contains the core business logic. Abstracts complex operations like cart price calculations, session validation, and JWT generation.
4. **Repositories (`@Repository`):** Spring Data JPA interfaces for seamless MySQL database interactions, entity mapping, and automated schema generation.
5. **Security Configuration:** Employs a custom `JWTFilter` to intercept and validate authentication tokens, ensuring robust route protection and CORS management.

---

## 🚀 Local Setup Guide

Follow these instructions to run the project locally.

### Prerequisites
- Node.js (v18 or higher)
- Java 17+ (JDK)
- MySQL Server (Running locally or hosted)
- Maven

### 1. Database Configuration
Create a new MySQL database for the application to use:
```sql
CREATE DATABASE qrmenu;
```

### 2. Backend Setup (Spring Boot)
1. Navigate to the backend directory:
   ```bash
   cd qr-menu-backend
   ```
2. Configure your environment variables:
   - Rename or copy the example properties file:
     ```bash
     cp src/main/resources/application.properties.example src/main/resources/application.properties
     ```
   - Open `src/main/resources/application.properties` and update `spring.datasource.username` and `spring.datasource.password` to match your local MySQL credentials.
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   *(The backend server will start on `http://localhost:8081`)*

### 3. Frontend Setup (React/Vite)
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd qr-menu-react
   ```
2. Install all required dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *(The frontend UI will start on `http://localhost:5173` or the port provided by Vite)*

---

