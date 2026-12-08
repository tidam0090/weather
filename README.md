# Atmos — Multi-Page Weather App

A responsive, client-side weather application built with React and Vite. It includes three routes, live weather for multiple cities, a temperature-unit preference, a light/dark theme toggle, and a client-side contact form.

## Features

- **Weather (`/`)** — loads Kathmandu on first mount and fetches current temperature, humidity, conditions, feels-like temperature, wind speed, and precipitation. Choose from seven global cities using the controlled location selector.
- **About (`/about`)** — describes the technologies used in the project.
- **Contact (`/contact`)** — accessible Name, Email, and Message fields with explicitly associated labels and browser validation. This demo form displays a local confirmation; it does not send or store submissions.
- **Preferences** — Celsius/Fahrenheit and light/dark theme settings persist in `localStorage` across refreshes.
- **Responsive layout** — adapts to desktop, tablet, and mobile screens.

## API choice

The app uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs). It accepts latitude and longitude and returns current weather fields. It does not require an API key for this use, so no `.env` file or secret is needed. Weather condition codes are mapped to readable labels and emoji in `src/services/weatherApi.js`.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local setup

```bash
# 1. Move into the project folder
cd weather-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Project structure

```text
weather-app/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx                  # Shared layout, routes, persisted preferences
    ├── main.jsx                 # React entry point and BrowserRouter
    ├── data.js                  # Supported cities and coordinates
    ├── components/
    │   └── Navbar.jsx           # Shared client-side navigation and theme toggle
    ├── hooks/
    │   └── useWeather.js        # Fetch lifecycle, loading/error state, abort cleanup
    ├── pages/
    │   ├── Home.jsx              # Weather dashboard and city/unit controls
    │   ├── About.jsx             # Stack information
    │   └── Contact.jsx           # Accessible client-side contact form
    ├── services/
    │   └── weatherApi.js         # Open-Meteo request and condition-code mapping
    └── styles/
        └── global.css            # Responsive styling and theme variables
```

## Implementation notes

- `BrowserRouter`, `Routes`, `Route`, and `NavLink` provide client-side navigation without full-page refreshes.
- The `useWeather` hook depends on the selected city object. It aborts the previous request during cleanup, preventing stale requests from updating the UI after a location change or unmount.
- The initial city is Kathmandu. The first render triggers a weather request through `useEffect`.
- Local storage is read lazily in the initial state and updated by effects when preferences change. Storage access is guarded in case the browser blocks it.
- Temperature conversion is performed locally from the Celsius value returned by the API.
- The contact form is intentionally frontend-only. Connect it to a backend or form service if actual message delivery is required.
