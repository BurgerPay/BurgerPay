# BurgerPay - Cryptocurrency Payment Application

## Overview
BurgerPay is a cryptocurrency digital bank offering a complete crypto-native financial ecosystem. It integrates traditional banking features with cryptocurrency management, including multi-currency support (BTC, ETH, SOL, USDT, BURGER), virtual payment cards (BurgerCard), real-world payment integration like PIX, simulated transactions, QR code generation, and a unique Burger ID system. The platform targets crypto-native users seeking a Revolut-style banking experience with lower fees and a BURGER token ecosystem.

## User Preferences
- Preferred communication style: Simple, everyday language.
- Bitcoin send networks: Only Bitcoin Network (on-chain) and Lightning Network - removed Liquid Network per user feedback for simplicity
- Deposit system: Only on-chain Bitcoin Network makes sense for deposits
- Lightning Network: Ideal for both sends and deposits, perfect for small/fast payments
- Design approach: Strongly prefers original designs with minor incremental improvements only. Dislikes major design overhauls - wants larger fields and better organization but NOT complete redesigns of existing layouts.
- Settings interface: Prefers vertical list layout over grid layouts. Fields should be larger with better spacing but maintain original visual structure.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (custom cyberpunk theme), Radix UI, shadcn/ui
- **State Management**: TanStack Query
- **Routing**: Wouter
- **Form Handling**: React Hook Form with Zod validation
- **Performance**: Lazy loading, code splitting, memoization, image optimization, custom SVG icons, React Suspense fixes with `startTransition`.
- **UI/UX Decisions**: Modern minimalist interface, Apple Card-inspired virtual cards, glassmorphism design, orange accent theming, mobile-first responsive design with global swipe navigation, consistent component architecture, Lucide React iconography. Emphasis on clear visual hierarchy, reduced cognitive load, and intuitive navigation. Tech/clean design system with orange/black/gray color palette. Balance privacy default to hidden. Hierarchical text sizing.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM, hosted on Neon Database (serverless)
- **API Design**: RESTful API with JSON responses
- **Session Management**: Express sessions with PostgreSQL storage
- **System Design Choices**: Monorepo structure, end-to-end type safety, scalable PostgreSQL, reusable UI components, robust error handling and logging.

### Core Features & Specifications
- **Multi-Currency Digital Accounts**: BRL/USD/EUR via Banking-as-a-Service, native crypto wallets (BTC, ETH, SOL, USDT, XRP), seamless crypto ↔ fiat conversion, PIX integration.
- **Virtual Cards (BurgerCard)**: Apple Card-inspired with balance, controls, and usage statistics.
- **Cryptocurrency Detail Screens**: Balance, deposit, send, withdraw, convert, network selection, QR codes, transaction history.
- **Currency Conversion**: De/Para selection, real-time rate simulation, fee preview.
- **Burger ID Profile**: User profile management, unique Burger ID QR code.
- **Real Bitcoin Integration**: Functional Bitcoin APIs for address generation, network status, fees, validation, deposit monitoring, including Lightning Network.
- **Real Transfers System**: Secure verification, real crypto withdrawals (BTC, ETH, BNB, USDT, SOL).
- **KYC System**: 4-step onboarding (personal, address/documents, financial, compliance) with backend validation simulation.
- **PIX Integration**: Complete PIX payment system with crypto-to-fiat conversion via withdrawal flow, authentic Banco Central PIX symbol.
- **Application Structure**: Three pathways: BurgerPay App, Admin Panel, Client Demo.
- **OAuth System**: Simplified OAuth simulation for Google and Apple (demo).
- **Internationalization**: Multi-language support with culturally appropriate translations.
- **Navigation System**: Context-aware navigation, dashboard-centric, dual-origin deposit navigation, AI-powered navigation with real-time intent detection and voice navigation.
- **Security**: Production-grade infrastructure: bcrypt hashing, rate limiting, Helmet.js, CORS, input validation, 2FA (TOTP) with backup codes, audit/monitoring.
- **Push Notifications**: Simple, minimalist notification system with backend infrastructure and service worker support.
- **User Onboarding**: Automatic tutorial launch for new users, unified tutorial experience.
- **Burger Network P2P Transfer System**: Instant P2P transfers between BurgerPay users via Burger ID, multi-token support.

## External Dependencies

### Frontend Dependencies
- **UI Library**: Radix UI
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Animations**: Class Variance Authority

### Backend Dependencies
- **Database Hosting**: Neon Database (serverless PostgreSQL)
- **ORM**: Drizzle ORM
- **Session Storage**: connect-pg-simple
- **Validation**: Zod
- **SMS Service**: MessageBird
- **Crypto Exchange API**: Binance API
- **Real-time Data**: CoinGecko API

## Recent Implementation Updates

**Premium Config Tab Design (August 2025):**
- Complete redesign of Configuration tab following tech/dark theme patterns
- Grid-based layout (2x2) for main configuration options with premium styling
- Gradient backgrounds with subtle glow effects on hover
- Consistent color scheme: black/zinc base with orange accent highlights
- Enhanced visual hierarchy: larger icons, better spacing, premium borders
- Reorganized sections: moved "Ocultar Saldo" to Home tab where it belongs logically
- Action buttons with color-coded themes: green (support), blue (about), red (logout)
- Professional banking app aesthetic matching existing design system
- User feedback: "melhorou mas ainda pode ser melhor" - continuously iterating design

**Send On-Chain Bitcoin Flow (August 2025):**
- Complete Bitcoin send flow with simplified network selection and address validation
- SendBitcoinNetworks page: Only Bitcoin Network (on-chain) and Lightning Network options
- SendBitcoinAddress page: Address validation, QR scanner, contact selection
- Real-time Bitcoin address validation for Bitcoin and Lightning networks
- Proper startTransition usage to prevent React suspense errors
- Lightning Network support for instant micro-payments
- Enhanced security tips: deposits only use Bitcoin Network, Lightning for quick payments
- Tech design system consistency across all send pages
- User preference: Simplified to only essential networks (removed Liquid Network)