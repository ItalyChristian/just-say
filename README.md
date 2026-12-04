# Just Say — Sistema de Gestão de Chamados (ITSM)

Sistema de help desk para gestão de chamados de TI, com visões específicas para gestores, consultores e clientes. Este é um projeto de portfólio baseado em um desafio técnico, com foco em arquitetura escalável, tipagem forte e experiência do usuário.

**Sobre os dados:** todos os dados do mock foram recriados do zero. Nenhum nome, empresa, e-mail, data ou ID do conjunto original foi preservado. Apenas o **esquema** do arquivo JSON (campos, tipos, relacionamentos e enums) foi mantido, para que a aplicação continue funcionando exatamente como projetada.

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

## Demo

Página inicial

<img width="837" height="549" alt="Captura de tela 2026-11-21 214613" src="https://github.com/user-attachments/assets/6c7e6f68-d81d-492a-9bb7-4698088f9619" />

Dashboard - Visão do Cliente
<img width="1362" height="631" alt="Visão-Cliente-Captura de tela 2026-11-21 221546" src="https://github.com/user-attachments/assets/89071536-6477-494f-8b66-755e965a189d" />

Dashboard - Visão do Gestor

https://github.com/user-attachments/assets/04e24f25-aa82-4d04-8828-26b613b08065

Notificações e Chat em tempo real

https://github.com/user-attachments/assets/50e53f98-b02e-4260-b0f6-92f30d97575d

https://github.com/user-attachments/assets/d1b4ce34-eefe-419f-92fa-999625f0f52c

Abertura de chamado

https://github.com/user-attachments/assets/3e121b32-ff9d-4a01-b4e3-55f2ce328580

Busca chamado não atribuído -> Atribuição de chamado -> Definição de categoria

https://github.com/user-attachments/assets/4d4c11dd-3ba3-4a2a-b891-965eb23c3103

Resposta ao chamado -> Mudança de status

https://github.com/user-attachments/assets/c17532cf-c684-47da-a6c8-650d7c3531b0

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

- [ ] Rodar `yarn install --frozen-lockfile`, `yarn lint` e `yarn build` para garantir que o projeto está íntegro.
