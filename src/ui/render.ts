import type { City, CurrentWeather } from '../types/weather'
import { formatDecimal, formatInteger, formatLocalDate } from '../utils/format'
import { getWeatherCodeInfo } from '../utils/weatherCodes'
import { degreesToCardinal } from '../utils/wind'

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

export function renderInitial(container: HTMLElement): void {
  container.innerHTML = `
    <section class="weather-state" aria-live="polite" aria-atomic="true">
      <span class="state-icon" aria-hidden="true">🔎</span>
      <p>Busque uma cidade para ver o clima</p>
    </section>
  `
}

export function renderLoading(container: HTMLElement): void {
  container.innerHTML = `
    <section class="weather-state" aria-live="polite" aria-atomic="true">
      <span class="spinner" role="status" aria-label="Carregando"></span>
    </section>
  `
}

export function renderNotFound(container: HTMLElement): void {
  container.innerHTML = `
    <section class="weather-state" aria-live="polite" aria-atomic="true">
      <span class="state-icon" aria-hidden="true">🌫️</span>
      <p>Não encontramos informações para essa cidade. Verifique o nome e tente novamente.</p>
    </section>
  `
}

export function renderWeather(
  container: HTMLElement,
  city: City,
  weather: CurrentWeather,
): void {
  const condition = getWeatherCodeInfo(weather.weatherCode, weather.isDay)
  const date = formatLocalDate(weather.time, city.timezone)
  const temperatureUnit = weather.units.temperature_2m ?? '°C'
  const humidityUnit = weather.units.relative_humidity_2m ?? '%'
  const apparentUnit = weather.units.apparent_temperature ?? '°C'
  const precipitationProbabilityUnit =
    weather.units.precipitation_probability ?? '%'
  const precipitationUnit = weather.units.precipitation ?? 'mm'
  const windUnit = weather.units.wind_speed_10m ?? 'km/h'

  container.innerHTML = `
    <article class="weather-card" aria-live="polite" aria-atomic="true">
      <aside class="weather-sidebar">
        <p class="location">${escapeHtml(city.name)}, ${escapeHtml(city.countryCode)}</p>
        <p class="local-date">${escapeHtml(date)}</p>
        <p class="temperature">${formatInteger(weather.temperature)}${escapeHtml(temperatureUnit)}</p>
        <div class="condition">
          <span class="condition-emoji" aria-hidden="true">${condition.emoji}</span>
          <span>${escapeHtml(condition.description)}</span>
        </div>
        <p class="day-status">${weather.isDay ? '☀️ Dia' : '🌙 Noite'}</p>
      </aside>

      <section class="weather-details" aria-label="Detalhes do clima">
        <div class="detail-block">
          <span class="detail-label">Umidade relativa</span>
          <strong class="detail-value">${formatInteger(weather.relativeHumidity)}${escapeHtml(humidityUnit)}</strong>
        </div>
        <div class="detail-block">
          <span class="detail-label">Sensação térmica</span>
          <strong class="detail-value">${formatDecimal(weather.apparentTemperature, 1)}${escapeHtml(apparentUnit)}</strong>
        </div>
        <div class="detail-block">
          <span class="detail-label">Precipitação</span>
          <strong class="detail-value">${formatInteger(weather.precipitationProbability)}${escapeHtml(precipitationProbabilityUnit)}</strong>
          <span class="detail-secondary">${formatDecimal(weather.precipitation, 1)} ${escapeHtml(precipitationUnit)}</span>
        </div>
        <div class="detail-block">
          <span class="detail-label">Vento</span>
          <strong class="detail-value">${formatDecimal(weather.windSpeed, 1)} ${escapeHtml(windUnit)} ${degreesToCardinal(weather.windDirection)}</strong>
          <span class="detail-secondary">(${formatInteger(weather.windDirection)}°)</span>
        </div>
      </section>
    </article>
  `
}
