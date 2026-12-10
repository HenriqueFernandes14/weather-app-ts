export const WIND_DIRECTIONS = [
  'N',
  'NNE',
  'NE',
  'ENE',
  'L',
  'ESE',
  'SE',
  'SSE',
  'S',
  'SSO',
  'SO',
  'OSO',
  'O',
  'ONO',
  'NO',
  'NNO',
] as const

export function degreesToCardinal(degrees: number): string {
  if (!Number.isFinite(degrees)) return ''

  const normalized = ((degrees % 360) + 360) % 360
  const index = Math.round(normalized / 22.5) % 16
  return WIND_DIRECTIONS[index]
}

export const getWindDirection = degreesToCardinal
export const windDirectionToCardinal = degreesToCardinal
export const degreesToDirection = degreesToCardinal
