# Decisões técnicas

Este documento registra as principais decisões de arquitetura, bibliotecas e padrões adotados no projeto JustSay, com a justificativa de cada uma. O objetivo é fornecer contexto para quem for avaliar ou evoluir o sistema, alinhado aos requisitos do desafio (estabilidade, manutenibilidade de longo prazo, foco em tempo real e separação de responsabilidades).

---

## 1. Estilização

### 1.1. Escolha da solução de estilização com **[Vanilla Extract](https://vanilla-extract.style/documentation/getting-started)**

Os principais motivos:

- **Zero-runtime:** os estilos são gerados durante o build, sem necessidade de executar uma biblioteca de CSS-in-JS em runtime.
- **Compatibilidade com Server Components:** permite estilizar componentes sem introduzir uma dependência de Client Components ou adicionar `'use client'` exclusivamente por causa da estilização.
- **TypeScript:** oferece tipagem estática para estilos, temas, variáveis e composição.
- **Organização e escalabilidade:** facilita a criação de tokens, temas, variantes e estilos reutilizáveis, mantendo uma boa separação de responsabilidades.

CSS Modules também seria uma alternativa válida, especialmente pela simplicidade e proximidade com o CSS tradicional. Entretanto, Vanilla Extract oferece recursos adicionais de tipagem e composição que favorecem a organização de uma arquitetura de estilos mais escalável.

### 1.2. Escolha do bundler: Webpack em vez de Turbopack

Embora o Next.js 16 utilize Turbopack por padrão, optei por manter **Webpack** neste projeto.

A integração do Vanilla Extract com Turbopack ainda é identificada como experimental em sua documentação oficial, enquanto a integração tradicional com Webpack já possui suporte estabelecido.

Considerando o requisito de priorizar tecnologias estáveis, previsibilidade e manutenção de longo prazo, optamos por não introduzir uma integração experimental apenas para utilizar o bundler padrão do Next.js.

Essa decisão também evita dependências de APIs instáveis e mantém a configuração alinhada à integração oficialmente documentada do Vanilla Extract.

