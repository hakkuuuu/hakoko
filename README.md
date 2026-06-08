# Hakoko - Modern E-Commerce Platform

Welcome to **Hakoko**, an e-commerce platform built with modern web technologies. Hakoko provides a complete shopping experience with features like add-to-cart functionality, secure checkout, and AI-powered enhancements powered by an intelligent agent kit.

## Overview

Hakoko is a full-stack e-commerce platform designed to provide merchants with a robust, scalable, and user-friendly solution for selling products online. It combines a powerful frontend with a headless CMS backend, integrated payment processing, and advanced AI capabilities for enhanced user experiences.

## Key Features

- **Shopping Cart Management** - Seamless add-to-cart and cart management
- **Secure Checkout** - Integrated Stripe payment processing
- **Authentication** - Clerk Auth integration with Agent KIT support
- **AI Integration** - Vercel AI powered features through Getway API
- **Modern UI/UX** - Beautiful, responsive interface with Shadcn components
- **Fully Customizable** - Tailored admin and studio capabilities
- **Webhooks** - Real-time event handling and integrations
- **Headless CMS** - Sanity backend for flexible content management

## Tech Stack

### Frontend & Framework

- **Next.js 16** - React framework for production
- **React 19** - Modern UI library
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Shadcn** - UI components

### Backend & Data

- **Sanity** - Headless CMS backend
- **App SDK** - Custom Admin and Studio backend
- **Webhooks** - Event-driven architecture

### Features & Services

- **Stripe** - Payment processing and checkout
- **Clerk Auth** - Authentication with Agent KIT
- **Vercel AI** - AI capabilities via Getway API key
- **Zustand** - Lightweight state management

### Development Tools

- **Biome** - Code quality and formatting

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager
- Sanity account
- Stripe account
- Clerk account

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd hakoko

# Install dependencies
npm install
```

### Configuration

1. Create environment variables file `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
STRIPE_PUBLIC_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
VERCEL_AI_API_KEY=your_api_key
```

### Running the Project

```bash
# Development
npm run dev

# Production build
npm run build
npm start

# Code quality check
npm run lint
```

## Project Structure

```
├── app
│   ├── (admin)
│   ├── (app)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── studio
│   │   └── [[...tool]]
│   │       └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── globals.d.ts
│   └── layout.tsx
├── components
│   └── ui
├── lib
│   └── utils.ts
├── public
├── sanity
│   ├── lib
│   ├── queries
│   ├── schemaTypes
│   ├── env.ts
│   └── structure.ts
├── .gitignore
├── README.md
├── biome.json
├── components.json
├── css.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── proxy.ts
├── sample-data.ndjson
├── sanity.cli.ts
├── sanity.config.ts
└── tsconfig.json
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.
