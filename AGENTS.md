# AGENTS.md

Diretrizes arquiteturais, padrões de código e regras de qualidade para este repositório.
Este documento tem como foco principal a aplicação interna em **`/app`** (agenda e gestão para fisioterapia).

## 1. Visão Geral e Contexto do Projeto

- **Landing Page (`/`, `/contato`)**: conteúdo institucional em `components/pages/root/` e classes `.landing-*` em `app/globals.css`. Não deve ditar a arquitetura de `/app` e só deve ser alterada quando explicitamente solicitado.
- **Aplicação (`/app/*`)**: aplicação web **mobile-first** (shell com navegação inferior fixa de `max-w-[480px]` em `app/app/layout.tsx`), composta atualmente pelos módulos:
  - `home` (`/app/home`) — Início
  - `patients` (`/app/patients`) — Pacientes
  - `schedule` (`/app/schedule`) — Agenda
  - `finances` (`/app/finances`) — Finanças
  - `menu` (`/app/menu`) — Menu
- **Autenticação (`/login`)**: área reservada em `app/login/` e `components/pages/login/`.
- **Idioma da UI**: Português do Brasil (`lang="pt-BR"`). Textos voltados ao usuário devem estar em pt-BR; nomes de arquivos, pastas, tipos, variáveis, funções e componentes devem estar em **inglês** (`kebab-case` para arquivos/pastas, `PascalCase` para componentes/tipos, `camelCase` para funções/variáveis).

## 2. Stack Tecnológica

- **Framework**: Next.js 16 (App Router) com **compilação estática** (`output: "export"`).
- **UI & Linguagem**: React 19 + TypeScript 5 (`strict: true`, alias `@/*` apontando para a raiz `./*`).
- **Estilização**: Tailwind CSS v4 + variáveis CSS (OKLCH) em `app/globals.css` + utilitário `cn()` em `lib/utils.ts`.
- **Componentes Base**: Shadcn UI (`style: "base-vega"`, baseado em `@base-ui/react`), ícones `lucide-react`, variantes com `class-variance-authority` (`cva`).
- **Qualidade & Deploy**: ESLint 9 (`eslint-config-next/core-web-vitals` e `eslint-config-next/typescript`) e deploy estático no GitHub Pages (`./out`) via `.github/workflows/nextjs.yml`.

## 3. Restrições de Exportação Estática (Obrigatório)

Como `next.config.ts` define `output: "export"` e `images: { unoptimized: true }`:

- **Proibido** criar `app/api/**` (Route Handlers), Server Actions (`"use server"`), `middleware.ts` ou depender de SSR em tempo de execução (`cookies()`, `headers()`, `noStore()`).
- **Evitar** rotas dinâmicas (`[id]`) que não sejam conhecidas em tempo de build; para detalhes de paciente/agendamento em `/app`, prefira parâmetros de query (`?id=...`), drawers/sheets ou estado de cliente. Se uma rota dinâmica for indispensável, ela deve implementar `generateStaticParams`.
- **Interatividade e dados dinâmicos** devem usar Client Components (`"use client"`) isolados na menor subárvore possível, mantendo `page.tsx` e `layout.tsx` leves e compatíveis com pré-renderização estática.
- Ao usar `useSearchParams()`, envolva o componente cliente em `<Suspense>` para evitar falha no `next build`.
- **Não** usar `next/image` esperando otimização no servidor; imagens estáticas devem funcionar com `unoptimized: true`.

## 4. Estrutura de Pastas e Fronteiras Arquiteturais

Respeite estritamente a separação de pastas já estabelecida no projeto:

