export function formatNumber(value: number, decimalPlaces = 0): string {
  if (!Number.isFinite(value)) return ''

  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(value)
}

export function formatInteger(value: number): string {
  return formatNumber(value, 0)
}

export function formatDecimal(value: number, decimalPlaces = 1): string {
  return formatNumber(value, decimalPlaces)
}

export function formatLocalDate(time: string, _timezone?: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(time)
  if (!match) return ''

  const [, yearText, monthText, dayText] = match
  const year = Number(yearText)
  const month = Number(monthText) - 1
  const day = Number(dayText)
  const date = new Date(year, month, day)

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return ''
  }

  const weekday = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
  }).format(date)
  const monthName = new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
  }).format(date)

  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}, ${day} de ${monthName}`
}

export const formatDate = formatLocalDate
