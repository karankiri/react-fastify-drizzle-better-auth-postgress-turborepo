# Full-Stack Template

A modern full-stack template built with React, Fastify, Drizzle ORM, Better Auth, and PostgreSQL in a Turborepo monorepo structure.

## 🚀 Tech Stack

### Frontend (`apps/web`)
- **React 19** - Latest React with modern features
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type safety and developer experience
- **TanStack Router** - Type-safe routing solution
- **TanStack Query** - Powerful data synchronization
- **shadcn/ui** - Beautiful and accessible UI components
- **Tailwind CSS** - Utility-first CSS framework

### Backend (`apps/api`)
- **Fastify** - Fast and low overhead web framework
- **Better Auth** - Modern authentication solution
- **TypeScript** - Full type safety
- **Zod** - Schema validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection
- **Swagger** - API documentation

### Database (`packages/database`)
- **Drizzle ORM** - Type-safe SQL toolkit
- **PostgreSQL** - Reliable relational database
- **Better Auth Schemas** - Pre-built authentication tables

### DevOps & Infrastructure
- **Turborepo** - High-performance build system
- **Docker** - Containerization
- **GitHub Actions** - CI/CD pipelines
- **pnpm** - Fast, disk space efficient package manager

## 📦 Project Structure

```
├── apps/
│   ├── api/                 # Fastify backend API
│   └── web/                 # React frontend application
├── packages/
│   └── database/            # Shared Drizzle database package
├── .github/workflows/       # GitHub Actions CI/CD
├── docker-compose.yml       # Local development services
├── Dockerfile              # Production container
└── turbo.json              # Turborepo configuration
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 22+
- pnpm 10.15.1+
- Docker & Docker Compose

### 1. Clone and Install

```bash
git clone <your-repo>
cd react-fastify-drizzle-better-auth-postgress-turborepo
pnpm install
```

### 2. Environment Setup

```bash
# Copy environment file
cp .env.example .env

# Edit .env with your configuration
# Make sure to set BETTER_AUTH_SECRET to a secure 32+ character string
```

### 3. Start PostgreSQL

```bash
# Start PostgreSQL with Docker
pnpm run db:up

# Optional: Start PgAdmin for database management
pnpm run pgadmin:up
```

### 4. Database Setup

```bash
# Generate migrations
pnpm run db:generate

# Push schema to database
pnpm run db:push
```

### 5. Start Development

```bash
# Start all applications in development mode
pnpm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- API Documentation: http://localhost:3000/docs
- PgAdmin (if started): http://localhost:8080

## 🛠️ Available Scripts

### Root Level Commands

```bash
# Development
pnpm run dev              # Start all apps in development
pnpm run build            # Build all applications
pnpm run lint             # Lint all packages
pnpm run type-check       # Type check all packages

# Database
pnpm run db:generate      # Generate database migrations
pnpm run db:push          # Push schema to database
pnpm run db:migrate       # Run migrations

# Docker Services
pnpm run db:up            # Start PostgreSQL
pnpm run db:down          # Stop all services
pnpm run services:up      # Start all services (DB + PgAdmin)
pnpm run pgadmin:up       # Start PgAdmin
```

### Application-Specific Commands

```bash
# Frontend (apps/web)
cd apps/web
pnpm run dev              # Start Vite dev server
pnpm run build            # Build for production
pnpm run preview          # Preview production build

# Backend (apps/api)
cd apps/api
pnpm run dev              # Start API in development
pnpm run build            # Build for production
pnpm run start            # Start production server

# Database (packages/database)
cd packages/database
pnpm run db:studio        # Open Drizzle Studio
pnpm run db:generate      # Generate migrations
```

## 🔐 Authentication

This template uses Better Auth with email/password authentication and optional OAuth providers.

### Configured Providers
- Email/Password (enabled by default)
- GitHub OAuth (configure in `.env`)

### Database Tables
Better Auth automatically creates these tables:
- `user` - User accounts
- `session` - User sessions
- `account` - OAuth accounts
- `verification` - Email verification tokens

## 🚢 Deployment

### Docker Deployment

```bash
# Build production images
docker build -t fullstack-app .

# Run with Docker Compose (production)
docker-compose -f docker-compose.prod.yml up
```

### Environment Variables for Production

```env
DATABASE_URL=postgresql://user:password@host:port/database
BETTER_AUTH_SECRET=your-secure-secret-key-32-chars-minimum
BETTER_AUTH_URL=https://your-domain.com
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

## 📝 API Documentation

API documentation is automatically generated using Fastify Swagger:
- Development: http://localhost:3000/docs
- Production: https://your-api-domain.com/docs

## 🧪 Testing

```bash
# Run tests (when implemented)
pnpm test
```

## 🔧 Configuration

### Adding New shadcn/ui Components

```bash
cd apps/web
npx shadcn@latest add [component-name]
```

### Database Schema Changes

```bash
# 1. Modify schema in packages/database/src/schema/
# 2. Generate migration
pnpm run db:generate
# 3. Apply migration
pnpm run db:push
```

### Adding New Routes

Frontend routes go in `apps/web/src/routes/`
Backend routes go in `apps/api/src/routes/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Links

- [TanStack Router](https://tanstack.com/router)
- [TanStack Query](https://tanstack.com/query)
- [Better Auth](https://www.better-auth.com/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Fastify](https://www.fastify.io/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Turborepo](https://turbo.build/)