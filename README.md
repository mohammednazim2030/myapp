# MyApp — DevOps Project

A production-grade Node.js app deployed using modern DevOps practices.

## Tech Stack
- **App:** Node.js + Express
- **Container:** Docker
- **CI/CD:** GitHub Actions
- **Cloud:** AWS EC2
- **Monitoring:** Prometheus + Grafana

## Features
- Dockerized Node.js application
- Automated CI/CD pipeline with GitHub Actions
- Auto builds and pushes Docker image on every push
- Deployed on AWS EC2
- Live monitoring with Prometheus and Grafana

## Endpoints
- `GET /` — Home page
- `GET /health` — Health check
- `GET /api/users` — Sample API

## How to run locally
```bash
npm install
node app.js
```

## How to run with Docker
```bash
docker build -t myapp:v1 .
docker run -p 3000:3000 myapp:v1
```
