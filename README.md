# SFT6311 Medical Booking App

React + Vite medical booking web app built for course SFT6311.

## Features
- Multi-page routing with React Router (`/`, `/catalog`, `/users`, `/favorites`, `/register`, `/patterns`, `/doctors/:id`, `404`)
- Protected routes (`ProtectedRoute`)
- Debounced search, filtering, and sorting
- Favorites & cart state with Context API and `localStorage`
- Form validation and toast notifications

## Run Locally
```bash
npm install
npm run dev
npm run lint
npm run build