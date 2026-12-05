# SEEDTOSELL — From Seed to Secure Income

SEEDTOSELL is a Round 1 static frontend prototype for agricultural financing, crop listing, and transparent settlement in Bangladesh.

## Problem & Proposed Solution
Smallholder farmers in Bangladesh often face cultivation financing gaps and limited market visibility before harvest, while lenders and buyers need clear crop, loan, and settlement records.

SEEDTOSELL presents a three-portal frontend experience:
- **Farmer Portal (`/farmer`):** Bangla-first farmer flow for profile, loan requests and installment tracking, crop registration/progress/verification, buyer orders and settlement breakdown, disaster alerts, and an illustrative Bangla assistant view.
- **Bank & NGO Portal (`/bank`):** Illustrative lender/NGO flow for dashboard overview, farmer directory, loan review, verification, installments, transactions, risk indicators, and reports.
- **Buyer Portal (`/buyer`):** Marketplace browsing, search, filters, sorting, crop details, order/advance demo flow, and delivery/settlement views.

## Round 1 Scope, AI & SDG Alignment
- **Frontend-Only Prototype:** Built strictly as a Round 1 frontend prototype. There is no live backend server, database, external API, or live AI/ML model inference.
- **AI Disclosure:** Any AI-related views, scores, recommendations, or assistant features in the prototype are static/illustrative simulations using local mock data—not operational AI.
- **UN SDG Alignment:** Conceptually aligned with UN SDG 2 (Zero Hunger) and UN SDG 8 (Decent Work and Economic Growth), with no real-world impact statistics claimed.

## Technology Stack & Commands
- **Stack:** React, React DOM, React Router DOM, TypeScript, Vite, Tailwind CSS (`@tailwindcss/vite`), Oxlint, and Google Fonts (`Hind Siliguri`, `Inter`).

Install dependencies:
```bash
npm install