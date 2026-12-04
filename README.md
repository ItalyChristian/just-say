# Just Say — Sistema de Gestão de Chamados (ITSM)

Sistema de help desk para gestão de chamados de TI, com visões específicas para gestores, consultores e clientes. Este é um projeto de portfólio baseado em um desafio técnico, com foco em arquitetura escalável, tipagem forte e experiência do usuário.

**Sobre os dados:** todos os dados do mock foram recriados do zero. Nenhum nome, empresa, e-mail, data ou ID do conjunto original foi preservado. Apenas o **esquema** do arquivo JSON (campos, tipos, relacionamentos e enums) foi mantido, para que a aplicação continue funcionando exatamente como projetada.

## Demo


Página inicial

<img width="718" height="448" alt="Captura de tela 2026-12-04 181903" src="https://github.com/user-attachments/assets/683dd6be-92ae-4bae-bb99-fcab8be172e2" />

Dashboard - Visão do Gestor

https://github.com/user-attachments/assets/38ba9c03-d653-490c-8828-7c749e90b3cb

Dashboard - Visão do Operador/Consultor

<img width="1912" height="941" alt="Captura de tela 2026-12-04 182028" src="https://github.com/user-attachments/assets/8e477f60-580d-4970-9c34-bb386e011190" />

Dashboard - Visão do Cliente

<img width="1911" height="945" alt="Captura de tela 2026-12-04 182046" src="https://github.com/user-attachments/assets/e57d3e3a-d41b-4967-b919-7240312e1018" />

Abertura de Chamado

https://github.com/user-attachments/assets/e73f62df-27db-4421-a4a7-97fb52aa7eeb

Busca chamado não atribuído

https://github.com/user-attachments/assets/db179d1c-ecbf-4773-9df0-57afb17112b3

Atribuição de chamado -> Definição de categoria

https://github.com/user-attachments/assets/ee89c74a-9a15-4108-b6f4-64099110cbaa

Mudança de status -> Resposta ao chamado 

https://github.com/user-attachments/assets/d13ebcfc-a383-40a0-ac9a-f5dfb90d85ff


## Contexto

O Just Say simula um sistema de ITSM multi-tenant, com três perfis (gestor, consultor e cliente) e cálculo de SLA baseado em prioridade. O objetivo do exercício foi praticar arquitetura orientada a features, tipagem forte de ponta a ponta e separação clara entre estado de servidor e estado de UI.

## Requisitos

- Node.js 20.9 ou superior
- Yarn 1.22.22 (recomendado) — o projeto inclui `yarn.lock` e declara a versão no `package.json`.

## Rodando localmente

Clone o repositório, abra o terminal na pasta do projeto e instale as dependências:

