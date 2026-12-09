# PRD — App de Clima

Dec 9, 2026 · @Henrique

## Visão geral

O app de clima recebe o nome de uma cidade e mostra o clima atual do lugar: temperatura, sensação térmica, umidade, chance de chuva, vento e condição do tempo. É um projeto do curso de programação, feito para praticar consumo de API e frontend com TypeScript e para servir de portfólio.

- **Público:** quem quer consultar o clima atual de uma cidade rapidamente.
- **Objetivo de aprendizado:** consumir duas requisições encadeadas, tratar erros e estados de tela e tipar as respostas da API com TypeScript.
- **Objetivo de portfólio:** repositório organizado no GitHub, PRD documentado, app publicado online e divulgado no LinkedIn.

## Escopo da v1

A v1 entrega uma busca por cidade com o clima atual, e nada além disso.

**Dentro da v1**

- Busca por nome de cidade, qualquer cidade do mundo que a API Open-Meteo encontrar.
- Clima atual: temperatura, sensação térmica, umidade, probabilidade e volume de precipitação, vento, condição do tempo e dia ou noite.
- Tema claro (dia) e escuro (noite) conforme a resposta da API.
- Estados de tela: inicial (Empty State), carregando e cidade não encontrada.
- Layout responsivo e publicação online.

**Fora da v1**

- Previsão de vários dias.
- Localização automática pelo navegador.
- Cidades favoritas e salvar a última busca.
- Autocomplete de cidades.
- Troca entre °C e °F.
- Testes automatizados (melhoria futura).

## Aspectos funcionais

Para o usuário, a busca é uma ação só: ele digita a cidade e vê o resultado ou uma mensagem. Por trás, são duas requisições em sequência.

**Fluxo de busca**

1. O usuário digita o nome da cidade e confirma com Enter ou clicando no botão de lupa.
2. Se o campo estiver vazio (ou só com espaços), nada acontece.
3. O app mostra o estado de carregamento e desabilita o campo.
4. Requisição 1 (geocoding): a partir do nome, obtém `name`, `latitude`, `longitude`, `country_code` e `timezone` do primeiro resultado.
5. Requisição 2 (clima): com latitude, longitude e timezone, obtém o clima atual.
6. Se tudo deu certo, o app mostra o card com os dados e aplica o tema de dia ou noite conforme `is_day`.
7. Se qualquer etapa falhar, o app mostra o estado "cidade não encontrada".

**O que conta como falha** (todas com o mesmo comportamento, como se nada tivesse sido encontrado)

- A cidade não existe na API (lista de resultados vazia).
- A cidade foi encontrada, mas o clima não.
- Qualquer propriedade obrigatória do clima está ausente na resposta.
- Erro de rede ou resposta inválida da API.

**Dados exibidos**

| Dado | Campo da API | Onde aparece | Formato |
| --- | --- | --- | --- |
| Temperatura | `temperature_2m` | Sidebar | Inteiro, ex.: 24°C |
| Cidade e país | `name`, `country_code` | Sidebar | São Paulo, BR |
| Dia atual | `current.time` | Sidebar | Quarta-feira, 9 de dezembro (horário da cidade) |
| Dia ou noite | `is_day` | Sidebar | ☀️ Dia ou 🌙 Noite |
| Condição do tempo | `weather_code` | Sidebar | Emoji + descrição em português |
| Umidade relativa | `relative_humidity_2m` | Área principal | 85% |
| Sensação térmica | `apparent_temperature` | Área principal | Uma casa decimal, ex.: 25,9°C |
| Precipitação | `precipitation_probability`, `precipitation` | Área principal | Probabilidade em %, volume em mm |
| Vento | `wind_speed_10m`, `wind_direction_10m` | Área principal | 19,1 km/h ESE (106°) |

As unidades vêm do objeto `current_units` da resposta, sem ficarem fixas no código.

**Estados da tela**

| Estado | Quando acontece | O que aparece |
| --- | --- | --- |
| Inicial (Empty State) | App recém-aberto, sem busca | Mensagem "Busque uma cidade para ver o clima" |
| Carregando | Entre o envio da busca e a resposta | Spinner; o resultado anterior some |
| Sucesso | As duas requisições deram certo | Card com sidebar e área principal |
| Não encontrado | Qualquer falha listada acima | Mensagem "Não encontramos informações para essa cidade" |

## Detalhes técnicos

O app usa Vite, TypeScript e JavaScript puro (sem framework), consumindo a API pública Open-Meteo, que não exige chave.

**Estrutura de pastas proposta**

```text
src/
  main.ts                  # ponto de entrada: liga busca, serviço e interface
  style.css                # estilos e variáveis dos temas
  services/
    openmeteo.ts           # único arquivo que fala com a API
  types/
    weather.ts             # tipos de cidade e de clima
  utils/
    weatherCodes.ts        # código WMO -> descrição e emoji
    wind.ts                # graus -> direção cardeal
    format.ts              # datas e números em português
  ui/
    render.ts              # telas: inicial, carregando, sucesso, não encontrado
    theme.ts               # aplica tema claro ou escuro
```

