import { useState } from 'react';
import { Cloud, Droplets, Gauge, MapPin, RefreshCw, Thermometer, Wind } from 'lucide-react';
import { CITIES } from '../data';
import { useWeather } from '../hooks/useWeather';
import { describeWeather } from '../services/weatherApi';

function formatTemperature(value, unit) {
  const converted = unit === 'fahrenheit' ? value * 9 / 5 + 32 : value;
  return Math.round(converted);
}

export default function Home({ unit, onUnitChange }) {
  const [cityName, setCityName] = useState('Kathmandu');
  const [refreshKey, setRefreshKey] = useState(0);
  const city = CITIES.find(item => item.name === cityName) ?? CITIES[0];
  const { weather, loading, error } = useWeather(city, refreshKey);
  const [description, icon] = weather ? describeWeather(weather.weather_code) : ['Loading conditions', '🌤️'];
  const symbol = unit === 'celsius' ? '°C' : '°F';

  return (
    <div className="home-page">
      <section className="hero-heading">
        <div><p className="eyebrow"><span className="live-dot" /> LIVE WEATHER</p><h1>Weather, at a glance.</h1><p className="muted">A little clarity for wherever the day takes you.</p></div>
        <div className="unit-switch" role="group" aria-label="Temperature unit">
          <button type="button" className={unit === 'celsius' ? 'selected' : ''} onClick={() => onUnitChange('celsius')} aria-pressed={unit === 'celsius'}>°C</button>
          <button type="button" className={unit === 'fahrenheit' ? 'selected' : ''} onClick={() => onUnitChange('fahrenheit')} aria-pressed={unit === 'fahrenheit'}>°F</button>
        </div>
      </section>

      <section className="weather-panel panel" aria-live="polite">
        <div className="weather-topline">
          <label className="location-select-label" htmlFor="city-select"><MapPin size={16} /> Your location</label>
          <select id="city-select" className="city-select" value={cityName} onChange={event => setCityName(event.target.value)}>
            {CITIES.map(item => <option key={item.name} value={item.name}>{item.name}, {item.country}</option>)}
          </select>
        </div>
        {loading && <div className="status-state"><span className="spinner" /> Fetching the latest conditions…</div>}
        {error && <div className="error-state" role="alert"><p>{error}</p><button className="text-button" onClick={() => setRefreshKey(value => value + 1)} type="button"><RefreshCw size={14} /> Try again</button></div>}
        {!loading && !error && weather && <>
          <div className="current-weather">
            <div className="current-copy"><p className="city-country">{city.country}</p><h2>{city.name}</h2><p className="condition-text">{description}</p><p className="feels-like">Feels like {formatTemperature(weather.apparent_temperature, unit)}{symbol}</p></div>
            <div className="temperature-display"><span className="weather-emoji" aria-hidden="true">{icon}</span><div><strong>{formatTemperature(weather.temperature_2m, unit)}°</strong><span>{symbol}</span></div></div>
          </div>
          <div className="weather-divider" />
          <div className="metrics-grid">
            <Metric icon={<Droplets />} label="Humidity" value={`${weather.relative_humidity_2m}%`} detail="Relative humidity" />
            <Metric icon={<Wind />} label="Wind speed" value={`${Math.round(weather.wind_speed_10m)} km/h`} detail="At 10 metres" />
            <Metric icon={<Thermometer />} label="Precipitation" value={`${weather.precipitation} mm`} detail="Current amount" />
            <Metric icon={<Gauge />} label="Conditions" value={weather.is_day ? 'Daytime' : 'Nighttime'} detail="Local time" />
          </div>
          <p className="updated-note"><RefreshCw size={12} /> Live data · {weather.time.replace('T', ' ')} ({weather.timezone_abbreviation || 'local time'})</p>
        </>}
      </section>
      <div className="home-footnote"><Cloud size={16} /><span>Weather data provided by Open-Meteo. Select a city to see its latest conditions.</span></div>
    </div>
  );
}

function Metric({ icon, label, value, detail }) {
  return <div className="metric"><div className="metric-icon">{icon}</div><div><p className="metric-label">{label}</p><strong>{value}</strong><p className="metric-detail">{detail}</p></div></div>;
}
