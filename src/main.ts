import './style.css'
import { getWeatherByCity } from './services/openmeteo'
import {
  renderInitial,
  renderLoading,
  renderNotFound,
  renderWeather,
} from './ui/render'
import { applyTheme, applyWeatherTheme } from './ui/theme'

applyTheme('light')

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Elemento raiz da aplicação não encontrado')
}

app.innerHTML = `
  <main class="app-shell">
    <form class="search-form" role="search">
      <label class="visually-hidden" for="city-search">Nome da cidade</label>
      <input
        id="city-search"
        name="city"
        type="search"
        autocomplete="off"
        placeholder="Buscar cidade"
      >
      <button type="submit" aria-label="Buscar clima">
        <span aria-hidden="true">🔍</span>
      </button>
    </form>
    <div id="weather-content" class="weather-content"></div>
  </main>
`

const form = document.querySelector<HTMLFormElement>('.search-form')
const input = document.querySelector<HTMLInputElement>('#city-search')
const content = document.querySelector<HTMLDivElement>('#weather-content')

if (!form || !input || !content) {
  throw new Error('Elementos da interface não encontrados')
}

renderInitial(content)

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const cityName = input.value.trim()
  if (!cityName) return

  input.disabled = true
  renderLoading(content)

  const result = await getWeatherByCity(cityName)

  input.disabled = false

  if (!result) {
    renderNotFound(content)
    return
  }

  applyWeatherTheme(result.weather.isDay)
  renderWeather(content, result.city, result.weather)
})