O código de exemplo do template do Vite (contador, logos, ícones de redes sociais) deve ser removido antes de começar.

**Endpoints**

| Etapa | URL | Observação |
| --- | --- | --- |
| Geocoding | `https://geocoding-api.open-meteo.com/v1/search?name={CIDADE}&count=1&language=pt&format=json` | Sem `countryCode`, para aceitar qualquer país. Nome com `encodeURIComponent`. |
| Clima atual | `https://api.open-meteo.com/v1/forecast?latitude={LAT}&longitude={LON}&current=precipitation_probability,temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,precipitation,weather_code&timezone={TIMEZONE}` | Resposta tem `current` (valores) e `current_units` (unidades). |

**Propriedades obrigatórias do clima:** `temperature_2m`, `relative_humidity_2m`, `is_day`, `apparent_temperature`, `wind_speed_10m`, `wind_direction_10m`, `precipitation_probability`, `precipitation`, `weather_code`. Se qualquer uma faltar, a busca conta como falha.

**Módulo `services/openmeteo.ts`**

Nenhum outro arquivo chama a API diretamente. O módulo expõe três funções:

| Função | Entrada | Retorno |
| --- | --- | --- |
| `searchCity(name)` | Nome da cidade | `City` ou `null` |
| `fetchCurrentWeather(latitude, longitude, timezone)` | Coordenadas e fuso | `CurrentWeather` ou `null` |
| `getWeatherByCity(name)` | Nome da cidade | `{ city, weather }` ou `null` |

Regras do módulo:

- Cada função valida os parâmetros antes de chamar a API. Se algum não vier (texto vazio, `undefined`, número inválido), retorna `null` sem fazer requisição.
- Erros de rede, status HTTP diferente de 2xx e resposta fora do formato esperado também retornam `null`, com `try/catch` dentro do módulo.
- `getWeatherByCity` chama `searchCity` e, só se houver cidade, chama `fetchCurrentWeather`. É a única função usada pela interface.

**Tipos (`types/weather.ts`)**

```ts
export interface City {
  name: string
  latitude: number
  longitude: number
  countryCode: string
  timezone: string
}

export interface CurrentWeather {
  time: string                    // horário local da cidade, ex.: "2026-12-09T17:30"
  isDay: boolean
  temperature: number
  apparentTemperature: number
  relativeHumidity: number
  precipitationProbability: number
  precipitation: number
  windSpeed: number
  windDirection: number           // graus
  weatherCode: number
  units: Record<string, string>   // vem de current_units
}
```

**Direção do vento:** a API entrega graus; o app converte para uma de 16 direções com `índice = Math.round(graus / 22.5) % 16` sobre a lista N, NNE, NE, ENE, L, ESE, SE, SSE, S, SSO, SO, OSO, O, ONO, NO, NNO. Exemplo: 106° → índice 5 → ESE.

**Condição do tempo (código WMO):** um mapa em `utils/weatherCodes.ts` traduz o código para descrição em português e emoji. Código fora da tabela mostra "Condição desconhecida" com ❓. Nos códigos 0, 1 e 2 à noite, o emoji de sol troca por 🌙 (0 e 1) e ☁️ (2).

| Código | Descrição | Emoji |
| --- | --- | --- |
| 0 | Céu limpo | ☀️ |
| 1 | Predominantemente limpo | 🌤️ |
| 2 | Parcialmente nublado | ⛅ |
| 3 | Nublado | ☁️ |
| 45 | Neblina | 🌫️ |
| 48 | Neblina com geada | 🌫️ |
| 51 | Garoa fraca | 🌦️ |
| 53 | Garoa moderada | 🌦️ |
| 55 | Garoa intensa | 🌧️ |
| 56 | Garoa congelante fraca | 🌧️ |
| 57 | Garoa congelante intensa | 🌧️ |
| 61 | Chuva fraca | 🌧️ |
| 63 | Chuva moderada | 🌧️ |
| 65 | Chuva forte | 🌧️ |
| 66 | Chuva congelante fraca | 🌧️ |
| 67 | Chuva congelante forte | 🌧️ |
| 71 | Neve fraca | 🌨️ |
| 73 | Neve moderada | 🌨️ |
| 75 | Neve forte | ❄️ |
| 77 | Grãos de neve | 🌨️ |
| 80 | Pancadas de chuva fracas | 🌦️ |
| 81 | Pancadas de chuva moderadas | 🌧️ |
| 82 | Pancadas de chuva violentas | 🌧️ |
| 85 | Pancadas de neve fracas | 🌨️ |
| 86 | Pancadas de neve fortes | ❄️ |
| 95 | Trovoada | ⛈️ |
| 96 | Trovoada com granizo fraco | ⛈️ |
| 97 | Trovoada forte | ⛈️ |
| 99 | Trovoada com granizo forte | ⛈️ |

## Instruções visuais

O visual é limpo e centralizado: uma barra de busca no topo e, abaixo, um único card com o clima. Dia e noite mudam as cores da página inteira.

**Estrutura da página**

