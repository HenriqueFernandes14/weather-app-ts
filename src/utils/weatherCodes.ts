export interface WeatherCodeInfo {
  description: string
  emoji: string
}

export const weatherCodeMap: Record<number, WeatherCodeInfo> = {
  0: { description: 'Céu limpo', emoji: '☀️' },
  1: { description: 'Predominantemente limpo', emoji: '🌤️' },
  2: { description: 'Parcialmente nublado', emoji: '⛅' },
  3: { description: 'Nublado', emoji: '☁️' },
  45: { description: 'Neblina', emoji: '🌫️' },
  48: { description: 'Neblina com geada', emoji: '🌫️' },
  51: { description: 'Garoa fraca', emoji: '🌦️' },
  53: { description: 'Garoa moderada', emoji: '🌦️' },
  55: { description: 'Garoa intensa', emoji: '🌧️' },
  56: { description: 'Garoa congelante fraca', emoji: '🌧️' },
  57: { description: 'Garoa congelante intensa', emoji: '🌧️' },
  61: { description: 'Chuva fraca', emoji: '🌧️' },
  63: { description: 'Chuva moderada', emoji: '🌧️' },
  65: { description: 'Chuva forte', emoji: '🌧️' },
  66: { description: 'Chuva congelante fraca', emoji: '🌧️' },
  67: { description: 'Chuva congelante forte', emoji: '🌧️' },
  71: { description: 'Neve fraca', emoji: '🌨️' },
  73: { description: 'Neve moderada', emoji: '🌨️' },
  75: { description: 'Neve forte', emoji: '❄️' },
  77: { description: 'Grãos de neve', emoji: '🌨️' },
  80: { description: 'Pancadas de chuva fracas', emoji: '🌦️' },
  81: { description: 'Pancadas de chuva moderadas', emoji: '🌧️' },
  82: { description: 'Pancadas de chuva violentas', emoji: '🌧️' },
  85: { description: 'Pancadas de neve fracas', emoji: '🌨️' },
  86: { description: 'Pancadas de neve fortes', emoji: '❄️' },
  95: { description: 'Trovoada', emoji: '⛈️' },
  96: { description: 'Trovoada com granizo fraco', emoji: '⛈️' },
  97: { description: 'Trovoada forte', emoji: '⛈️' },
  99: { description: 'Trovoada com granizo forte', emoji: '⛈️' },
}

export const WMO_WEATHER_CODES = weatherCodeMap

export function getWeatherCodeInfo(code: number, isDay = true): WeatherCodeInfo {
  const info = weatherCodeMap[code]
  if (!info) return { description: 'Condição desconhecida', emoji: '❓' }

  if (!isDay) {
    if (code === 0 || code === 1) return { ...info, emoji: '🌙' }
    if (code === 2) return { ...info, emoji: '☁️' }
  }

  return info
}

export const getWeatherDescription = getWeatherCodeInfo
export const getWeatherInfo = getWeatherCodeInfo
export const getWeatherCondition = getWeatherCodeInfo
