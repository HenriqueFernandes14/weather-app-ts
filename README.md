# App de Clima

Aplicação web em TypeScript para consultar o clima atual de cidades em todo o mundo. A interface mostra temperatura, condição do tempo, umidade, sensação térmica, precipitação e vento, além de alternar entre os temas claro e escuro conforme o horário local.

## Publicação

O app está publicado em:

**https://henriquefernandes14.github.io/weather-app-ts/**

## Executar localmente

Pré-requisitos:

- Node.js 20 ou superior
- npm

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite no terminal, normalmente `http://localhost:5173`.

Para gerar e visualizar uma versão de produção:

```bash
npm run build
npm run preview
```

## Uso

1. Digite o nome de uma cidade no campo de busca.
2. Confirme com Enter ou clicando no botão de lupa.
3. Os dados do clima atual são exibidos em um card responsivo.

Uma cidade inexistente, falha de rede ou resposta incompleta da API mostra a mensagem de cidade não encontrada.

## API

A aplicação utiliza a API pública da Open-Meteo:

- Geocodificação: `https://geocoding-api.open-meteo.com/v1/search`
- Previsão atual: `https://api.open-meteo.com/v1/forecast`

Todas as requisições estão centralizadas em `src/services/openmeteo.ts`. O serviço usa o primeiro resultado da busca geográfica e considera obrigatórios os campos utilizados pela interface.

## Documentação

O comportamento, os dados, os estados visuais e os critérios de aceite estão definidos no [PRD — App de Clima](.docs/PRD%20%E2%80%94%20App%20de%20Clima.md).
