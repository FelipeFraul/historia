# Educational Story Generator Application

## Overview

This is an educational web application designed for children aged 8-12 that transforms any topic into an engaging, personalized story followed by comprehension questions. The app uses AI (Groq) to generate age-appropriate narratives across 9 different literary genres, creating an interactive learning experience that combines storytelling with educational assessment.

**Core Purpose**: Transform user-provided themes into educational stories with learning outcomes and comprehension questions.

**Target Audience**: Children aged 8-12 years, with personalized content based on reading level and interests.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component Library**: shadcn/ui built on Radix UI primitives
- Provides accessible, customizable components
- Styled with Tailwind CSS
- Supports both light and dark modes
- Custom design system with playful educational theme

**State Management**: 
- TanStack Query (React Query) for server state management
- Local React state for UI interactions
- No global state management library (Redux, Zustand) - relies on React Query's caching

**Routing**: Wouter for lightweight client-side routing
- Simple route structure: landing page vs authenticated home page
- Routes determined by authentication state

**Design System**:
- Custom color palette with genre-specific themes (adventure, fantasy, sci-fi, mystery, comedy, fable, realism, fairytale, manga)
- Typography: Fredoka for headings (playful), Nunito for body text (readable)
- Educational-focused design inspired by Duolingo and Khan Academy Kids
- Portuguese language interface

### Backend Architecture

**Framework**: Express.js with TypeScript
- RESTful API design
- Server-side rendering setup for production builds
- Development mode uses Vite middleware for HMR

**API Structure**:
- `/api/auth/*` - Authentication endpoints (Replit Auth integration)
- `/api/onboarding` - User preferences and child profile management
- `/api/stories` - Story generation and retrieval
- `/api/stories/:id/rating` - Story rating updates

**Authentication**: Replit Auth (OpenID Connect)
- Passport.js strategy integration
- Session-based authentication
- PostgreSQL session store
- Automatic user creation/update on login

**AI Integration**: Groq SDK for story generation
- Generates stories based on theme, genre, reading level, and age
- Produces structured output: story content, learning summary, and 10 questions
- Implements prompt engineering for age-appropriate content

### Data Storage Solutions

**Database**: PostgreSQL via Neon serverless
- Drizzle ORM for type-safe database operations
- Connection pooling with `@neondatabase/serverless`

**Schema Design**:

1. **sessions** - Express session storage (required for authentication)
   - sid (primary key), sess (JSON), expire (timestamp)

2. **users** - User profiles from Replit Auth
   - id, email, firstName, lastName, profileImageUrl
   - Timestamps for creation and updates

3. **onboarding** - Child profile and parent information
   - userId (foreign key to users)
   - childName (required), childEmail (optional), age (optional, 0-16), readingLevel (required)
   - fatherName (optional), motherName (optional), fatherEmail (optional), motherEmail (optional)
   - At least one parent email required for progress notifications
   - Stores personalization data for story generation

4. **stories** - Generated story content
   - userId (foreign key to users)
   - theme, genre, story, learning, questions (JSON array)
   - rating (user feedback)
   - Timestamps for creation

**Database Operations**:
- CRUD operations abstracted in storage layer (`server/storage.ts`)
- Uses Drizzle ORM with type-safe queries
- Supports upsert operations for user management

### Authentication and Authorization

**Provider**: Replit Auth (OpenID Connect standard)
- Environment variables: `REPL_ID`, `ISSUER_URL`, `SESSION_SECRET`
- Auto-discovery of OIDC configuration
- Session TTL: 1 week

**Session Management**:
- PostgreSQL-backed sessions via `connect-pg-simple`
- HTTP-only, secure cookies
- Session data includes user claims from OIDC

**Authorization Pattern**:
- `isAuthenticated` middleware protects all API routes
- User ID extracted from session claims (`req.user.claims.sub`)
- Row-level authorization: users can only access their own stories and onboarding data

**Security Considerations**:
- CSRF protection through same-site cookies
- No API keys or tokens exposed to client
- Database credentials in environment variables only

## External Dependencies

### Third-Party APIs

1. **Groq AI API**
   - Purpose: Generate educational stories based on user input
   - Authentication: API key in environment variable `GROQ_API_KEY`
   - Model: Llama-based language model
   - Rate limiting: Handled by Groq service
   - Error handling: Try-catch with user-friendly error messages

2. **Replit Auth**
   - Purpose: User authentication and identity management
   - Authentication: OIDC with automatic client credentials
   - Configuration: Auto-discovery from `ISSUER_URL`
   - Session integration: OpenID Client Passport strategy

### Database Service

**Neon PostgreSQL**:
- Serverless PostgreSQL platform
- WebSocket connections for serverless environments
- Connection string in `DATABASE_URL` environment variable
- Schema managed via Drizzle Kit migrations

### UI Component Dependencies

**Radix UI Primitives**:
- Accessible component primitives (accordion, dialog, dropdown, etc.)
- Unstyled base components for shadcn/ui
- Handles keyboard navigation, ARIA attributes, focus management

**Supporting Libraries**:
- `class-variance-authority` - Component variant styling
- `tailwind-merge` / `clsx` - Conditional CSS class handling
- `lucide-react` - Icon system
- `date-fns` - Date formatting and manipulation
- `react-hook-form` + `zod` - Form handling and validation

### Development Tools

**Replit-Specific Plugins**:
- `@replit/vite-plugin-runtime-error-modal` - Development error overlay
- `@replit/vite-plugin-cartographer` - Project mapping
- `@replit/vite-plugin-dev-banner` - Development mode indicator

**Build Tools**:
- Vite for frontend bundling and development server
- esbuild for backend bundling
- TypeScript compiler for type checking
- Drizzle Kit for database migrations

### Environment Variables Required

```
DATABASE_URL=<Neon PostgreSQL connection string>
GROQ_API_KEY=<Groq AI API key>
SESSION_SECRET=<Random secret for session encryption>
REPL_ID=<Replit project identifier>
ISSUER_URL=<OIDC issuer URL, defaults to https://replit.com/oidc>
REPLIT_DOMAINS=<Allowed domains for OIDC redirect>
```