Referência: [Vanilla Extract — Next.js Integration](https://vanilla-extract.style/documentation/integrations/next/)

---

## 2. Componentes de UI

### 2.1. Uso do **[Radix UI Themes](https://www.radix-ui.com/themes/docs/overview/getting-started)**

A decisão de adotar o Radix UI Themes (e não criar componentes base do zero) se apoia em três pilares: **acessibilidade**, **comportamento** e **manutenibilidade**.

#### Acessibilidade nativa

Componentes interativos (buttons, dialogs, dropdowns, selects, tables) exigem uma série de atributos ARIA, gerenciamento de foco, navegação por teclado, `aria-expanded`, `aria-controls`, `role`, etc. O Radix implementa esses padrões de forma consistente e testada, seguindo as diretrizes WAI-ARIA.

Criar esses comportamentos manualmente seria:

- **Propenso a erros** (esquecer `aria-*`, não fechar dropdown com `Escape`, não devolver foco ao elemento anterior).
- **Trabalhoso** (teria que testar em leitores de tela, teclado, mobile).
- **Difícil de manter** (cada componente novo exige retestar tudo).

#### Padrão `BaseButton` + `forwardRef`

O Radix já entrega o padrão recomendado de componentes React:

```tsx
// Exemplo: Button do Radix
type ButtonElement = React.ElementRef<typeof BaseButton>;
interface ButtonProps extends React.ComponentPropsWithoutRef<
  typeof BaseButton
> {}
const Button = React.forwardRef<ButtonElement, ButtonProps>(
  ({ className, ...props }, forwardedRef) => (
    <BaseButton
      {...props}
      ref={forwardedRef}
      className={classNames("rt-Button", className)}
    />
  ),
);
```

Isso significa que:

- O componente **herda todas as props nativas** do elemento HTML (`onClick`, `disabled`, `type`, `aria-*`, etc.).
- O **ref é repassado corretamente** (`forwardRef`), permitindo que o consumidor acesse o DOM quando necessário.
- O **className** é mesclado com a base do Radix, permitindo customização via Vanilla Extract.

Se fôssemos criar esse boilerplate do zero para cada componente, o projeto teria um **custo inicial alto** e um **risco grande de divergir** dos padrões de acessibilidade. O Radix resolve isso com uma API simples.

#### Composição sem acoplamento visual

Apesar do Radix trazer estilos base, ele permite **customização total**. No JustSay, aplicamos o Vanilla Extract por cima para alinhar ao design system (cores, tipografia, espaçamento). Isso combina o melhor dos dois mundos:

- **Comportamento e acessibilidade:** Radix.
- **Identidade visual:** Vanilla Extract.

#### Referências

- [Radix Themes — Getting Started](https://www.radix-ui.com/themes/docs/overview/getting-started)
- [Radix Themes — Table](https://www.radix-ui.com/themes/docs/components/table)

### 2.2. Data Table: **PrimeReact**

Para a tabela de chamados do gestor (com filtros, ordenação e paginação), adotamos o **[PrimeReact](https://primereact.org/datatable/)**.

**Por quê?**

- **Componente completo e maduro:** o `DataTable` do PrimeReact já traz, nativamente, paginação, ordenação, filtros por coluna, seleção de linhas e exportação. Não precisamos montar essa lógica do zero (como faríamos com TanStack Table + Radix).
- **Acessibilidade e internacionalização:** o componente já lida com ARIA, navegação por teclado e formatação de textos (ex: "Mostrando X a Y de Z").
- **Integração com o design system:** o PrimeReact permite customização via `className` e CSS variables, o que nos permite alinhar ao Vanilla Extract (cores, tipografia, espaçamento) sem perder a identidade do JustSay.
- **Estabilidade:** é uma biblioteca consolidada, amplamente usada em aplicações corporativas, com API estável.

**Trade-off:** o PrimeReact carrega um pouco mais de CSS e JS do que uma abordagem headless (TanStack Table). No entanto, para o escopo do desafio (uma tabela com filtros e paginação), a economia de tempo e a robustez do componente superam esse custo.

**Alternativas descartadas:**

- **shadcn/ui + TanStack Table + Radix:** abordagem moderna, mas exigiria montar a tabela, os filtros e a paginação manualmente (mais código, mais tempo).
- **Radix Themes — Table + lógica manual:** o Radix fornece a estrutura semântica, mas não a lógica de paginação/ordenação/filtros. Teríamos que implementar tudo.

**Referências:**

- [PrimeReact — DataTable](https://primereact.org/datatable/)

---

## 3. Formulários e Validação

### 3.1. **[Zod](https://zod.dev/)**

Adotado para **validação de dados em runtime** e **tipagem derivada**.

Motivos:

- **Fonte única da verdade:** um schema gera o tipo TypeScript (`z.infer<typeof schema>`) e valida em runtime. Evita duplicação entre `interface` e validação.
- **Integração com React Hook Form:** via `zodResolver`.
- **Mensagens de erro personalizáveis** (em português, com contexto).
- **Validação de dados de API:** mesmo que o backend mude, o schema garante que o frontend não quebre silenciosamente.

No JustSay, usamos Zod para:

- Validar respostas da API (ex: `Ticket`, `User`, `Message`).
- Tipar formulários de criação/edição.
- Validar enums (`z.nativeEnum(SlaStatus)`).

> ⚠️ **Nota:** o React Hook Form **não** foi implementado neste escopo. Os formulários do JustSay (ex: filtros da tabela, composer do chat) usam estado local (`useState`) e validação simples. O Zod permanece como camada de validação de dados de API e tipagem, independente do gerenciamento de formulários.

---

## 4. Estado de Servidor e Tempo Real

### 4.1. **[TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)**

Adotado para gerenciamento de **estado de servidor** (dados assíncronos, cache, invalidação).

Motivos:

- **Cache compartilhado:** `useTickets()` e `useUsers()` são chamados em vários componentes, mas a requisição ocorre **uma vez**. Todos os consumidores compartilham o cache.
- **Invalidação declarativa:** quando chega um evento de WebSocket (`chamado.aberto`, `status.alterado`), invalidamos a query específica e o TanStack refaz o fetch automaticamente.
- **Estados prontos:** `isLoading`, `isPending`, `isError`, `data`, `dataUpdatedAt` — não precisamos gerenciar manualmente.
- **Sem `useEffect` para fetch:** eliminamos o anti-padrão de `useEffect` + `useState` para buscar dados.

**Decisão de mock:** a API simulada (`http-client.lib.ts`) é consumida pelo TanStack Query exatamente como uma API real seria. Isso facilita a migração para o backend real (basta trocar a URL).

### 4.2. **Mock de WebSocket (`EventTarget`)**

Para simular eventos em tempo real sem um servidor WebSocket real, usamos uma classe `WebSocketMock` baseada em `EventTarget`.

Motivos:

- **API familiar:** `addEventListener` / `dispatchEvent` é o mesmo padrão do `WebSocket` nativo.
- **Fácil de migrar:** trocar `WebSocketMock` por `new WebSocket(url)` no futuro é trivial (mesma interface de subscribe).
- **Determinístico para testes:** podemos emitir eventos manualmente (`websocketMock.emit(...)`).

Os eventos simulados seguem o contrato do requisito:

- `chamado.aberto`
- `chamado.atribuido`
- `mensagem.adicionada`
- `status.alterado`
- `usuario.digitando` (extra)

---

## 5. Gerenciamento de Estado de UI

### 5.1. Estado local (`useState`) para UI, **não** para servidor

Decisão explícita: **estado de servidor** vai para o TanStack Query; **estado de UI** (ex: `selectedTicketId`, `menuOpen`, `filter`) fica em `useState` local.

Motivos:

- **Simplicidade:** não introduzimos Redux/Zustand/Jotai para um projeto desse porte.
- **Coesão:** o estado de UI mora no componente que o usa, evitando "estado global inflado".
- **Fácil de mover:** se um dia precisar compartilhar (ex: `selectedTicketId` em várias telas), extraímos para um Context ou Zustand.

### 5.2. `useSyncExternalStore` para `localStorage` (estado de leitura de mensagens)

O "estado de leitura" das mensagens (quais tickets foram lidos) é persistido em `localStorage` e sincronizado entre abas via `useSyncExternalStore`.

Motivos:

- **Fonte da verdade:** o `localStorage` é o "servidor" desse estado; o React apenas reflete.
- **Sincronização entre abas:** `useSyncExternalStore` + `storage` event garante que, se uma aba marca como lido, a outra também vê.
- **Sem `useEffect` de sincronização:** o React sabe quando re-renderizar de forma atômica.

### 5.3. `useReferenceDate` centraliza o "relógio oficial"

Todo cálculo de SLA (deadlines, "em risco", "excedido", "tempo médio") usa uma **data de referência** vinda do `meta.agora` do mock.

Motivos:

- **Determinismo:** o mock é de 2026. Se usássemos `new Date()`, todos os prazos pareceriam "estourados" (ou todos no futuro). A data de referência garante que o sistema "vive" no tempo do mock.
- **Fonte única:** um hook (`useReferenceDate`) retorna `{ date, iso, timezone, formatted }`. Todos os componentes consomem daqui.
- **Migração fácil:** quando houver backend, basta trocar a fonte do `meta.agora` por uma chamada de API.

---

## 6. Mocks e Dados

### 6.1. `dados.json` estático + DB em memória

- O `dados.json` é **fonte da verdade** para tickets, usuários, categorias, grupos e SLA.
- O "banco" (`tickedMockDb`, `userMockDb`, `messagesMockDb`) é um wrapper em memória que lê do JSON e mantém alterações em memória (ex: novas mensagens).
- **Por quê?** O JSON reflete o cenário "realista" do desafio; o DB em memória permite simular mutações (ex: enviar mensagem) sem precisar de servidor.

### 6.2. Mensagens geradas a partir da descrição do ticket

O `messagesMockDb` gera a **primeira mensagem** de cada ticket a partir do `ticket.descricao`. Isso garante que a **prévia na lista** (que lê `ticket.descricao`) e a **primeira mensagem do chat** sejam **consistentes**.

**Por quê?** Sem isso, o usuário veria uma prévia na lista e um chat vazio ao abrir o ticket — comportamento confuso.

### 6.3. Mock de sessão (autenticação simulada)

Não há autenticação real (nem backend de auth). A tela inicial (`/`) permite selecionar um perfil (`gestor`, `consultor`, `cliente`), que é persistido em `localStorage`.

**Por quê?**

- **Demonstração dos 3 perfis:** o avaliador pode trocar de perfil e ver as diferentes telas.
- **Baixo custo:** um `User` no `localStorage` + Context é suficiente.
- **Fácil de migrar:** trocar por um `AuthProvider` real (JWT, OAuth) é uma mudança localizada.

---

## 7. Padrões de Código e Arquitetura

### 7.1. FDS Architecture (Feature-Oriented Domain Architecture)

O projeto segue os princípios da FDS, com organização orientada a features e estruturas de domínio reutilizáveis.

Referência: [Feature-Oriented Domain Architecture for Scalable Ecosystems](https://github.com/ItalyChristian/feature-oriented-domain-architecture-for-scalable-ecosystems)

Estrutura:

- `app/` — rotas Next.js (App Router).
- `entities/` — domínio puro (Ticket, User, Message, SLA).
- `features/` — features por contexto (chat, tickets, team, operator).
- `shared/` — componentes, hooks, estilos e utilitários compartilhados.
- `layout/` — shells (AppShell, Header) e layout global.
- `mocks/` — dados mockados (JSON, DB em memória).

### 7.2. Separação entre regra de negócio e apresentação

Decisão explícita:

- **Hooks** (`useManagerKpis`, `useOperatorKpis`, `useTeamWorkload`, `useTypingState`) encapsulam lógica de negócio e cálculo.
- **Componentes** recebem **dados prontos** e só renderizam.
- **Helpers puros** (`getOperatorCardVisuals`, `format-date`, `time-window`) isolam transformações testáveis.

**Por quê?** Facilita testes, evita "componentes-deus" e mantém a UI desacoplada das regras.

### 7.3. `findById` vs `Map`: escolha baseada em volume

- **1-2 buscas:** `findById` (O(n), simples, legível).
- **N buscas (tabelas, listas, mensagens):** `Map` (O(1) por lookup, criado uma vez com `useMemo`).

**Decisão registrada** para evitar o anti-padrão de usar `find` dentro de `.map()` (O(n × m)).

### 7.4. `enum` do TypeScript + `z.nativeEnum` para enums de domínio

Optamos por manter `enum` do TS (ex: `SlaStatus`, `SlaPriority`, `UserRole`) e usá-los no Zod via `z.nativeEnum`.

**Por quê?**

- **Legibilidade no uso:** `SlaPriority.CRITICAL` é mais expressivo que `"critica"`.
- **Fonte única:** o enum serve TS e Zod.
- **Type-safety:** adicionar um valor ao enum força o compilador a exigir o mapeamento em todos os `Record<SlaStatus, ...>` (labels, badges, etc.).

A alternativa moderna (`as const` + `z.enum`) é válida para listas simples, mas sacrifica legibilidade em pontos de uso. Para um domínio rico como ITSM, o enum vence.

### 7.5. `IanaTimeZone` como `string` (não enum)

Fusos horários são definidos pela IANA e evoluem (fusos são criados/deprecados). O mock já contém valores fora do enum original (`America/Manaus`, `America/Recife`). Tipar como `string` semântica (`IanaTimeZone`) evita manutenção de enum e é aceito pelo `date-fns-tz`.

### 7.6. Formatação de datas centralizada (`format-date.ts`)

Todas as formatações (`formatDateTime`, `formatTime`, `formatDateKey`, `formatDateLong`) ficam em `shared/utils/format-date.ts`.

**Por quê?**

- **Consistência visual** (mesmo formato em todo o app).
- **Manutenção** (mudou o padrão, muda em um lugar).
- **Testabilidade** (funções puras).

### 7.7. Janelas de tempo centralizadas (`time-window.ts`)

Constantes como `SLA_RISK_WINDOW_HOURS = 2` e helpers como `addHours`, `isOverdue`, `isWithinRiskWindow` ficam em `shared/utils/time-window.ts`.

**Por quê?**

- **Regra de negócio centralizada:** se a janela de risco mudar de 2h para 4h, muda **um lugar**.
- **Legibilidade:** `addHours(now, 2)` é melhor que `now + 2 * 60 * 60 * 1000`.
- **Semântica:** `isOverdue(deadline, now)` comunica a intenção.

---

## 8. Outras bibliotecas

### 8.1. `clsx` — concatenação condicional de classes

Biblioteca minimalista (sem runtime de CSS) para juntar classes condicionalmente:

```ts
clsx("base", isActive && "active", isDanger && "danger");
```

**Por quê?** Evita `[a, b, c].filter(Boolean).join(" ")` repetido. Como o projeto usa Vanilla Extract (classes estáticas), o `clsx` só faz a composição final — não interfere na estilização.

### 8.2. `date-fns` + `date-fns-tz` — manipulação e formatação de datas

- `date-fns`: funções puras para datas (diferença, formatação, parsing).
- `date-fns-tz`: formatação em um fuso específico (`formatInTimeZone`), essencial para usuários em fusos diferentes.

**Por quê?** O mock tem usuários em `America/Sao_Paulo`, `Europe/Lisbon`, `America/Manaus`, etc. Formatar com `toLocaleString()` usaria o fuso do **navegador**, não o do **usuário logado**. O `date-fns-tz` respeita o `zoneinfo` do usuário.

### 8.3. `react-toastify` — feedback de ações

Usado para notificações rápidas (ex: erro ao assumir chamado, sucesso ao enviar mensagem).

**Por quê?** Simples, acessível, com boa integração React. Evita criar um sistema de toast do zero.

### 8.4. `lucide-react` — ícones

Ícones SVG otimizados, tree-shakeable.

**Por quê?** Consistência visual, leveza e variedade para os ícones do JustSay (status, ações, indicadores).

---

## 9. Decisões de UX

### 9.1. Redirecionamento único em `/dashboard`

Todas as telas autenticadas vivem em `/dashboard`. O `app/dashboard/page.tsx` funciona como "porteiro": lê o `user.perfil` e renderiza a view correta (`ManagerView`, `OperatorView`, `ClientView`).

**Por quê?**

- **Fonte única de verdade** para roteamento por perfil.
- **Segurança visual** (não há rotas `/manager`, `/operator` que possam ser acessadas diretamente).
- **Fácil de adicionar novos perfis** (basta um `case` no `switch`).

### 9.2. Chat com estado local (Opção B) — trade-off documentado

O `selectedTicketId` é mantido em `useState` local no `ChatAreaShell`. **Consequência:** ao dar F5, o ticket selecionado é perdido.

**Por quê escolhemos assim?**

- **Simplicidade** (não precisamos de `/chat/[ticketId]` para o fluxo principal).
- **Fácil de migrar** (trocar `useState` por `useSearchParams` + `router.push` é localizado).

**Trade-off registrado:** para produção, o ideal é usar URL (`/chat/[ticketId]`) para permitir links compartilháveis e persistência após refresh.

### 9.3. Notificações do cliente: filtragem explícita

Notificações são geradas **apenas** para eventos visíveis ao cliente:

- ✅ `mensagem.adicionada` com `tipo: "public"`.
- ✅ `status.alterado`.
- ❌ `mensagem.adicionada` com `tipo: "internal"` (nota interna).
- ❌ `chamado.atribuido` (mudança de responsável).
- ❌ Adição/remoção de categoria.

**Por quê?** O cliente não deve ver informações internas da operação. Essa filtragem é aplicada **na origem** (no hook de notificações), não na UI.

---

## 10. Gaps conhecidos e trade-offs

- **WebSocket mockado:** a integração com um servidor real não foi feita (escopo do desafio). A arquitetura está pronta para a migração (mesma interface de `subscribe`).
- **Paginação client-side:** a tabela pagina no frontend. Em produção, a paginação deveria vir da API.
- **`useQueries` no chat (N+1):** o `ChatAreaShell` busca mensagens de todos os tickets visíveis em paralelo. Em produção, o ideal é um endpoint `GET /messages?ticketIds=...`.
- **Sem testes automatizados:** o projeto não inclui suíte de testes. As funções puras (formatação, cálculos de SLA, helpers) foram desenhadas para serem facilmente testáveis.
- **Notificações via `localStorage`:** o estado de "lido/não lido" é persistido localmente. Em produção, deveria vir do backend.

---

## Referências

- [Vanilla Extract](https://vanilla-extract.style/documentation/getting-started)
- [Radix UI Themes](https://www.radix-ui.com/themes/docs/overview/getting-started)
- [Radix Themes — Table](https://www.radix-ui.com/themes/docs/components/table)
- [PrimeReact — DataTable](https://primereact.org/datatable/)
- [Zod](https://zod.dev/)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)
- [Feature-Oriented Domain Architecture](https://github.com/ItalyChristian/feature-oriented-domain-architecture-for-scalable-ecosystems)
