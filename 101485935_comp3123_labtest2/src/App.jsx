import React from "react";
import { useEffect, useState } from "react"
import { from } from "rxjs"
import { catchError, map, switchMap } from "rxjs/operators"

const weatherCodes = {
  0: ["Clear sky", "01d"],
  1: ["Mainly clear", "02d"],
  2: ["Partly cloudy", "03d"],
  3: ["Overcast", "04d"],
  45: ["Fog", "50d"],
  48: ["Rime fog", "50d"],
  51: ["Light drizzle", "09d"],
  53: ["Drizzle", "09d"],
  55: ["Heavy drizzle", "09d"],
  61: ["Light rain", "10d"],
  63: ["Rain", "10d"],
  65: ["Heavy rain", "10d"],
  71: ["Light snow", "13d"],
  73: ["Snow", "13d"],
  75: ["Heavy snow", "13d"],
  80: ["Rain showers", "09d"],
  81: ["Rain showers", "09d"],
  82: ["Heavy showers", "09d"],
  95: ["Thunderstorm", "11d"],
  96: ["Thunderstorm with hail", "11d"],
  99: ["Thunderstorm with hail", "11d"],
};

const formatTime = (iso, timezone) =>
  new Intl.DateTimeFormat("en-CA", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: timezone,
  }).format(new Date(iso));

const weatherDescription = (code) => weatherCodes[code]?.[0] ?? "Mixed conditions";

function SearchBar({ city, setCity, onSearch, loading }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label htmlFor="city-search" className="search-label">
        Search city
      </label>
      <input
        id="city-search"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        placeholder="Enter a city"
        autoComplete="off"
      />
      <button type="submit" disabled={loading || !city.trim()} aria-label="Search">
        <span aria-hidden="true">⌕</span>
      </button>
    </form>
  );
}

function WeatherIcon({ code, description, large = false }) {
  const icon = weatherCodes[code]?.[1] ?? "01d";
  return (
    <img
      className={large ? "weather-icon weather-icon-large" : "weather-icon"}
      src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
      alt={description}
    />
  );
}

function Detail({ icon, label, value }) {
  return (
    <div className="detail">
      <span className="detail-icon" aria-hidden="true">{icon}</span>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function Forecast({ forecast, timezone }) {
  return (
    <section className="forecast" aria-label="Five day forecast">
      {forecast.time.slice(0, 5).map((date, index) => {
        const code = forecast.weather_code[index];
        return (
          <article className="forecast-day" key={date}>
            <span>
              {new Intl.DateTimeFormat("en-CA", {
                weekday: "short",
                timeZone: timezone,
              }).format(new Date(`${date}T12:00:00`))}
            </span>
            <WeatherIcon code={code} description={weatherDescription(code)} />
            <strong>{Math.round(forecast.temperature_2m_max[index])}°</strong>
            <small>{Math.round(forecast.temperature_2m_min[index])}°</small>
          </article>
        );
      })}
    </section>
  );
}

export default function App() {
  const [city, setCity] = useState("Toronto");
  const [query, setQuery] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;

    const subscription = from(fetch(geocodeUrl))
      .pipe(
        switchMap((response) => {
          if (!response.ok) throw new Error("City search failed");
          return from(response.json());
        }),
        switchMap((locationData) => {
          if (!locationData.results?.length) throw new Error(`No weather found for "${query}"`);
          const location = locationData.results[0];
          const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}` +
            `&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,` +
            `is_day,precipitation,weather_code,wind_speed_10m,surface_pressure&daily=weather_code,temperature_2m_max,` +
            `temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=5`;
          return from(fetch(weatherUrl)).pipe(
            switchMap((response) => {
              if (!response.ok) throw new Error("Weather service unavailable");
              return from(response.json());
            }),
            map((data) => ({ data, location })),
          );
        }),
        catchError((caught) => {
          setError(caught.message || "Unable to load weather");
          setLoading(false);
          return [];
        }),
      )
      .subscribe({
        next: ({ data, location }) => {
          setWeather({ ...data, location });
          setLoading(false);
        },
        complete: () => setLoading(false),
      });

    return () => subscription.unsubscribe();
  }, [query]);

  const current = weather?.current;
  const daily = weather?.daily;
  const timezone = weather?.timezone;
  const code = current?.weather_code;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">☁</span>
          <span>Skyline</span>
        </div>
        <SearchBar city={city} setCity={setCity} onSearch={setQuery} loading={loading} />
      </header>

      {error && (
        <div className="status-card error-card" role="alert">
          <strong>We couldn't find that city</strong>
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="status-card" role="status">
          <span className="loader" aria-hidden="true"></span>
          Loading weather...
        </div>
      )}

      {!loading && weather && (
        <div className="dashboard">
          <section className="current-card">
            <div className="location-row">
              <div>
                <p>Current weather</p>
                <h1>{weather.location.name}</h1>
                <span>{weather.location.admin1 || weather.location.country}</span>
              </div>
              <time>
                {formatTime(current.time, timezone)}
              </time>
            </div>

            <div className="temperature-row">
              <WeatherIcon code={code} description={weatherDescription(code)} large />
              <div className="temperature">
                <strong>{Math.round(current.temperature_2m)}°</strong>
                <span>{weatherDescription(code)}</span>
              </div>
            </div>

            <div className="metrics">
              <Detail icon="≈" label="Feels like" value={`${Math.round(current.apparent_temperature)}°C`} />
              <Detail icon="◉" label="Humidity" value={`${current.relative_humidity_2m}%`} />
              <Detail icon="↗" label="Wind" value={`${Math.round(current.wind_speed_10m)} km/h`} />
              <Detail icon="◎" label="Pressure" value={`${Math.round(current.surface_pressure)} hPa`} />
            </div>
          </section>

          <aside className="side-card">
            <div className="side-heading">
              <span>Today</span>
              <WeatherIcon code={code} description={weatherDescription(code)} />
            </div>
            <div className="high-low">
              <div><span>High</span><strong>{Math.round(daily.temperature_2m_max[0])}°</strong></div>
              <div><span>Low</span><strong>{Math.round(daily.temperature_2m_min[0])}°</strong></div>
            </div>
            <div className="sun-times">
              <Detail icon="☀" label="Sunrise" value={formatTime(daily.sunrise[0], timezone)} />
              <Detail icon="☾" label="Sunset" value={formatTime(daily.sunset[0], timezone)} />
            </div>
          </aside>

          <Forecast forecast={daily} timezone={timezone} />
        </div>
      )}
    </main>
  );
}
