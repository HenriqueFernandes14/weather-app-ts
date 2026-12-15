# Weather App

A simple, fast weather app built with **TypeScript** and **Vite**. Search for any city in the world and instantly see its current weather conditions, powered by the free [Open-Meteo API](https://open-meteo.com/).

🔗 **Live demo:** (https://henriquefernandes14.github.io/weather-app-ts/)

![Weather App screenshot](./docs/screenshot.png)

## Features

- Search any city worldwide by pressing **Enter** or clicking the search button
- Current temperature, "feels like" temperature, humidity, wind speed and direction, and chance of precipitation
- Weather condition description based on the weather code
- Automatic **light/dark theme** depending on whether it is day or night in the searched city
- Loading state while data is being fetched
- Empty state before the first search and when no city is found
- Responsive layout

## Tech Stack

- [TypeScript](https://www.typescriptlang.org/): static typing across the whole project
- [Vite](https://vite.dev/): dev server and build tool
- Vanilla JS/DOM: no UI framework, to practice the fundamentals
- [Open-Meteo](https://open-meteo.com/): Geocoding and Forecast APIs (no API key required)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ (or 22.12+)

### Run locally

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/weather-app-ts.git
cd weather-app-ts

# Install dependencies
npm install

# Start the dev server
npm run dev
```

### Other scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Type-checks and builds for production   |
| `npm run preview` | Previews the production build locally   |

## How It Works

1. The user types a city name.
2. The app calls the Open-Meteo **Geocoding API** to get the city's coordinates and timezone.
3. Using those coordinates, it calls the **Forecast API** to get the current weather.
4. The result is rendered in the UI. If any step fails, the user sees a "nothing found" state.

All API calls live in a dedicated service module, so the rest of the app never talks to the API directly.

## Project Structure

```
src/
├── services/   # API calls (Open-Meteo)
├── types/      # TypeScript types and interfaces
├── utils/      # Helper functions
├── ui/         # DOM rendering
├── main.ts     # App entry point
└── style.css   # Styles
```

## Roadmap

- [ ] Multi-day forecast
- [ ] Geolocation ("use my location")
- [ ] Favorite cities
- [ ] City autocomplete
- [ ] °C / °F toggle
- [ ] Automated tests

## Author

**Henrique Nilton**
[LinkedIn](https://www.linkedin.com/in/henriquenilton)

## Acknowledgments

Weather data provided by [Open-Meteo](https://open-meteo.com/).