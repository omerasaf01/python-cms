# Python CMS

A modern, full-stack Content Management System built with Python and Next.js. This project provides a complete blogging and content management platform with user authentication, comment system, and content creation capabilities.

> ⚠️ **Note:** This project is currently under development. Features and documentation are subject to change. Some functionalities may not be fully implemented yet.

## Overview

Python CMS is a scalable content management platform designed for bloggers and content creators. It features a responsive Next.js frontend with TypeScript, a modular Python backend architecture, and a microservices-based infrastructure for handling different aspects of the application.

## Technology Stack

### Frontend
- **Next.js 14** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **pnpm** - Fast, disk space-efficient package manager

### Backend
- **Python 3.9+** - Core programming language
- **FastAPI** - Modern, fast web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **Alembic** - Lightweight database migration tool
- **PostgreSQL** - Primary database

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Project Structure

```
python-cms/
├── frontend/                 # Next.js application
│   ├── app/                 # App router and pages
│   ├── components/          # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── public/             # Static assets
│
└── services/               # Microservices
    ├── auth/              # Authentication service
    ├── users/             # User management service
    ├── comments/          # Comments service
    └── content/           # Content management service
```

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Python 3.9+ (for local backend development)
- PostgreSQL 13+ (optional, if running services locally)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd python-cms
   ```

2. **Using Docker Compose (Recommended)**
   ```bash
   docker-compose up -d
   ```

   This will start all services and the frontend application. The services will be available on:
   - Frontend: http://localhost:3000
   - Auth Service: http://localhost:8001
   - Users Service: http://localhost:8002
   - Comments Service: http://localhost:8003
   - Content Service: http://localhost:8004

3. **Local Development Setup**

   **Frontend:**
   ```bash
   cd frontend
   pnpm install
   pnpm dev
   ```

   **Backend Services:**
   ```bash
   cd services/users
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

## Features

- **User Authentication** - Secure registration and login
- **Blog Creation & Management** - Create, edit, and publish blog posts
- **Comment System** - Readers can comment on posts
- **User Profiles** - Customizable user profiles with avatars
- **Content Editor** - Rich text editor for creating posts
- **Responsive Design** - Mobile-friendly interface
- **Search Functionality** - Find posts and content easily
- **Related Posts** - Discover similar content

## API Documentation

Each service exposes RESTful APIs:

- **Auth Service** - User registration, login, token management
- **Users Service** - User profile management, user data
- **Comments Service** - Post and retrieve comments
- **Content Service** - CRUD operations for blog posts

For detailed API documentation, visit the service's `/docs` endpoint when running via Docker Compose.

## Database Migrations

The project uses Alembic for database schema management. To run migrations:

```bash
cd services/<service-name>
alembic upgrade head
```

## Development

### Frontend Development
The frontend uses Next.js 14 with App Router. All pages and routes are defined in the `app/` directory.

```bash
cd frontend
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm lint     # Run ESLint
```

### Backend Development
Backend services use FastAPI. Each service is independent and can be developed separately.

```bash
cd services/<service-name>
source .venv/bin/activate
uvicorn main:app --reload --port 8001
```

## Configuration

Environment variables are managed through:
- `.env` files at the root and service levels
- Docker Compose environment configuration
- Service-specific configuration files

## Contributing

Contributions are welcome! To contribute:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

Please ensure your code follows the project's style guidelines and includes appropriate tests.

## Troubleshooting

**Services won't start:**
- Ensure Docker and Docker Compose are installed and running
- Check if ports 3000, 8001-8004 are available
- Review docker-compose logs: `docker-compose logs -f`

**Database connection errors:**
- Verify PostgreSQL is running in Docker
- Check database credentials in environment configuration
- Ensure migrations have been run

**Frontend won't load:**
- Clear node_modules: `rm -rf frontend/node_modules pnpm-lock.yaml`
- Reinstall dependencies: `pnpm install`
- Check that the API services are running

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues, feature requests, or questions, please open an issue on the repository.

---

**Last Updated:** March 2026
