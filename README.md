# Microservices Chat Application

A robust, scalable chat application built with a microservices architecture using NestJS, RabbitMQ, and PostgreSQL.

## 🚀 Transformation Overview

This project implements a distributed system where distinct services handle specific domains, communicating asynchronously via RabbitMQ and synchronously via REST APIs (API Gateway).

### Architecture

The application is composed of the following services:

- **API Gateway**: The entry point for client requests. It handles routing and initial request validation.
- **Auth Service**: Manages user authentication, JWT issuance, and validation using Passport strategies.
- **User Service**: Handles user profile management and data persistence.
- **Chat Service**: Manages real-time messaging, conversation history, and participant management.
- **RabbitMQ**: Message broker for asynchronous inter-service communication.
- **PostgreSQL**: shared relational database for persistent storage (Services access their own schemas/tables).

## 🛠️ Technology Stack

- **Framework**: [NestJS](https://nestjs.com/) (Node.js)
- **Database**: PostgreSQL
- **Message Broker**: RabbitMQ
- **Containerization**: Docker & Docker Compose
- **ORM**: Prisma (or TypeORM depending on specific service implementation)
- **Authentication**: JWT & Passport

## 📋 Prerequisites

Ensure you have the following installed on your local machine:

- [Node.js](https://nodejs.org/) (v16+)
- [Docker](https://www.docker.com/) & Docker Compose
- [Git](https://git-scm.com/)

## ⚙️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd microservices
   ```

2. **Environment Configuration**

   ⚠️ **Important**: This project uses `.env` files for configuration, which are excluded from version control for security.

   You need to create a `.env` file in each service directory (`api-gateway`, `auth-service-micro-service`, `user-service`, `chat-service`) or rely on the `docker-compose.yml` environment variables for the containerized setup.

   Refer to `docker-compose.yml` for the default environment variables used in the docker network.

   **Key Environment Variables (Example):**

   ```env
   # API Gateway
   PORT=3000
   AUTH_SERVICE_URL=http://auth-service:8080
   RABBITMQ_URL=amqp://guest:guest@localhost:5672

   # Auth Service
   DATABASE_URL=postgresql://postgres:postgrespassword@localhost:5432/microservices
   JWT_SECRET=supersecret
   ```

3. **Running with Docker (Recommended)**

   The easiest way to run the entire backend stack is using Docker Compose.

   ```bash
   # Build and start all services
   docker-compose up --build
   ```

   This command will:
   - Spin up a PostgreSQL container (Port 5432)
   - Spin up a RabbitMQ container (Port 5672/15672)
   - Build and start all microservices

4. **Accessing the Application**
   - **API Gateway**: `http://localhost:3000`
   - **RabbitMQ Management Dashboard**: `http://localhost:15672` (User: `guest`, Pass: `guest`)

## 🔐 Security

- **Private Keys**: Ensure `keys/` directory contains valid RSA keys if using asymmetric JWT signing. These are ignored by git.
- **User Secrets**: Never commit `.env` files containing production secrets.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
