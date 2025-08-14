# Fabled Fig Event Rentals - Replit Configuration

## Overview

This is a full-stack web application for Fabled Fig Event Rentals, an event rental company serving the Austin, Texas area. The application features an elegant, modern website with forest/leafy design aesthetics using deep greens, warm golds, and cream accents. The site showcases event rentals, provides company information, and includes functionality for instant online pricing quotes.

The application is built as a monorepo with separate client and server directories, sharing common schema definitions through a shared folder. It's designed to be a high-end, responsive website that serves as both a marketing platform and a business tool for the rental company.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight React router)
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Component Library**: Shadcn/ui components built on Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation through @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Build**: esbuild for production bundling
- **Architecture Pattern**: RESTful API with /api prefix for all routes

### Database & ORM
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Database**: PostgreSQL (configured for Neon Database via @neondatabase/serverless)
- **Schema**: Shared TypeScript schema definitions with Zod validation
- **Session Storage**: connect-pg-simple for PostgreSQL session storage

### Development Setup
- **Monorepo Structure**: Client, server, and shared code in separate directories
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Hot Reloading**: Vite HMR for frontend, tsx watch mode for backend
- **Type Safety**: Strict TypeScript configuration across all packages

### UI/UX Design System
- **Design Theme**: Forest/leafy aesthetic with custom CSS variables
- **Typography**: Inter for body text, Playfair Display for headings
- **Color Palette**: Deep greens, warm golds, and cream accents
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Variants**: Class Variance Authority for component styling

### Key Features
- **Quote System**: Interactive modal for instant online pricing (placeholder implementation)
- **Navigation**: Smooth scrolling single-page application with section anchors
- **Contact Forms**: React Hook Form integration with validation
- **Image Handling**: Placeholder system for easy content replacement
- **SEO Optimization**: Meta tags, Open Graph, and semantic HTML structure

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection for Neon
- **drizzle-orm** & **drizzle-kit**: Type-safe ORM and migration tool
- **express**: Node.js web framework
- **vite**: Frontend build tool and development server
- **react** & **react-dom**: UI framework

### UI Component Libraries
- **@radix-ui/***: Headless UI primitives (dialogs, forms, navigation, etc.)
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight React routing
- **tailwindcss**: Utility-first CSS framework

### Development Tools
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler
- **@replit/vite-plugin-runtime-error-modal**: Error handling in Replit environment
- **@replit/vite-plugin-cartographer**: Development tooling for Replit

### Utility Libraries
- **zod**: Schema validation
- **date-fns**: Date manipulation
- **clsx** & **tailwind-merge**: Conditional CSS class handling
- **class-variance-authority**: Component variant management
- **cmdk**: Command palette functionality
- **embla-carousel-react**: Carousel/slider components

### Form Handling
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers

The application is configured to run in Replit with specific plugins for development experience and error handling. The database configuration expects a DATABASE_URL environment variable for PostgreSQL connection.