```bash
corepack enable
yarn install --frozen-lockfile
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. Nenhuma variável de ambiente é necessária — os dados vêm de um mock local (`src/mocks/dados.json`) e de uma API simulada.

> **Nota:** Yarn é a ferramenta recomendada para manter consistência com o lockfile. npm e pnpm também funcionam, mas seus lockfiles não estão no repositório.

## Comandos do projeto

| Propósito                | Yarn (recomendado)               | npm             | pnpm           |
| ------------------------ | -------------------------------- | --------------- | -------------- |
| Instalar dependências    | `yarn install --frozen-lockfile` | `npm install`   | `pnpm install` |
| Iniciar servidor de dev  | `yarn dev`                       | `npm run dev`   | `pnpm dev`     |
| Rodar lint               | `yarn lint`                      | `npm run lint`  | `pnpm lint`    |
| Criar build de produção  | `yarn build`                     | `npm run build` | `pnpm build`   |
| Servir build de produção | `yarn start`                     | `npm start`     | `pnpm start`   |

Antes de servir em produção, gere o build:

```bash
yarn build
yarn start
```

## Principais decisões

- **Next.js (App Router) + React + TypeScript + Vanilla Extract.** A escolha do Vanilla Extract permite tipagem forte dos estilos, zero runtime CSS-in-JS e uma base de design tokens centralizada (`src/shared/styles/theme.css.ts`).
- **FDS Architecture (Feature-Oriented Domain Architecture).** O projeto segue os princípios da FDS, com organização orientada a features e estruturas de domínio reutilizáveis. Referência: [Feature-Oriented Domain Architecture for Scalable Ecosystems](https://github.com/ItalyChristian/feature-oriented-domain-architecture-for-scalable-ecosystems).
- **TanStack Query para estado de servidor.** O `useTickets()`, `useUsers()` e `useCategories()` compartilham cache entre as telas, eliminando `useEffect` de fetch e requisições duplicadas.
- **Data de referência centralizada.** Todo cálculo de SLA usa o `meta.agora` do JSON (via `useReferenceDate()`), garantindo que os prazos sejam calculados com o "relógio oficial" do sistema, e não com a data real do navegador.
- **Autenticação simulada com `sessionStorage`.** A tela inicial permite selecionar um perfil (gestor, consultor ou cliente). A sessão por aba permite testar dois perfis simultaneamente; o roteamento por perfil é centralizado em `app/dashboard/page.tsx`.
- **WebSocket planejado.** A estrutura está preparada para receber eventos em tempo real (`chamado.aberto`, `status.alterado`, `mensagem.adicionada`), mas a integração não foi concluída nesta versão.

## Gaps conhecidos

- **WebSocket não integrado.** A tabela e os KPIs são atualizados apenas no carregamento inicial. A integração de eventos em tempo real ficou para uma próxima iteração.
- **Redistribuição de chamados não implementada.** O botão "Redistribuir Chamados" existe no `TeamWorkload`, mas está desabilitado.
- **Formulário de abertura de chamado não implementado.** A base de componentes está pronta, mas a tela de criação ainda não foi construída.
- **Testes automatizados não configurados.** Recomenda-se rodar `yarn lint` e `yarn build` para validar o projeto.
- **Paginação client-side.** A tabela pagina no frontend (10/25/50 itens por página). Em produção, a paginação deveria vir da API.

## Tempo aproximado de implementação

Tempo aproximado de implementação: ~16 horas. Isso inclui a modelagem de tipos, a arquitetura de componentes, os protótipos e a refatoração para Vanilla Extract.

## Ferramentas de IA e histórico do repositório

- **Deepseek (assistente de IA) foi utilizado como parceiro de arquitetura e prototipagem.** Os protótipos iniciais de layout (dashboard do gestor, dashboard do consultor, tela de seleção de perfil, tabela de chamados) foram gerados pelo Deepseek e serviram de **base para o desenvolvimento da versão final**. A partir desses protótipos, o código foi refatorado para Vanilla Extract, tipagem forte e separação de responsabilidades.
- **Deepseek também auxiliou na padronização de tokens de design.** As cores de status (neutral/info/success/warning/danger), a base visual de badges e o mapeamento semântico de status/prioridade foram definidos em conjunto.
- **Deepseek contribuiu para a refatoração de hooks.** A separação entre `useManagerKpis`, `useOperatorKpis`, `useTeamWorkload` e `useTeamScope` foi desenhada para eliminar `useEffect` e centralizar a lógica de cálculo.
- **Documentação e decisões arquiteturais** foram discutidas e registradas em conjunto, incluindo a escolha de `enum` + `nativeEnum` para prioridade/status, o uso de `IanaTimeZone` como `string`, e a centralização do "relógio oficial" via `useReferenceDate`.
- **GitHub Copilot** foi utilizado para auxiliar em trechos pontuais (autocompletar, sugestões de sintaxe). A arquitetura central foi definida por mim, com o Deepseek atuando como parceiro de discussão e prototipagem.

> **Nota de transparência:** o link da FDS Architecture foi mantido como referência do modelo arquitetural adotado. A estrutura desta documentação foi inspirada em READMEs de projetos open-source de referência.

---

## Estrutura de pastas (resumo)

```
src/
├── app/                    # Rotas Next.js (App Router)
│   └── dashboard/
│       ├── page.tsx        # "Porteiro" — decide qual view renderizar
│       └── _views/         # ManagerView, OperatorView, ClientView
├── entities/               # Domínio (Ticket, User, SLA, Categoria)
├── features/               # Features por contexto
│   ├── team/               # TeamOverview, TeamWorkload, hooks
│   ├── operator/           # OperatorOverview, hooks
│   └── tickets/            # TicketsTable, filtros, colunas
├── mocks/                  # dados.json + mock DB
├── shared/                 # Componentes, hooks, estilos compartilhados
│   ├── components/         # KpiCard, WorkloadCard, StatusBadge, etc.
│   ├── contexts/           # session.context (auth mockada)
│   ├── hooks/              # useReferenceDate
│   └── styles/             # theme.css.ts, tokens, badge-base.css.ts
└── layout/                 # AppShell, Subheading, Navbar
```

## Melhorias planejadas

---

### Gaps de requisito (não implementados)

#### 1. Autenticação real
**Gap:** o sistema **não possui autenticação de verdade**. A tela inicial (`/`) permite selecionar um perfil (gestor, consultor ou cliente) a partir de uma lista mockada, e a sessão é persistida em `localStorage`. Não há login, senha, JWT, OAuth, refresh token ou controle de sessão no backend.

**Por que ficou de fora:** o desafio tinha como foco a área de chamados em React, e a autenticação exigiria um backend real (fora do escopo do mock). A escolha foi **simular a sessão** para permitir que o avaliador testasse os três perfis rapidamente.

**O que seria feito:** integrar com um provedor de auth (NextAuth/Auth.js ou backend próprio), com rotas protegidas por middleware, e o `AuthContext` passaria a consumir o token real em vez do `localStorage`.

#### 2. Visão consolidada do chamado para o cliente
**Gap:** o requisito menciona que a cliente Helena *"quer entender o que aconteceu sem ter que ler tudo de novo"*. A implementação atual exibe a **conversa completa** no chat, mas **não há uma visão consolidada** (timeline de status, resumo do que mudou, histórico de atribuições) que permita ao cliente entender o andamento sem ler todas as mensagens.

**Por que ficou de fora:** priorizei a conversa em tempo real e a distinção entre mensagem pública e nota interna. A timeline consolidada ficou para uma segunda iteração.

**O que poderia ser feito:** uma aba ou seção "Histórico" no `ChatPanel` (visível apenas para o cliente), com:
- Linha do tempo de status (aberto → em atendimento → resolvido → fechado).
- Última resposta do consultor em destaque.
- Resumo do "estado atual" no topo.
- Filtro para "só mostrar o que mudou desde a última visita".

#### 3. Internacionalização (i18n)
**Gap:** o sistema está **apenas em português**, mas existem clientes em Lisboa (`pt-PT`) e Chicago (`en-US`). O `locale` do usuário é armazenado no `User`, mas **não é usado** para traduzir a interface.

**Por que ficou de fora:** o esforço de i18n (extrair strings, configurar `next-intl` ou `react-i18next`, traduzir para `en-US`) é alto e não estava no caminho crítico do desafio.

**O que seria feito:** adotar `next-intl` (compatível com Server Components) e extrair todas as strings para arquivos de tradução (`pt-BR.json`, `pt-PT.json`, `en-US.json`).

---

### Melhorias de polimento (funcionais, mas refináveis)

#### 4. Definição de categoria na abertura de chamado
**Situação atual:** o formulário de criação de chamado exige que o **cliente escolha uma categoria** (ex: "Acesso e senhas", "ERP", "Rede e VPN"). O requisito, porém, menciona que o cliente **não deveria precisar saber** o que é categoria, grupo de atendimento ou prioridade interna.

**Por que mantivemos assim:** o próprio requisito também menciona que a Helena *"às vezes abre um chamado novo que é o mesmo problema de um que já está fechado"*. Para permitir esse comportamento (sugerir chamados similares, redirecionar para o antigo), o sistema precisa de **algum nível de categorização**.

**O que poderia ser feito:** substituir o select de categoria por uma **classificação automática** (baseada no texto do título/descrição, via NLP ou palavras-chave) ou uma **sugestão inteligente** ("Parece que você já abriu um chamado similar sobre isso. Deseja reabrir?"). A categoria ficaria oculta para o cliente e seria atribuída pelo backend.

#### 5. Alteração de status com modal e evidências
**Situação atual:** o botão "Mudar Status" no `ChatHeader` usa **inputs inline** (select de status + motivo). O fluxo é funcional, mas o motivo é **obrigatório** para qualquer mudança de status, o que gera atrito (ex: "Em atendimento" → "Resolvido" pedir motivo pode ser redundante).

**O que seria feito:**
- Transformar o fluxo em um **modal** (mais espaço para justificativa, confirmação clara).
- **Permitir anexar evidências** (ex: print de tela, log) opcionalmente.
- **Refinar a matriz de transições**: algumas mudanças de status não deveriam exigir motivo (ex: "Em atendimento" → "Aguardando cliente" é autoexplicativo). Outras deveriam (ex: "Resolvido" → "Reaberto" exige justificativa).
- Adicionar **validação contextual** (ex: não permitir "Fechado" sem "Resolvido" antes).

#### 6. Carga da Equipe (visão do gestor)
**Situação atual:** a seção "Carga da Equipe" mostra cada consultor com uma barra de progresso relativa ao **maior volume da equipe** (normalização). Funciona, mas o significado da barra não é autoexplicativo: uma barra em 85% significa "85% do maior volume", não "85% da capacidade do consultor".

**O que poderia feito:**
- Definir uma **capacidade máxima por consultor** (ex: 20 chamados simultâneos) e mostrar a barra em relação a essa capacidade.
- Adicionar **alertas visuais** (vermelho = acima da capacidade, amarelo = no limite, verde = ocioso).
- Mostrar **tendência** (quantos chamados o consultor resolveu nas últimas 24h) para dar contexto.

#### 7. Estilização da tela de "Novo Chamado" e botões de navegação
**Situação atual:** a tela de "Novo Chamado" e os botões "Voltar para a Dashboard" / "Voltar para a fila" são **funcionais**, mas a estilização não ficou consistente com o restante do sistema (espaçamento, alinhamento, hierarquia visual).

**O que seria feito:** revisar o layout da tela de criação (formulário em duas colunas, agrupamento lógico de campos) e padronizar os botões de navegação em um componente `BackButton` com tamanho, cor e ícone consistentes.

#### 8. Cobertura completa de fuso horário
**Situação atual:** as melhorias de fuso horário foram implementadas no **Header principal** (`Subheading`) e no **cabeçalho do chat** (`ChatHeader`), exibindo a abreviação do fuso (ex: `BRT`, `WET`) ao lado das datas.

**O que falta:** outros locais ainda exibem datas sem indicação explícita de fuso:
- **Lista de chamados** (`TicketList`): o prazo na sidebar não mostra o fuso.
- **Tabela do gestor** (`TicketsTable`): a coluna de SLA não mostra o fuso.
- **Notificações**: o horário das notificações não exibe o fuso.

**O que seria feito:** aplicar o `formatDateTimeWithTz` em todos os pontos que exibem data/hora, garantindo consistência global.

> 📸 **Nota sobre os prints:** as imagens e vídeos anexados ao README foram capturados **antes** da implementação das melhorias de fuso horário e do sistema de notificações. Por isso, eles não refletem o estado atual do repositório.

#### 9. Centralização de erros e feedbacks
**Situação atual:** os erros de API são tratados com `console.error` e, em alguns casos, com `toast.error`. Não há um **padrão visual unificado** para erros de formulário, erros de rede e estados vazios.

**O que seria feito:** criar um `ErrorBoundary` global + um componente `ErrorState` reutilizável, e padronizar os toasts de erro (com ação "tentar novamente").

---
