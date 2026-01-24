# 🚄 Train Journey Planner

A modern, responsive train journey search application built with **Vue 3**, **Vite**, and **Vuetify 3**. This project allows users to search and filter train journeys from a dataset based on origin, destination, travel date, and changeover preferences.

## 🚀 Tech Stack

- **Framework:** [Vue 3](https://vuejs.org/) (Composition API with `<script setup>`)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **UI Library:** [Vuetify 3](https://vuetifyjs.com/) (utilizing Labs for `VDateInput`)
- **Testing:** [Vitest](https://vitest.dev/) & [Vue Test Utils](https://test-utils.vuejs.org/)
- **Language:** TypeScript

---

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pfasang/sb-challenge.git
   cd sb-challenge
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Run unit tests:**
   ```bash
   npm run test
   ```

## 🛠️ Data Requirements
The application processes journey data from a local JSON source (`@/assets/journeys.json`).

### Sample Valid Data
To return multiple results during a search, use the following criteria in the form:

* From: London Euston

* To: Manchester Piccadilly

* Date: 26.01.2026