# TaskFlow - Microservices Task Manager

TaskFlow is a hands-on microservices-based task management application built to understand and implement modern software architecture.

## Technologies

### Backend
- Java 21
- Spring Boot
- Spring Cloud
- Netflix Eureka
- Spring Cloud Gateway
- Maven

### Frontend
- React
- TypeScript

### DevOps and Deployment
- Docker
- Docker Compose
- Kubernetes
- GitHub Actions

## Architecture

The application consists of the following services:

- Discovery Server: Service registration and discovery.
- API Gateway: Single entry point for client requests.
- User Service: User management.
- Task Service: Task management.
- Notification Service: Notifications.

## Project Structure

```text
taskflow-microservices/
|-- backend/
|-- frontend/
|-- infrastructure/
|   |-- docker/
|   |-- kubernetes/
|-- docs/
|-- README.md
```

## Project Status

Currently setting up the project structure and development environment.

## Learning Goals

- Understand microservices architecture.
- Implement service discovery and load balancing.
- Build REST APIs using Spring Boot.
- Integrate a React frontend.
- Containerize applications using Docker.
- Deploy applications using Kubernetes.
- Implement CI/CD using GitHub Actions.