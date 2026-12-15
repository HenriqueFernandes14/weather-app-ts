import type { City, CurrentWeather } from '../types/weather'

interface GeocodingResponse {
  results?: Array<{
    name?: unknown
    latitude?: unknown
    longitude?: unknown
    country_code?: unknown
    timezone?: unknown
  }>
}

interface ForecastResponse {
  current?: Record<string, unknown>
  current_units?: Record<string, unknown>
}

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0

export async function searchCity(name: string): Promise<City | null> {
  if (!isNonEmptyString(name)) return null

  try {
    const encodedName = encodeURIComponent(name.trim())
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodedName}&count=1&language=pt&format=json`,
    )

    if (!response.ok) return null

    const data = (await response.json()) as GeocodingResponse
    if (!Array.isArray(data.results) || data.results.length === 0) return null

    const result = data.results[0]
    if (
      !isNonEmptyString(result.name) ||
      !isFiniteNumber(result.latitude) ||
      !isFiniteNumber(result.longitude) ||
      !isNonEmptyString(result.country_code) ||
      !isNonEmptyString(result.timezone)
    ) {
      return null
    }

    return {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      countryCode: result.country_code,
      timezone: result.timezone,
    }
  } catch {
    return null
  }
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<CurrentWeather | null> {
  if (
    !isFiniteNumber(latitude) ||
    !isFiniteNumber(longitude) ||
    !isNonEmptyString(timezone)
  ) {
    return null
  }

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(String(latitude))}` +
      `&longitude=${encodeURIComponent(String(longitude))}` +
      `&current=precipitation_probability,temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,precipitation,weather_code` +
      `&timezone=${encodeURIComponent(timezone)}`
    const response = await fetch(url)

    if (!response.ok) return null

    const data = (await response.json()) as ForecastResponse
    if (
      !data ||
      typeof data.current !== 'object' ||
      data.current === null ||
      typeof data.current_units !== 'object' ||
      data.current_units === null
    ) {
      return null
    }

    const current = data.current
    const requiredNumbers = [
      'temperature_2m',
      'relative_humidity_2m',
      'is_day',
      'apparent_temperature',
      'wind_speed_10m',
      'wind_direction_10m',
      'precipitation_probability',
      'precipitation',
      'weather_code',
    ] as const

    if (
      !isNonEmptyString(current.time) ||
      requiredNumbers.some((field) => !isFiniteNumber(current[field]))
    ) {
      return null
    }

    const temperature = current.temperature_2m
    const relativeHumidity = current.relative_humidity_2m
    const isDay = current.is_day
    const apparentTemperature = current.apparent_temperature
    const windSpeed = current.wind_speed_10m
    const windDirection = current.wind_direction_10m
    const precipitationProbability = current.precipitation_probability
    const precipitation = current.precipitation
    const weatherCode = current.weather_code

    if (
      !isFiniteNumber(temperature) ||
      !isFiniteNumber(relativeHumidity) ||
      !isFiniteNumber(isDay) ||
      (isDay !== 0 && isDay !== 1) ||
      !isFiniteNumber(apparentTemperature) ||
      !isFiniteNumber(windSpeed) ||
      !isFiniteNumber(windDirection) ||
      !isFiniteNumber(precipitationProbability) ||
      !isFiniteNumber(precipitation) ||
      !isFiniteNumber(weatherCode)
    ) {
      return null
    }

    const units: Record<string, string> = {}
    for (const [key, value] of Object.entries(data.current_units)) {
      if (typeof value === 'string') units[key] = value
    }

    return {
      time: current.time,
      isDay: isDay === 1,
      temperature,
      apparentTemperature,
      relativeHumidity,
      precipitationProbability,
      precipitation,
      windSpeed,
      windDirection,
      weatherCode,
      units,
    }
  } catch {
    return null
  }
}

export async function getWeatherByCity(
  name: string,
): Promise<{ city: City; weather: CurrentWeather } | null> {
  if (!isNonEmptyString(name)) return null

  const city = await searchCity(name)
  if (!city) return null

  const weather = await fetchCurrentWeather(
    city.latitude,
    city.longitude,
    city.timezone,
  )
  if (!weather) return null

  return { city, weather }
}
