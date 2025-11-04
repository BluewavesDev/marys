# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application using the App Router architecture, built with TypeScript, React 19, and Tailwind CSS 4. The project uses framer-motion for animations and lucide-react for icons.

## Development Commands

### Running the Development Server
```bash
npm run dev
```
The application runs on http://localhost:3000 by default. Changes to files will trigger hot-reload.

### Building for Production
```bash
npm run build
```
Creates an optimized production build in the `.next` directory.

### Running Production Build
```bash
npm start
```
Starts the production server. Must run `npm run build` first.

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality. The project uses Next.js ESLint configuration with both core-web-vitals and TypeScript rules.

## Architecture

### App Router Structure
- Uses Next.js App Router (`app/` directory)
- [app/layout.tsx](app/layout.tsx): Root layout with Geist font configuration and global CSS
- [app/page.tsx](app/page.tsx): Home page component
- [app/globals.css](app/globals.css): Global styles importing Tailwind CSS

### TypeScript Configuration
- Path alias `@/*` maps to the root directory (e.g., `@/app/layout.tsx`)
- Target: ES2017
- JSX mode: `react-jsx` (React 19 automatic JSX runtime)
- Module resolution: bundler

### Styling
- Tailwind CSS 4 configured via PostCSS plugin (`@tailwindcss/postcss`)
- Global styles imported in [app/globals.css](app/globals.css)
- Dark mode support using `dark:` prefix classes
- Geist and Geist Mono fonts loaded via `next/font/google`

### Key Dependencies
- **framer-motion**: For animations and transitions
- **lucide-react**: Icon library
- **React 19**: Latest React with improved performance
- **Tailwind CSS 4**: Latest Tailwind via PostCSS plugin

## File Organization
- Place all route components in the `app/` directory following Next.js App Router conventions
- Server components are the default; use `"use client"` directive for client components
- Co-locate related components, utilities, or hooks with their routes, or create shared directories as needed