- **Topo:** área centralizada, sem fundo próprio, contendo só o campo de busca com botão de lupa.
- **Card central:** centralizado, largura máxima de 800px, borda bem arredondada (24px). Dentro dele, duas colunas: sidebar à esquerda e área principal à direita.
- **Sidebar (de cima para baixo):** cidade e código do país, dia atual, temperatura em destaque, emoji e descrição da condição do tempo, indicação de dia ou noite.
- **Área principal:** quatro blocos em grade 2×2: umidade relativa, sensação térmica, precipitação (probabilidade e volume em mm) e vento (velocidade e direção).

**Temas**

O tema é aplicado pelo atributo `data-theme` no elemento raiz (`light` ou `dark`) e todas as cores ficam em variáveis CSS. Ele só muda quando uma busca tem sucesso, seguindo `is_day`: 1 usa o tema claro e 0 o escuro. Antes da primeira busca vale o tema claro. A troca tem transição suave de cerca de 0,3 s.

| Variável | Dia (claro) | Noite (escuro) |
| --- | --- | --- |
| Fundo da página | `#FFFFFF` | `#1E2128` |
| Fundo do card | `#F8FAFC` | `#272B33` |
| Borda | `#E5E7EB` | `#3A3F4B` |
| Texto principal | `#111827` | `#F3F4F6` |
| Texto secundário | `#6B7280` | `#9CA3AF` |
| Destaque (botão, foco) | `#2563EB` | `#60A5FA` |

As cores são uma proposta inicial; o contraste entre texto e fundo deve ficar acima de 4,5:1 nos dois temas.

**Tipografia**

Fonte do sistema (`system-ui`), sem fontes externas. Temperatura da sidebar com cerca de 64px; nome da cidade com 24px; valores dos blocos com 20px; rótulos dos blocos com 14px em cor secundária.

**Estados visuais**

- **Inicial:** no lugar do card, mensagem centralizada com 🔎 e o texto "Busque uma cidade para ver o clima".
- **Carregando:** spinner centralizado no lugar do card; o campo de busca fica desabilitado.
- **Não encontrado:** mesmo layout do estado inicial, com 🌫️ e o texto "Não encontramos informações para essa cidade. Verifique o nome e tente novamente." O tema não muda.

**Responsividade**

Abaixo de 600px, a sidebar passa para o topo do card e a área principal vem logo abaixo. A grade 2×2 continua em duas colunas e o card ocupa a largura da tela com 16px de margem.

**Acessibilidade**

- Campo de busca com `label` (pode ficar visualmente oculto) e botão com `aria-label`.
- Mensagens de estado em região `aria-live="polite"`, para leitores de tela anunciarem carregamento e erro.
- Foco visível no campo e no botão.

## Critérios de aceite

A v1 está pronta quando todos os itens abaixo forem verdadeiros.

- [ ] Digitar "São Paulo" e apertar Enter mostra o card com todos os dados da tabela de dados exibidos.
- [ ] O botão de lupa dispara a mesma busca que o Enter.
- [ ] Campo vazio não faz requisição nem muda a tela.
- [ ] Durante a busca aparece o spinner e o campo fica desabilitado.
- [ ] Um nome inexistente (ex.: "asdfghjk") mostra a mensagem de cidade não encontrada.
- [ ] Sem internet, a mesma mensagem aparece, sem erro no console que quebre a página.
- [ ] Uma cidade de outro país (ex.: "Lisboa") funciona, com o código do país correto.
- [ ] O tema claro aparece quando `is_day` é 1 e o escuro quando é 0.
- [ ] Nenhum arquivo fora de `services/openmeteo.ts` faz `fetch` para a API.
- [ ] Todas as funções do módulo retornam `null` quando faltam parâmetros ou campos obrigatórios.
- [ ] O layout funciona em celular (largura de 375px) e em desktop.
- [ ] `npm run build` termina sem erros de TypeScript.
- [ ] O app está publicado online e o link está no README.

## Decisões, limitações e próximos passos

**Decisões tomadas**

- A busca aceita qualquer cidade do mundo; o filtro `countryCode=BR` do brain dump foi removido.
- Falha em qualquer etapa tem o mesmo comportamento: mensagem de cidade não encontrada.
- `weather_code` e `precipitation` são obrigatórios, como as demais propriedades.
- O app usa só o primeiro resultado do geocoding (`count=1`).
- Interface em português; identificadores do código em inglês.

**Limitações conhecidas**

- Cidades com o mesmo nome (como Santa Cruz) retornam só o primeiro resultado da API.
- Os dados são do momento atual e se atualizam a cada 15 minutos na fonte; não há previsão futura.
- Não há cache: cada busca faz duas requisições novas.

**Próximos passos**

1. Revisar e aprovar este PRD.
2. Limpar o código de exemplo do template do Vite.
3. Iniciar o Git e fazer o primeiro commit.
4. Criar o repositório no GitHub e enviar o código.
5. Implementar por etapas: tipos, módulo `openmeteo.ts`, utilitários, interface e temas.
6. Escrever o README (com este PRD) e publicar o app online.
7. Preparar o post de divulgação no LinkedIn.

Nenhuma alteração será feita no repositório sem autorização prévia.
