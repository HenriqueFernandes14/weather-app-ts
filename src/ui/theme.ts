export type Theme = 'light' | 'dark'

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
}

export function applyWeatherTheme(isDay: boolean): void {
  applyTheme(isDay ? 'light' : 'dark')
}