```text
app/
├── layout.tsx                  # Layout raiz (fontes, metadata, html pt-BR)
├── globals.css                 # Tokens Tailwind v4 e tema Shadcn
├── page.tsx                    # Rota "/" (delega para components/pages/root/)
├── contato/page.tsx            # Rota "/contato"
├── login/                      # Rota "/login"
└── app/
    ├── layout.tsx              # Shell de "/app" (renderiza Navigation)
    ├── home/page.tsx           # Entrypoint fino -> components/pages/app/home/
    ├── patients/page.tsx       # Entrypoint fino -> components/pages/app/patients/
    ├── schedule/page.tsx       # Entrypoint fino -> components/pages/app/schedule/
    ├── finances/page.tsx       # Entrypoint fino -> components/pages/app/finances/
    └── menu/page.tsx           # Entrypoint fino -> components/pages/app/menu/

components/
├── ui/                         # Primitivos Shadcn UI (gerenciados pela CLI)
├── custom/                     # Componentes compostos reutilizáveis entre rotas
├── layout/                     # Estruturas e wrappers de layout (ex.: centralizer.tsx)
└── pages/
    ├── root/                   # Landing page (escopo isolado)
    ├── login/                  # Tela de login
    └── app/
        ├── home/               # Componentes, hooks e helpers exclusivos de home
        ├── patients/           # Componentes, hooks e helpers exclusivos de patients
        ├── schedule/           # Componentes, hooks e helpers exclusivos de schedule
        ├── finances/           # Componentes, hooks e helpers exclusivos de finances
        └── menu/               # Componentes, hooks e helpers exclusivos de menu

lib/
└── utils.ts                    # Funções utilitárias puras e compartilhadas (ex.: cn)
```

### Regras de Fronteira

1. **`app/app/**/page.tsx` deve ser um entrypoint fino**: apenas compõe/renderiza o componente principal da página em `components/pages/app/<feature>/`. Sem lógica de negócio, estados complexos ou marcação extensa dentro de `app/`.
2. **`components/ui/` é sagrado para primitivos Shadcn**:
   - Adicione novos componentes via CLI do Shadcn (`npx shadcn@latest add <component>`).
   - Não coloque regras de negócio, textos específicos de domínio ou chamadas de dados dentro de `components/ui/`.
   - Evite alterar primitivos em `components/ui/` quando a necessidade puder ser resolvida por composição em `components/custom/` ou `components/pages/app/<feature>/`.
3. **`components/custom/`**: apenas componentes reutilizados por **duas ou mais** áreas (ex.: `navigation.tsx`). Não promova prematuramente um componente específico de uma feature para cá.
4. **`components/layout/`**: apenas containers estruturais genéricos (alinhamento, espaçamento, shell, grid), sem regra de negócio.
5. **Isolamento por feature em `components/pages/app/<feature>/`**:
   - Um módulo **não deve** importar componentes internos de outro módulo em `components/pages/app/<outra-feature>/`.
   - Se algo precisar ser compartilhado entre features, extraia para `components/custom/` (UI), `components/layout/` (layout) ou `lib/` (funções puras/tipos compartilhados).
   - Dentro de uma feature, organize em subpastas apenas quando o volume justificar (ex.: `components/`, `hooks/`, `types.ts`, `utils.ts`, `constants.ts`).
