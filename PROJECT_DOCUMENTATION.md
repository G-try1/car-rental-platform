# Antigravity Rentals - Project Documentation

## 1. Architecture Overview

This project is a modern **Microservices-based Car Rental Application**. It separates concerns into distinct backend services and uses a centralized API Gateway to manage traffic from the React frontend.

### High-Level Diagram
```mermaid
graph LR
    User[User / Browser] -->|HTTP Requests| Gateway[Gateway Service :8080]
    Gateway -->|/users/*| UserService[User Service]
    Gateway -->|/cars/*| CarService[Car Service]
    Gateway -->|/rentals/*| RentalService[Rental Service]
```

---

## 2. Backend Services (Java Spring Boot)

The backend is built with Spring Boot, dividing domains into separate deployable units.

### 2.1 API Gateway (`gateway-service`)
*   **Role**: Entry point for all frontend requests.
*   **Port**: 8080
*   **Key Configuration**:
    *   **Routing**: Forwards requests to specific services based on path (`/user-service/**`, `/car-service/**`).
    *   **CORS**: Configured in `CorsConfig.java` to allow requests from the frontend (`http://localhost:5173` or all origins) with credentials. This is crucial for the browser to allow cross-origin API calls.

### 2.2 User Service (`user-service`)
*   **Role**: Manages user identities.
*   **Key Entity**: `User` (ID, Name, Email).
*   **Endpoints**:
    *   `GET /users`: List all users.
    *   `POST /users`: Register a new user.

### 2.3 Car Service (`car-service`)
*   **Role**: Manages the fleet of vehicles.
*   **Key Entity**: `Car` (Make, Model, Price, Availability).
*   **Endpoints**:
    *   `GET /cars`: List available cars.
    *   `POST /cars`: Add new cars to the fleet.
*   **Features**: Exposes data primarily via Spring Data REST (HAL format).

### 2.4 Rental Service (`rental-service`)
*   **Role**: Handles rental logic and payment simulation.
*   **Key Entity**: `Rental` (User ID, Car ID, Dates, Status).
*   **Features**:
    *   **PayPal Simulation**: When a rental is created, the service simulates a payment process, often setting the status to `CREATED_IN_PAYPAL` or `CONFIRMED`.
    *   **Integration**: Validates availability before confirming.

---

## 3. Frontend Application (React + Vite)

The frontend is a Single Page Application (SPA) designed with a "Classic Professional" aesthetic.

### 3.1 Technology Stack
*   **Framework**: React 18
*   **Build Tool**: Vite
*   **Routing**: `react-router-dom` (Client-side routing)
*   **State Management**: Context API (`ServiceContext`)
*   **Styling**: Plain CSS (`index.css`) with CSS Variables for theming.

### 3.2 Core Components
*   **`App.jsx`**: The main layout wrapper. Sets up the `Router` and defines routes (`/`, `/fleet`, `/register`, `/history`, `/admin`).
*   **`Navbar.jsx`**:
    *   Smart navigation bar.
    *   Detects login state.
    *   Shows "Register" button for guests.
    *   Shows User Name + link to History for logged-in users.
*   **`HeroSection.jsx`**: Landing page visual with a "Premium Car Rental" call to action.
*   **`CarList.jsx`**:
    *   Displays the fleet.
    *   **PayPal Button**: "Pay with PayPal" button initiates the rental flow.
    *   **Expandable Logic**: Clicking a car expands it to show the date picker form.
*   **`RentalHistory.jsx`**:
    *   Displays a list of the logged-in user's past rentals.
    *   Shows payment status (e.g., "Paid with PayPal").
*   **`AdminForms.jsx`**: Simple tabbed interface for creating new Cars and Users (Backend population).

### 3.3 State Management (`ServiceContext.jsx`)
This context acts as the "Brain" of the frontend.
*   **`currentUser`**: Persisted in `localStorage`.
*   **`login(userId)`**: Sets the active user.
*   **`rentCar(...)`**: unique function that sends the payload to `rental-service`.
    *   Detects `CREATED_IN_PAYPAL` status in the response to show a success message.
*   **`fetchRentals()`**: Loads history for the specific logged-in user.

### 3.4 Styling Theme
*   **Palette**: Slate (`#f8fafc` background), Royal Blue (`#2563eb` primary), and White.
*   **Design**: Clean, flat design with box shadows (no glassmorphism).
*   **Font**: 'Inter' from Google Fonts.

---

## 4. How It Works Together

1.  **Registration**:
    *   User enters details in `Register.jsx`.
    *   Frontend calls `POST /user-service/users` via Gateway.
    *   On success, Frontend auto-logs-in the user.

2.  **Renting a Car**:
    *   User clicks "Pay with PayPal" in `CarList`.
    *   `ServiceContext` sends `POST /rental-service/rentals` with `{ userId, carId, dates }`.
    *   Backend validates and returns `CONFIRMED` state.
    *   Frontend notifies "Payment Successful".

3.  **Viewing History**:
    *   User navigates to `/history`.
    *   Frontend fetches `/rental-service/rentals`.
    *   Frontend filters the list locally for the `currentUser.id` and displays it.
