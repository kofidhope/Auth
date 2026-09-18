# Authify — Secure Authentication System

A full-stack authentication and authorization system implementing modern backend security practices, built with **Spring Boot** on the backend and a JavaScript client on the frontend.

![Java](https://img.shields.io/badge/-Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/-Spring%20Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![Spring Security](https://img.shields.io/badge/-Spring%20Security-6DB33F?style=flat-square&logo=springsecurity&logoColor=white)
![MySQL](https://img.shields.io/badge/-MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

## Overview

This project demonstrates a secure authentication flow from the ground up — user registration, login, and role-based access control — backed by JWT tokens and a MySQL database.

## Features

- User registration and login
- JWT-based authentication
- Role-based access control
- Secure password handling (hashing, validation)
- MySQL database integration

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java, Spring Boot, Spring Security |
| Auth | JWT (JSON Web Tokens) |
| Database | MySQL |
| Frontend | JavaScript client (`/client`) |

## Project Structure

```
Auth/
├── Authify/     # Spring Boot backend — auth logic, security config, JWT handling
├── client/      # Frontend client
└── .idea/       # IDE config
```

## Getting Started

### Prerequisites
- Java 17+
- Maven
- MySQL
- Node.js (for the client)

### Backend
```bash
cd Authify
./mvnw spring-boot:run
```

### Frontend
```bash
cd client
npm install
npm start
```

## Author

**Forson Bentum**
GitHub: [@kofidhope](https://github.com/kofidhope)
