# DealJosh v2 Mission Profile

## 🎯 The Goal
A high-performance "Thin Client" (React) + "Power Backend" (Go).
Mission: Empowering local commerce with zero-friction entry.

## 🏗️ Architecture
- **Frontend:** React + Vite + Tailwind v3 (Stable). Minimal logic.
- **Backend:** Go + Gorilla Mux. High-speed, stateless business logic.
- **Data Contract:** JSON over REST.

## 🌍 Multi-Language Strategy (Core Requirement)
- **Standard:** Every string in the UI must be localized.
- **Frontend:** Use `react-i18next` for instant language switching (English, Hindi, etc.).
- **Backend:** Support language headers to return error messages/data in the user's locale.
- **Scale:** The system must handle non-Latin character sets (UTF-8) across all database fields.

## 👭 The "Sister/Brother" Logic
The system must detect if a Mobile Number belongs to a "Multi-Store Owner" 
(e.g., Sister owning a Boutique and Brother's Bakery) and offer a 
Store Selection screen (Step 2) before entering the Dashboard.

## 📈 Non-Functional Requirements
- **Performance:** < 100ms API response times.
- **Budget:** Horizontal scaling on low-cost compute.
- **Maintenance:** Clean code with specific, isolated responsibilities.