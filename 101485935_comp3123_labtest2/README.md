# 101485935 COMP3123 Lab Test 2

A responsive React weather dashboard that lets users search for a city and view current conditions and a five-day forecast.

## API

This project uses the [Open-Meteo](https://open-meteo.com/) public weather API for current weather and forecast data. It also uses the Open-Meteo geocoding API to convert city names into coordinates. Open-Meteo does not require an API key.

Weather icons are loaded from OpenWeatherMap's public icon service.

## Features

- City search with loading and error states
- Current temperature and weather description
- Feels-like temperature, humidity, wind speed, and pressure
- Sunrise and sunset times
- Five-day forecast
- Responsive desktop and mobile design
- RxJS Observables for the API request pipeline
- React props, state, effects, and reusable components

## Setup

```bash
npm install
npm run dev
```

Open the local address shown by Vite (normally `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Screenshots

### Main Weather Dashboard
![Weather Dashboard](screenshots/dashboard.png)

### City Search
![City Search](screenshots/city-search.png)

### Postman Geocoding API
![Geocoding API](screenshots/postman-geocoding.png)

### Postman Weather API
![Weather API](screenshots/postman-weather.png)

## Notes and Assumptions

- Open-Meteo is used instead of OpenWeatherMap.
- No API key is required.
- Temperature is displayed in Celsius.
- Wind speed is displayed in km/h.
- Weather information depends on API availability.