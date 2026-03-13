# 🍃 GreenSteps – Full Web App

A gamified eco-action tracker with an AI Copilot chatbot. Built with React + Vite.

## Features
- **Dashboard** – Eco points, streaks, CO₂ saved, weekly chart, badges, global impact
- **Track** – Log 12 eco actions across 5 categories (Transport, Energy, Waste, Water, Lifestyle)
- **Games** – 4 playable mini-games: Waste Sorter, Ocean Cleanup, Energy Saver, Eco City Builder
- **Leaderboard** – Ranked community board with your position highlighted
- **Tips** – Climate tips filterable by category
- **Profile** – Full profile with badges, activity history, level progress
- **AI Copilot** – Powered by Claude AI, gives personalized eco advice

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

### 3. Build for production
```bash
npm run build
```

## AI Copilot Setup

The AI Copilot uses the Anthropic Claude API. To enable it:

1. Get your API key from https://console.anthropic.com
2. The app calls the API directly from the browser (uses `claude-sonnet-4-20250514`)

> ⚠️ For production, move API calls to a backend server to keep your key secure.

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state (user, actions, badges, levels)
├── components/
│   ├── Navbar.jsx / .css    # Top navigation bar
│   └── AICopilot.jsx / .css # Floating AI chat assistant
├── pages/
│   ├── Landing.jsx / .css   # Public landing page
│   ├── Auth.jsx / .css      # Login + Signup
│   ├── Dashboard.jsx / .css # Main dashboard
│   ├── Track.jsx / .css     # Log eco actions
│   ├── Games.jsx / .css     # Mini-games
│   ├── Leaderboard.jsx/.css # Leaderboard
│   ├── Tips.jsx / .css      # Climate tips
│   └── Profile.jsx / .css   # User profile
├── App.jsx                  # Router + layout
├── index.css                # Global styles
└── main.jsx                 # Entry point
```

## Tech Stack
- **React 18** + **Vite**
- **React Router v6** – client-side routing
- **Recharts** – weekly activity bar chart
- **Anthropic Claude API** – AI Copilot chatbot
- **CSS Modules** – per-page CSS files (no framework needed)
- **Google Fonts** – Nunito + Plus Jakarta Sans
