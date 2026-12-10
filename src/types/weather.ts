export interface City {
  name: string
  latitude: number
  longitude: number
  countryCode: string
  timezone: string
}

export interface CurrentWeather {
  time: string
  isDay: boolean
  temperature: number
  apparentTemperature: number
  relativeHumidity: number
  precipitationProbability: number
  precipitation: number
  windSpeed: number
  windDirection: number
  weatherCode: number
  units: Record<string, string>
}
