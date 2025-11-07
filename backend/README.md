# Monster Energy Catalog - Backend API

Backend REST API for Monster Energy product catalog application.

## Features

- RESTful API architecture
- TypeScript for type safety
- Express.js framework
- Zod for request validation
- In-memory data storage (no database)
- CORS enabled for frontend integration
- Comprehensive error handling
- Health check endpoint

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

## Development

```bash
npm run dev
```

Server will start on http://localhost:3000

## Build

```bash
npm run build
```

## Production

```bash
npm start
```

## Testing

```bash
npm test
```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### API v1
Base URL: `/api/v1`

#### External Routes (Public)
- `/api/v1/external/*` - Public endpoints

#### Internal Routes (Authenticated)
- `/api/v1/internal/*` - Protected endpoints

## Project Structure

```
src/
├── api/              # API controllers
├── config/           # Configuration
├── constants/        # Application constants
├── middleware/       # Express middleware
├── routes/           # Route definitions
├── services/         # Business logic
├── types/            # TypeScript types
├── utils/            # Utility functions
└── server.ts         # Application entry point
```

## Code Standards

- ESLint for code quality
- 2-space indentation
- Single quotes for strings
- Semicolons required
- Max line length: 120 characters

## License

ISC
