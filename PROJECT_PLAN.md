# Charm & Hearth — Storefront Project Plan

## Tech Stack
- **Frontend**: React + TypeScript (Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router Dom
- **State Management**: React Context (for Cart)
- **Deployment**: Custom sandbox environment

## Brand Integration
- **Colors**: Hearth Warmth, Creamy Base, Charcoal Comfort, etc. (configured in Tailwind)
- **Typography**: Playfair Display (Serif), Nunito (Sans), Inter (Sans)
- **UI Vibes**: Soft shadows, rounded corners (12px-16px), cottagecore-meets-modern aesthetic.

## Architecture
- `src/components`: UI components (Navbar, Footer, ProductCard, Cart, etc.)
- `src/pages`: Main view components
- `src/data`: Mock data and asset references
- `src/types`: TypeScript interfaces
- `src/hooks`: Custom logic (e.g., `useCart`)

## Roadmap
1. [x] Project Scaffolding
2. [x] Brand Identity Integration (Tailwind config, Fonts)
3. [x] Basic Layout (Navbar, Footer)
4. [x] Mock Product Data
5. [x] Homepage Hero & Featured Products
6. [ ] Product Detail Pages (Waiting for full product data)
7. [ ] Cart Functionality
8. [ ] Checkout Integration (Stripe Simulation)
9. [ ] Brand Asset Finalization (Waiting for Creative Designer)

## Decision: Custom vs Platform
We have chosen a **Custom React/Tailwind** solution for the following reasons:
1. **Design Control**: Complete freedom to implement the specific aesthetic requested in the brand guide.
2. **Performance**: Lightweight and fast, avoiding the bloat of some Shopify apps.
3. **Environment**: Better suited for the current sandbox development workflow.
4. **Extensibility**: Easy to integrate with any custom backend or dropshipping API later.