6. **Não reutilizar classes `.landing-*` em `/app`**: em `/app`, use utilitários Tailwind e tokens semânticos do tema (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`, etc.).

## 5. Princípios de Clean Code e Componentização

Estas regras são **obrigatórias** para todo código novo ou refatorado em `/app`:

### 5.1. Separação de Responsabilidades (SoC)

Separe claramente em camadas/arquivos distintos quando um trecho crescer:

- **Apresentação (UI pura)**: componentes pequenos e declarativos que recebem dados e callbacks via `props`. Não fazem fetch, não contêm regras de negócio complexas e não gerenciam efeitos colaterais desnecessários.
- **Estado e orquestração (Containers / Hooks)**: hooks customizados (`use-<nome>.ts`) concentram estado, efeitos, handlers e coordenação de fluxos.
- **Regras de negócio e transformações (Funções puras)**: cálculos (ex.: horários livres, duração, totais financeiros, formatação de data/moeda, validações) vivem em funções puras TypeScript (`utils.ts` ou domínio específico), fáceis de ler e testar sem React.
- **Tipos e contratos**: interfaces/types compartilhados dentro da feature ficam em `types.ts` (sem espalhar tipos inline grandes pelos componentes).
- **Constantes e configurações**: listas estáticas, rótulos, status e mapeamentos ficam em `constants.ts`, nunca duplicados em múltiplos JSX.

### 5.2. Arquivos Pequenos e Responsabilidade Única (SRP)

- **Um componente exportado por arquivo** (exceto subcomponentes internos minúsculos e indivisíveis).
- **Orçamento de tamanho** (use como limite prático para acionar decomposição):
  - Componentes React: idealmente até **~100 linhas** (limite forte: **~150 linhas**). Passou disso, extraia subcomponentes ou hooks.
  - Funções e helpers: idealmente até **~30 linhas** com um único nível de abstração.
  - Arquivos de página (`app/app/**/page.tsx`): idealmente até **~25 linhas**.
- **Proibido arquivos "deus" (god components/files)**: não crie um único arquivo que mistura listagem, filtros, modal, formulário, validação, formatação e tipos.

### 5.3. Baixa Complexidade Cognitiva

- **Early return**: trate estados vazios, loading, erro e condições de guarda no topo da função/componente para evitar `if`/`else` aninhados.
- **Aninhamento máximo**: evite mais de **2 níveis** de `if`/loops/ternários aninhados.
- **Zero ternários aninhados em JSX**: substitua por variável descritiva, função auxiliar, `switch` em helper, objeto de mapeamento (`Record<Status, ...>`) ou subcomponente dedicado.
- **Extrair condições complexas**: quando um `if` combinar 3+ expressões, atribua a uma constante booleana com nome autoexplicativo (ex.: `const canCancelAppointment = ...`).
- **Evitar `useEffect` desnecessário**: derive estado diretamente durante o render quando possível; use `useEffect` apenas para sincronização com sistemas externos (ex.: `localStorage`, APIs do navegador, subscriptions).

### 5.4. TypeScript Estrito e Qualidade

- **Proibido `any`**: use tipos explícitos, uniões discriminadas ou `unknown` com validação.
- **Props explícitas e enxutas**: defina `interface <Component>Props` (ou `type`). Prefira passar apenas os dados necessários em vez de objetos gigantes acoplados.
- **Sem `console.log` esquecido**, sem código comentado e sem abstrações especulativas (YAGNI).
- **Nomenclatura clara**: nomes devem revelar intenção sem depender de comentários óbvios. Comente apenas o *porquê* de decisões não evidentes.
- **Acessibilidade básica**: use elementos semânticos (`<button>`, `<nav>`, `<main>`, `<header>`, `<section>`), `aria-label` em botões somente com ícone e preserve o comportamento acessível dos primitivos `@base-ui/react`/Shadcn.

### 5.5. Padrão de Estilização e Mobile-First

- Projete **mobile-first** (largura base até `480px`, expandindo progressivamente com `sm:`, `md:` quando fizer sentido).
- Sempre considere o espaço ocupado pela navegação inferior fixa (`Navigation`) aplicando padding inferior adequado nas telas de `/app` para que o conteúdo nunca fique escondido atrás da barra.
- Use `cn()` (`@/lib/utils`) para combinar classes condicionais.
- Evite valores mágicos repetidos e `!important` (preferir ajustar variantes/layout via classes Tailwind adequadas).

## 6. Diretrizes de Trabalho para Agentes

- **Antes de criar um componente**: verifique se já existe um primitivo em `components/ui/`, um componente compartilhado em `components/custom/` ou um wrapper em `components/layout/`.
- **Mantenha o escopo mínimo**: altere apenas o necessário para a tarefa solicitada. Não refatore a landing page ou módulos não relacionados sem pedido explícito.
- **Validação após mudanças**: sempre que editar código, execute:
  - `npm run lint`
  - `npm run build` (garante tipagem TypeScript e compatibilidade com `output: "export"`).
- **Novas dependências**: prefira o que já está instalado (`@base-ui/react`, `shadcn`, `lucide-react`, `cva`, `tailwind-merge`). Só adicione novos pacotes quando houver ganho claro e compatibilidade com exportação estática.
