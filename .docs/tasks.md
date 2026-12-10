# Tarefas de implementação — App de Clima

As fases devem ser ativadas uma por vez e na ordem apresentada. Dentro de cada fase, conclua as tarefas na sequência e verifique seus critérios de aprovação antes de avançar. Inicie a próxima fase somente quando todas as tarefas da fase atual estiverem marcadas como concluídas. Marque `[x]` somente quando todos os critérios da tarefa forem atendidos.

## Fase 1 — Fundação e acesso aos dados

**Objetivo:** preparar a base do projeto e garantir que os dados da API sejam representados e obtidos de forma confiável.

### 1. Preparar a estrutura inicial

- [ ] Remover o conteúdo de demonstração do template Vite (contador, logos e ícones que não serão usados) e preparar a estrutura de pastas definida no PRD.
  - **Critério de aprovação:** a aplicação inicia sem elementos de demonstração; existem os diretórios `src/services`, `src/types`, `src/utils` e `src/ui`; `npm run build` termina sem erros.

### 2. Definir os tipos do domínio

- [ ] Criar `src/types/weather.ts` com as interfaces `City` e `CurrentWeather` conforme o PRD.
  - **Critério de aprovação:** os tipos incluem todos os campos e tipos especificados no PRD, inclusive `units: Record<string, string>`, e podem ser importados sem erros de TypeScript.

### 3. Implementar o serviço Open-Meteo

- [ ] Criar `src/services/openmeteo.ts` com `searchCity`, `fetchCurrentWeather` e `getWeatherByCity`.
  - **Critério de aprovação:** somente esse módulo faz requisições à API; os endpoints, parâmetros, idioma, timezone e codificação do nome seguem o PRD; a busca encadeia geocoding e clima usando apenas o primeiro resultado.
  - **Critério de aprovação:** parâmetros ausentes ou inválidos, resultado de geocoding vazio, HTTP não 2xx, erro de rede, resposta inválida ou ausência de qualquer campo obrigatório do clima resultam em `null`, sem lançar erro para a interface.
  - **Critério de aprovação:** os dados retornados são mapeados para os tipos `City` e `CurrentWeather`, incluindo as unidades de `current_units`.

## Fase 2 — Regras e formatação do clima

**Objetivo:** converter os dados brutos da API para as informações apresentadas ao usuário.

### 4. Criar utilitários de clima e formatação

- [ ] Implementar `src/utils/weatherCodes.ts`, `src/utils/wind.ts` e `src/utils/format.ts`.
  - **Critério de aprovação:** os códigos WMO da tabela do PRD retornam a descrição e o emoji correspondentes; códigos desconhecidos retornam “Condição desconhecida” e ❓; à noite, os emojis dos códigos 0, 1 e 2 seguem as exceções descritas.
  - **Critério de aprovação:** a direção do vento é convertida para as 16 direções cardeais com o cálculo do PRD (incluindo 106° → ESE).
  - **Critério de aprovação:** data e números são formatados em português; a data usa o horário local recebido da cidade e os valores respeitam as casas decimais indicadas no PRD.

## Fase 3 — Interface, temas e interação

**Objetivo:** construir a experiência visual e conectar a busca ao serviço de clima.

### 5. Implementar os estados e a renderização da interface

- [ ] Criar `src/ui/render.ts` para apresentar os estados inicial, carregando, sucesso e não encontrado.
  - **Critério de aprovação:** o estado inicial mostra 🔎 e “Busque uma cidade para ver o clima”; carregamento mostra spinner; erro mostra 🌫️ e a mensagem completa definida no PRD.
  - **Critério de aprovação:** sucesso apresenta cidade e país, data local, temperatura, dia/noite, condição do tempo, umidade, sensação térmica, probabilidade e volume de precipitação e vento, com unidades vindas da resposta.
  - **Critério de aprovação:** todos os valores e rótulos correspondem aos formatos especificados no PRD e o resultado anterior desaparece durante o carregamento.

### 6. Implementar a troca de tema

- [ ] Criar `src/ui/theme.ts` para aplicar `data-theme="light"` ou `data-theme="dark"` no elemento raiz.
  - **Critério de aprovação:** a aplicação inicia no tema claro; uma busca bem-sucedida aplica o tema claro para `is_day = 1` e escuro para `is_day = 0`; falhas não alteram o tema.

### 7. Construir o layout e os estilos responsivos

- [ ] Implementar em `src/style.css` o layout, os temas e os estados visuais definidos no PRD.
  - **Critério de aprovação:** há busca centralizada no topo e card de até 800px com sidebar e área principal em grade 2×2; a tipografia, espaçamentos, bordas, cores e transição de tema seguem as especificações.
  - **Critério de aprovação:** abaixo de 600px a sidebar fica acima da área principal, a grade permanece em duas colunas e o card mantém 16px de margem; a tela funciona sem rolagem horizontal em viewport de 375px e em desktop.
  - **Critério de aprovação:** texto e fundo atingem contraste mínimo de 4,5:1 nos dois temas.

### 8. Integrar busca, serviço e interface

- [ ] Implementar em `src/main.ts` a interação do formulário com `getWeatherByCity` e os componentes de UI.
  - **Critério de aprovação:** Enter e botão de busca iniciam a mesma operação; campo vazio ou composto apenas por espaços não faz requisição nem altera a tela.
  - **Critério de aprovação:** durante a busca o spinner aparece e o campo fica desabilitado; sucesso apresenta os dados e aplica o tema correto; qualquer falha apresenta o estado não encontrado.
  - **Critério de aprovação:** nenhuma chamada direta à API existe fora de `src/services/openmeteo.ts`.

### 9. Atender aos requisitos de acessibilidade

- [ ] Adicionar os recursos de acessibilidade definidos no PRD à busca, aos estados e aos controles.
  - **Critério de aprovação:** o campo tem `label` acessível (visível ou oculto), o botão tem `aria-label`, as mensagens de estado são anunciadas por uma região `aria-live="polite"` e campo e botão exibem foco visível.

## Fase 4 — Documentação, validação e publicação

**Objetivo:** confirmar que a v1 atende ao PRD e está acessível para uso público.

### 10. Documentar o projeto

- [ ] Criar ou atualizar o `README.md` com a descrição do app, instruções para executar localmente, uso da API e link para o PRD.
  - **Critério de aprovação:** uma pessoa consegue instalar dependências e iniciar o projeto seguindo o README; o documento referencia o PRD.

### 11. Validar o fluxo completo da v1

- [ ] Executar a validação manual dos fluxos e requisitos de aceite do PRD.
  - **Critério de aprovação:** “São Paulo” funciona via Enter e via botão; “Lisboa” exibe o código de país correto; um nome inexistente apresenta a mensagem de erro; o campo vazio não altera a tela; carregamento, dados exibidos e temas se comportam como especificado.
  - **Critério de aprovação:** com a rede indisponível, a mensagem de erro aparece e a página continua utilizável; a validação não identifica erros no console que quebrem a aplicação.
  - **Critério de aprovação:** `npm run build` termina sem erros de TypeScript e o layout é conferido em viewport de 375px e em desktop.

### 12. Publicar a aplicação

- [ ] Publicar a v1 em uma plataforma de hospedagem web e registrar o endereço no README.
  - **Critério de aprovação:** a URL pública abre a aplicação e permite realizar uma busca real de cidade; o link publicado está presente e correto no `README.md`.
