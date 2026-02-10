# 🚀 Fiverr Clone - Full Stack Web Application

<div align="center">
  
![Fiverr Clone](./project-views/fiverr-clone.gif)

An open-source full-stack freelance marketplace platform built for educational purposes. This project demonstrates modern web development practices with microservices architecture, containerization, and responsive design.

</div>

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development Setup](#local-development-setup)
  - [Environment Configuration](#environment-configuration)
- [Docker Deployment](#-docker-deployment)
  - [Docker Overview](#docker-overview)
  - [Production Deployment](#production-deployment)
  - [Development Environment](#development-environment)
  - [Docker Compose Configuration](#docker-compose-configuration)
- [API Documentation](#-api-documentation)
- [Project Views](#-project-views)
- [Contributing](#-contributing)
- [License](#-license)

---

## 💡 Project Overview

**Fiverr Clone** is a comprehensive educational project that replicates the core functionality of Fiverr, a popular freelance marketplace platform. This project demonstrates:

- **Full-Stack Development**: Complete implementation from database to frontend
- **Modern Architecture**: RESTful API with proper separation of concerns
- **Authentication & Authorization**: JWT-based security with bcrypt password hashing
- **Cloud Integration**: Cloudinary integration for image upload and management
- **Containerization**: Production-ready Docker setup with Docker Compose orchestration
- **API Documentation**: Swagger/OpenAPI integration for easy API exploration
- **Responsive UI**: Mobile-first design using Tailwind CSS

### 🎯 Aim

This project serves as an excellent learning resource for developers who want to understand:
- Full-stack web application architecture
- Backend API design with Express.js
- Frontend development with React and modern tooling
- Database design and management with MongoDB
- Containerization and deployment with Docker
- State management with Redux
- Modern CSS frameworks and responsive design

---

## ✨ Features

### 📝 Core Functionality

- **User Authentication & Authorization**
  - User registration and login
  - JWT token-based authentication
  - Secure password encryption with bcrypt
  - Cookie-based session management

- **Gig Management**
  - Create, read, update, and delete gigs (services/offerings)
  - Search and filter gigs
  - Gig details and information display
  - Image upload with automatic optimization via Cloudinary

- **User Profiles**
  - User profile management
  - Profile viewing and updates
  - User-specific gigs listing

- **Responsive Design**
  - Mobile-friendly interface
  - Desktop and tablet support
  - Optimized performance across devices

---

## 🛠️ Technology Stack

### **Backend**
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 20-alpine | Runtime environment |
| **Express.js** | ^5.1.0 | Web framework |
| **MongoDB** | 7 | NoSQL database |
| **Mongoose** | ^8.17.1 | Database ODM |
| **JWT** | ^9.0.2 | Authentication tokens |
| **Bcrypt** | ^6.0.0 | Password hashing |
| **Cloudinary** | ^2.8.0 | Image upload & storage |
| **Multer** | ^2.0.2 | File upload handling |
| **CORS** | ^2.8.5 | Cross-origin requests |
| **Swagger** | ^6.2.8 & ^5.0.1 | API documentation |

### **Frontend**
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | ^19.1.1 | UI library |
| **Vite** | ^7.1.2 | Build tool & dev server |
| **React Router** | ^7.8.1 | Client-side routing |
| **Redux Toolkit** | ^2.8.2 | State management |
| **Tailwind CSS** | ^4.1.12 | Utility-first CSS framework |
| **Axios** | ^1.11.0 | HTTP client |
| **React Icons** | ^5.5.0 | Icon library |
| **Lucide React** | ^0.539.0 | Additional icons |

### **Infrastructure & DevOps**
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Docker** | Latest | Containerization |
| **Docker Compose** | v2+ | Container orchestration |
| **Nginx** | Alpine | Static server & reverse proxy |

---

## 📁 Project Structure

```
fiverr-clone/
├── backend/                      # Node.js + Express backend
│   ├── controller/              # API endpoint handlers
│   │   ├── authController.js
│   │   ├── gigController.js
│   │   └── userController.js
│   ├── routes/                  # API route definitions
│   │   ├── authRoute.js
│   │   ├── gigRoute.js
│   │   └── userRoute.js
│   ├── model/                   # MongoDB Mongoose schemas
│   │   ├── userModel.js
│   │   └── gigModel.js
│   ├── middlewares/             # Express middlewares
│   │   ├── authMiddlewares.js
│   │   └── errorHandler.js
│   ├── utils/                   # Utility functions
│   │   ├── authUtils.js
│   │   ├── cloudinary.js
│   │   ├── multer.js
│   │   └── catchAsync.js
│   ├── server.js               # Main server entry point
│   ├── package.json
│   ├── Dockerfile              # Docker image for backend
│   └── .env.example            # Environment template
│
├── frontend/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/         # Reusable React components
│   │   │   ├── header/
│   │   │   ├── footer/
│   │   │   ├── gig/
│   │   │   ├── hero/
│   │   │   ├── services/
│   │   │   └── ...
│   │   ├── pages/              # Page-level components
│   │   │   ├── home/
│   │   │   ├── detail/
│   │   │   ├── search/
│   │   │   ├── create/
│   │   │   └── special-gig-page/
│   │   ├── redux/              # Redux store & slices
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   ├── api/                # API integration
│   │   ├── utils/              # Utility functions
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/                 # Static assets
│   ├── Dockerfile              # Docker image for frontend
│   ├── nginx.conf              # Nginx configuration
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
│
├── nginx/                        # Nginx configuration
│   └── nginx.conf              # Default nginx config
│
├── docker-compose.yml          # Production environment
├── docker-compose.dev.yml      # Development environment
├── docker-compose.nginx.yml    # Nginx-based setup
├── DOCKER.md                   # Detailed Docker guide
└── README.md                   # This file
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB** (for local development without Docker) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

For Docker deployment:
- **Docker** (v20.10+) - [Download](https://www.docker.com/products/docker-desktop)
- **Docker Compose** (v2+) - Included with Docker Desktop

### Local Development Setup

#### 1. Clone the repository

```bash
git clone https://github.com/yourusername/fiverr-clone.git
cd fiverr-clone
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the development server
npm run dev
```

#### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:3000/api/v1`

### Environment Configuration

#### Backend `.env` file

```env
# JWT Configuration
API_SECRET_KEY=your_strong_api_secret_key_here
API_EXP=7d

# MongoDB Connection
DB_URL=mongodb://localhost:27017/fiverr-clone

# Application
PORT=3000

# Cloudinary (for image uploads)
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

# CORS
CORS_ORIGIN=http://localhost:5173
```

#### Frontend `.env` file

```env
VITE_API_URL=http://localhost:3000/api/v1
```

---

## 🐳 Docker Deployment

### Docker Overview

Docker containerizes your application, ensuring consistency across development, testing, and production environments. This project includes:

- **three docker-compose configurations** for different use cases
- **Multi-stage builds** for optimized image sizes
- **Health checks** for service monitoring
- **Volume persistence** for database data
- **Custom networking** for inter-container communication

### Production Deployment

#### 1. Build and Run with Docker Compose

```bash
# Clone repository
git clone https://github.com/yourusername/fiverr-clone.git
cd fiverr-clone

# Create .env file with production values
cp .env.example .env

# Edit .env and set:
# - API_SECRET_KEY: Strong JWT secret
# - DB_URL: MongoDB connection string (or use MongoDB service)
# - Cloudinary credentials
```

#### 2. Start Services

```bash
# Build images and start all services
docker compose up -d --build

# View logs
docker compose logs -f

# Stop services
docker compose down

# Remove volumes (WARNING: deletes database data)
docker compose down -v
```

#### 3. Access Services

```
Frontend:      http://localhost:5173
Backend API:   http://localhost:3000/api/v1
API Docs:      http://localhost:3000/api-docs
MongoDB:       localhost:27017
```

### Development Environment

For local development with hot-reload:

```bash
# Start development environment
docker compose -f docker-compose.dev.yml up --build

# View live logs
docker compose -f docker-compose.dev.yml logs -f

# Stop services
docker compose -f docker-compose.dev.yml down
```

**Development URLs:**
- Frontend (Vite HMR): `http://localhost:5173`
- Backend: `http://localhost:3000`
- API Docs: `http://localhost:3000/api-docs`

### Docker Compose Configuration

#### Overview of Services

```yaml
services:
  mongodb:      # Database (MongoDB 7)
  backend:      # Node.js/Express API (Port 3000)
  frontend:     # React/Vite (Port 5173)
```

#### File Structure

| File | Purpose |
|------|---------|
| `docker-compose.yml` | **Production setup** - Optimized images, health checks, proper networking |
| `docker-compose.dev.yml` | **Development setup** - Volume mounting for hot-reload, source mapping |
| `docker-compose.nginx.yml` | **Nginx proxy setup** - Nginx as reverse proxy for frontend and backend |

#### Key Features in `docker-compose.yml`

```yaml
# Health Checks
mongodb:
  healthcheck:
    test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
    interval: 10s
    timeout: 5s
    retries: 5

backend:
  depends_on:
    mongodb:
      condition: service_healthy  # Backend waits for healthy MongoDB
  healthcheck:
    test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", 
           "http://localhost:3000/api/v1/gigs/get-gigs"]

# Environment Variables
environment:
  NODE_ENV: production
  PORT: 3000
  DB_URL: mongodb://mongodb:27017/fiverr-clone  # Service name as hostname
  CORS_ORIGIN: http://localhost:5173

# Networking
networks:
  fiverr-network:
    driver: bridge     # Allows inter-container communication

# Volumes
volumes:
  mongodb_data:       # Persistent database storage
```

#### Build Arguments

```yaml
frontend:
  build:
    args:
      VITE_API_URL: "http://localhost:3000/api/v1"  # API endpoint for browser
```

### Dockerfile Details

#### Backend Dockerfile

```dockerfile
FROM node:20-alpine
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy source
COPY . .

# Expose port
EXPOSE 3000

# Run application
CMD ["node", "server.js"]
```

**Key Points:**
- Uses Alpine Linux for minimal image size (~150MB)
- `npm ci` for faster, more reliable builds
- `--omit=dev` excludes dev dependencies for production
- Health checks verify API connectivity

#### Frontend Dockerfile

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
ARG VITE_API_URL=http://localhost:3000/api/v1
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Stage 2: Production (Nginx)
FROM nginx:alpine AS runner
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
```

**Key Points:**
- **Multi-stage build** reduces final image size
- Build stage compiles React + Vite
- Production stage serves static files via Nginx (~20MB)
- Build arguments inject API URL into frontend

### Docker Commands Reference

```bash
# Build images
docker compose build

# Start services (foreground)
docker compose up

# Start services (background)
docker compose up -d

# View logs
docker compose logs
docker compose logs backend
docker compose logs -f frontend  # Continuous

# Stop services
docker compose stop

# Stop and remove containers
docker compose down

# Remove everything including volumes
docker compose down -v

# View running containers
docker compose ps

# Access container shell
docker exec -it fiverr-backend sh
docker exec -it fiverr-mongodb mongosh

# Rebuild specific service
docker compose up -d --build backend
```

### Troubleshooting Docker Issues

**Port Already in Use:**
```bash
# Change port in docker-compose.yml
# Or kill existing process
docker compose down
```

**Database Connection Failing:**
```bash
# Check if MongoDB is healthy
docker compose logs mongodb

# Check backend logs
docker compose logs backend
```

**Frontend API 404 Errors:**
```bash
# Verify VITE_API_URL environment variable
docker compose config | grep VITE_API_URL

# Check CORS configuration in backend
```

---

## 📚 API Documentation

The backend includes interactive Swagger API documentation:

- **URL**: `http://localhost:3000/api-docs`
- **Endpoints Documented**:
  - Authentication routes (`/api/v1/auth/*`)
  - User routes (`/api/v1/users/*`)
  - Gig routes (`/api/v1/gigs/*`)

### API Endpoints Summary

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout

#### Users
- `GET /users/:id` - Get user profile
- `PUT /users/:id` - Update user profile
- `GET /users/gigs/:id` - Get user's gigs

#### Gigs
- `GET /gigs/get-gigs` - List all gigs
- `GET /gigs/:id` - Get gig details
- `POST /gigs` - Create new gig
- `PUT /gigs/:id` - Update gig
- `DELETE /gigs/:id` - Delete gig
- `GET /gigs/search/*` - Search gigs

---

## 📸 Project Views

The `project-views` folder contains images and demos of the application:

| File | Description |
|------|-------------|
| ![Live Demo](./project-views/fiverr-clone.gif) | Animated demo of application features |
| ![Desktop View](./project-views/fiverr-clone-desktop.png) | Desktop view screenshot |
| ![Mobile View](./project-views/fiverr-clone-mobile.png) | Mobile view screenshot |

These showcase the responsive design and user interface across different devices.

---

## 🤝 Contributing

We welcome contributions from developers of all skill levels! This project is perfect for learning and improving your full-stack development skills.

### How to Contribute

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/fiverr-clone.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```

3. **Make your changes**
   - Follow existing code style and conventions
   - Write clear commit messages
   - Test your changes thoroughly

4. **Commit your changes**
   ```bash
   git commit -m 'feat: Add AmazingFeature'
   ```

5. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```

6. **Open a Pull Request**
   - Describe the changes clearly
   - Link any related issues
   - Include before/after screenshots if applicable

### Contribution Guidelines

- **Code Style**: Follow existing patterns in the codebase
- **Commits**: Use conventional commits (feat:, fix:, docs:, etc.)
- **Testing**: Test changes locally before submitting PR
- **Documentation**: Update README and comments for new features
- **Issues**: Check existing issues before creating new ones

### Areas for Contribution

We're looking for help with:
- ✨ New features (messaging system, reviews/ratings, payment integration)
- 🐛 Bug fixes and improvements
- 📖 Documentation enhancements
- 🎨 UI/UX improvements
- ♿ Accessibility improvements
- 🧪 Tests and test coverage
- 🚀 Performance optimizations

---

## 📄 License

This project is open source and available under the **ISC License**. 

---

## 🙏 Acknowledgments

This project was created for educational purposes to help developers learn full-stack web development concepts including:
- RESTful API design   
- Modern frontend frameworks
- Database management
- Docker containerization
- DevOps practices

---

## 📞 Support & Questions

- **Documentation**: Check [DOCKER.md](./DOCKER.md) for detailed Docker guide
- **Issues**: Open a GitHub issue for bugs or feature requests
- **Discussions**: Start a discussion for questions and ideas

---

## 🎓 Learning Resources

Recommended learning resources for technologies used in this project:

- [Express.js Official Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB University](https://learn.mongodb.com/)
- [Docker Official Documentation](https://docs.docker.com/)
- [Vite Guide](https://vitejs.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

<div align="center">

### Made with ❤️ for the developer community

**Frontend Development with Modern Tools** | **Backend API with Express** | **Database with MongoDB** | **Containerized with Docker**

If you found this project helpful, please give it a ⭐ on GitHub!

</div>
