# Sistema Jurídico

Plataforma completa para escritórios de advocacia: site institucional, triagem online, CRM, kanban jurídico, financeiro, documentos, agenda, portal do cliente e painel administrativo.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Prisma · PostgreSQL (Supabase) · Supabase Auth · Tailwind CSS · Shadcn UI

---

## Índice

- [Módulos](#módulos)
- [Pré-requisitos](#pré-requisitos)
- [Configuração inicial](#configuração-inicial)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Scripts disponíveis](#scripts-disponíveis)
- [Autenticação](#autenticação)
- [CRM vs Kanban](#crm-vs-kanban)
- [Agenda jurídica](#agenda-jurídica)
- [Performance](#performance)
- [Diretrizes de interface (painel)](#diretrizes-de-interface-painel)
- [Financeiro e configuração](#financeiro-e-configuração)
- [Identidade visual](#identidade-visual) (cabeçalho, rodapé, hero, contato, `/bio`)
- [Deploy (Vercel)](#deploy-vercel)
- [Próximos passos](#próximos-passos)
- [Problemas conhecidos](#problemas-conhecidos)
- [Operações de banco (manutenção)](#operações-de-banco-manutenção)

---

## Módulos

| Área | Rotas | Descrição |
|------|-------|-----------|
| **Site público** | `/`, `/areas-de-atuacao`, `/triagem`, `/blog`, `/consulta`, `/bio` | Home (4 áreas), landings por área, triagem, blog, **consulta** (CPF + protocolo `GA-AAAA-NNNNN`), **link na bio** |
| **Dashboard** | `/dashboard` | KPIs, indicadores e atalhos |
| **CRM** | `/dashboard/crm/*` | Leads, funil comercial, histórico |
| **Clientes / Casos** | `/dashboard/clientes`, `/dashboard/casos` | Listagens do escritório (menu **Escritório**, fora das abas do CRM) |
| **Kanban Jurídico** | `/dashboard/kanban` | Fluxo operacional dos processos (triagem → protocolado → arquivado) |
| **Financeiro** | `/dashboard/financeiro/*` | Contratos, parcelas, pagamentos, recebimentos, visão por cliente |
| **Config. financeira** | `/dashboard/admin/configuracoes/financeiro` | Parâmetros do módulo e **valores padrão** (modelos para lançamentos). Requer `admin:read`; edição com `admin:write` |
| **Documentos** | `/dashboard/documentos` | Gestão de arquivos por cliente |
| **POPs** | `/dashboard/pops/*` | Central de procedimentos (atendimento guiado, checklist, relatorio). Ver [docs/POPS-MODULE.md](docs/POPS-MODULE.md) |
| **Agenda / Tarefas** | `/dashboard/agenda`, `/dashboard/tarefas` | Compromissos (dia/semana/mês, **cor** por evento, notificações) e tarefas internas. Ver [Agenda jurídica](#agenda-jurídica) |
| **Notificações** | Sino no topo · `/dashboard/notificacoes` | Alertas operacionais (lead convertido, prazos da agenda, etc.) |
| **Blog (admin)** | `/dashboard/blog/*` | Posts, categorias e tags |
| **Relatórios** | `/dashboard/relatorios/*` | Exportação CSV por módulo |
| **Admin** | `/dashboard/admin/*` | Usuários, auditoria, LGPD, configurações (menu **Administração** na sidebar) |
| **Portal** | `/portal/*` | Área do cliente (processos, documentos, timeline) |
| **Auth** | `/login`, `/recuperar-senha` | Login da equipe interna |

---

## Pré-requisitos

- Node.js 20+
- Conta [Supabase](https://supabase.com) (Auth + PostgreSQL + Storage)
- Conta [Vercel](https://vercel.com) (deploy)

---

## Configuração inicial

### 1. Clonar e instalar

```bash
git clone <repo>
cd sistema-juridico
npm install
```

### 2. Variáveis de ambiente

```bash
cp .env.example .env.local
```

Preencha todas as variáveis (detalhes na [seção abaixo](#variáveis-de-ambiente)). Em projeto já na Vercel:

```bash
vercel link
vercel env pull .env.local
```

Scripts que usam Prisma (`db:push`, `db:clear-crm`, `db:reset-operations`, etc.) leem `.env.local` ou `.env` na raiz do repositório.

### 3. Banco de dados

```bash
npm run db:push           # aplica schema no Supabase
npm run db:seed:admin     # admin padrão no Prisma + Supabase Auth
# npm run db:seed         # demo local apenas — não use em produção nem após go-live
```

Em **produção**, o CRM parte vazio (sem leads, casos nem clientes de teste). Novos leads entram pela triagem, formulários e cadastro manual.

### 4. Supabase Auth

No painel Supabase → **Authentication → URL Configuration**:

- **Site URL:** valor de `NEXT_PUBLIC_APP_URL`
- **Redirect URLs:** `http://localhost:3000/auth/callback` e URL de produção

Crie os buckets **`client-documents`** e **`triage-documents`** (se ainda não existirem).

### 5. Rodar localmente

```bash
npm run dev
# ou, se o cache estiver corrompido:
npm run dev:clean
```

Acesse `http://localhost:3000` (ou a porta exibida no terminal).

---

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `NEXT_PUBLIC_APP_URL` | Sim | URL pública. Local: `http://localhost:3000`. Produção: `https://gurgeladvogados.com` (não usar `*.vercel.app`) |
| `DEFAULT_OFFICE_SLUG` | Sim | Slug do escritório (`gurgel-advogados`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Sim | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Sim | Chave pública (ou `NEXT_PUBLIC_SUPABASE_ANON_KEY`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Sim | Service role (sync de usuários, admin API) |
| `DATABASE_URL` | Sim | Pooler transaction mode (`:6543?pgbouncer=true`) |
| `DIRECT_URL` | Sim | Pooler session mode (`:5432`) para migrations |
| `ADMIN_SEED_PASSWORD` | Não | Senha do admin no seed (padrão: `Admin@123`) |
| `REVALIDATE_SECRET` | Não | Token para `POST /api/internal/revalidate-crm` (invalidação após `db:clear-crm`, `db:clear-notifications` ou manutenção). Mesmo valor em **Production** na Vercel e no `.env.local` usado pelos scripts |

> **Senha com caracteres especiais:** codifique na URL (`&` → `%26`, `%` → `%25`).

---

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run dev:clean` | Limpa `.next` e inicia dev (use se houver erros 404/500 estranhos) |
| `npm run verify:utf8` | Valida UTF-8 em `src/`, `prisma/` e `scripts/` (roda automaticamente no `prebuild`) |
| `npm run build` | Build de produção (`prebuild` → `verify:utf8` → `next build`) |
| `npm run start` | Servidor de produção |
| `npm run typecheck` | `tsc --noEmit` (há erros antigos fora do site público; o build da Vercel ainda ignora TypeScript) |
| `npm run db:push` | Sincroniza schema Prisma → PostgreSQL |
| `npm run db:seed` | Seed completo de demonstração |
| `npm run db:seed:admin` | Cria/atualiza admin padrão |
| `npm run db:sync-user` | Vincula usuário Supabase → banco Prisma |
| `npm run db:studio` | Prisma Studio |
| `npm run db:reset-operations` | **Apaga dados operacionais de teste** (leads, CRM, kanban, clientes, documentos, agenda, tarefas, financeiro, notificações, auditoria e anexos no storage). Mantém escritório, equipe, colunas do kanban, blog, termos LGPD e depoimentos do site |
| `npm run db:clear-crm` | Remove **leads, casos, clientes** e vínculos (triagem, documentos, financeiro desses clientes, tarefas/compromissos, POPs de atendimento, **notificações** do escritório). Mantém equipe, kanban (colunas), blog e config. financeira. Após limpar, tenta `POST /api/internal/revalidate-crm` se `REVALIDATE_SECRET` e `NEXT_PUBLIC_APP_URL` estiverem definidos |
| `npm run db:clear-notifications` | Remove **só** notificações (sino e histórico) dos usuários do escritório |
| `npm run db:clear-financial` | Remove só contratos, parcelas e lançamentos (`payments`) do escritório; mantém clientes e tabelas de configuração |
| `npm run db:apply-financial-config` | Cria/atualiza tabelas `financial_settings` e `financial_catalog_items` no banco apontado por `.env.local` |
| `npm run db:apply-agenda-color` | Adiciona enum `AppointmentColor` e coluna `appointments.color` (sessão **5432**; evita `db:push` travado no pooler) |

### Criar usuário pela administração (recomendado)

Com perfil **Administrador**, acesse **Dashboard → Administração → Usuários** (`/dashboard/admin/usuarios`). O formulário cria o login no Supabase Auth e o registro em `users` no mesmo passo; na lista é possível **redefinir senha** e **desativar/reativar** acessos (requer `SUPABASE_SERVICE_ROLE_KEY` no servidor).

### Sincronizar usuário criado só no Supabase

Criar usuário só no painel Supabase **não basta**: é preciso registro na tabela `users` do Prisma:

```bash
npm run db:sync-user -- email@exemplo.com ADMIN
# roles: ADMIN | LAWYER | ASSISTANT | FINANCIAL | CLIENT
```

**Admin padrão (seed):**

- E-mail: `juridicoemail9@gmail.com`
- Senha: `Admin@123` (ou valor de `ADMIN_SEED_PASSWORD`)

---

## Autenticação

Fluxo em duas camadas:

1. **Supabase Auth:** login/senha, sessão JWT
2. **Prisma (`users`):** perfil, role, escritório, permissões

O login em `/login` exige conta nos **dois** sistemas. Se autenticar no Supabase mas não existir no Prisma, a mensagem orienta rodar `db:sync-user`.

**Roles:** `ADMIN` · `LAWYER` · `ASSISTANT` · `FINANCIAL` · `CLIENT`

Metadados JWT (`app_metadata.role`, `app_metadata.office_id`) são sincronizados no login para evitar consultas extras ao banco.

---

## CRM vs Kanban

Dois funis distintos (**não são duplicatas**):

| | Funil de Leads | Kanban Jurídico |
|---|----------------|-----------------|
| **Rota** | `/dashboard/crm/kanban` | `/dashboard/kanban` |
| **Objeto** | Leads (prospecção) | Casos jurídicos |
| **Fase** | Comercial | Operacional |
| **Colunas** | Novo → Contatado → … → Convertido | Novo → Triagem → … → Arquivado |

**Fluxo:** Site/Triagem/Formulário de contato → Lead (CRM) → Cliente + Caso (protocolo `GA-{ano}-{5 dígitos}`) → Kanban Jurídico

A sidebar do dashboard agrupa **Escritório** (CRM, Clientes, Casos, Kanban, Agenda, Tarefas, Documentos, POPs) e **Administração** (Usuários, Auditoria, LGPD, Configurações). Logo da sidebar: `public/brand/gurgeladv-bgazul-300x.png`.

---

## Agenda jurídica

Rota principal: `/dashboard/agenda` (visões dia, semana e mês).

| Recurso | Detalhe |
|---------|---------|
| Tipos | Audiência, reunião, prazo, retorno |
| **Cor do evento** | Ao criar/editar, escolha amarelo, vermelho, azul, verde ou rosa; o cartão no calendário é um **bloco sólido** (hex em `src/constants/agenda.ts`, sem depender de classes Tailwind dinâmicas) |
| Horário | Salvo e exibido em **`America/Manaus`** (`src/lib/agenda/office-timezone.ts`), inclusive na Vercel (UTC no servidor) |
| Vínculos | Cliente e processo opcionais; responsável (advogado/equipe) |
| Lembretes | Notificação in-app antes do compromisso (processamento em `processDueReminders` na carga da agenda) |

**Schema em produção** (após deploy que adiciona `AppointmentColor`):

```bash
npm run db:apply-agenda-color
```

Compromissos criados antes da correção de fuso podem mostrar horário errado até **editar e salvar** de novo.

---

## Performance

Otimizações já aplicadas (dev e produção):

### Site público
- `prefetch={false}` nos links do header/footer
- Barra de progresso de navegação (`NavProgressProvider`)
- `loading.tsx` em rotas públicas (triagem, blog)
- Cache de blog (120s) e triagem (300s)
- Wizard de triagem carregado com `dynamic import`

### Dashboard
- Auth: `getSession()` primeiro, `getUser()` só se JWT incompleto
- Middleware restrito a rotas protegidas (`/dashboard`, `/login`, etc.)
- **Sino de notificações** lê o banco a cada request (`getNotificationBellData`, sem `unstable_cache` de 30s — evita alertas de teste após `db:clear-notifications`)
- `loading.tsx` no dashboard e em rotas pesadas (documentos, clientes, casos, kanban, financeiro, CRM, POPs)
- Skeletons reutilizáveis em `src/components/shared/skeletons/`
- Feedback imediato em links/cards: `PendingLink`, `PendingButtonLink`, `PendingInlineLink` + barra superior (`NavProgressProvider`)
- Retry automático de conexão Prisma (`withDbRetry`)

### CRM / Kanban
- UI otimista no drag-and-drop (sem reload da página)
- **Visão geral do CRM**, **funil de leads** e **histórico** leem o banco em cada request (sem `unstable_cache` prolongado — evita KPIs/cards de teste após `db:clear-crm`)
- Mutações (criar/mover lead, etc.) usam `revalidateTag` / `revalidateCrmCaches` em vez de invalidar dezenas de rotas
- Dashboard **Financeiro** (`getFinancialDashboard`) também lê o banco direto (sem cache de 45s que exibia despesas de teste após limpeza)
- Rota interna `POST /api/internal/revalidate-crm` com header `Authorization: Bearer <REVALIDATE_SECRET>` invalida CRM, financeiro e layout do dashboard (incl. sino) após scripts de manutenção
- Busca global com debounce (300ms)
- Kanban jurídico: skip de upserts desnecessários, filtro por status
- Cache curto apenas onde faz sentido (ex.: lista de membros da equipe no CRM)

### Dica dev local

Se aparecer `404`, `500`, `JSON parse error` ou cache webpack corrompido:

```bash
npm run dev:clean
```

Use sempre a **porta exibida no terminal** (ex.: `3002` se `3000` estiver ocupada).

---

## Diretrizes de interface (painel)

Regra de produto para **dashboard, CRM, POPs, portal e admin**: a tela deve parecer ferramenta profissional de escritório, não demo nem material de treinamento.

| Não | Sim |
|-----|-----|
| Repetir o mesmo título ou frase na mesma view (cabeçalho, subtítulo e corpo) | **Um** lugar para o nome do procedimento/caso; etapas mostram só o título da etapa |
| Avisos legais genéricos (“modelo inicial”, “não constitui parecer”, “validar com a equipe”) no fluxo operacional | Conteúdo só quando for **ação** ou **dado do caso** |
| Subtítulos vazios de significado (“conforme respostas anteriores”, “pontos do roteiro”) | Subtítulo apenas se orientar um passo concreto (ex.: “Dados pessoais e contato” na identificação) |
| Blocos de texto longos antes do usuário trabalhar | Ir direto ao formulário, checklist ou ação |

**Implementação (POPs):** filtros em `src/lib/pops/content-display.ts`; cabeçalho da sessão com o **título do procedimento** uma vez; etapa com `popStepSubtitleForDisplay`. Novos roteiros no seed não devem colocar o nome do procedimento no `subtitle` da etapa.

**Site público:** copy institucional sem travessões em excesso (ver [Identidade visual](#identidade-visual)).

**Navegação:** em qualquer clique que dispara troca de rota, o usuário deve ver **skeleton** (`loading.tsx`) e/ou **spinner** no link (evitar clique duplo “porque nada aconteceu”). Sidebar e abas usam `AppNavLink` / `AppTabNavLink`.

---

## Financeiro e configuração

Fluxo recomendado para uso real:

1. **Administração → Configurações → Financeiro** — prefixo de numeração, vencimentos padrão, forma de pagamento padrão.
2. **Valores padrão** — cadastrar modelos (honorários, custas, etc.); aparecem ao criar recebimentos/pagamentos.
3. **Financeiro** — contratos, parcelas, recebimentos e pagamentos por cliente.

| Conceito | Onde |
|----------|------|
| Configuração do escritório | Tabelas `financial_settings`, `financial_catalog_items` |
| Lançamentos no dia a dia | Tabela `payments` (`RECEIPT` = recebimento, `EXPENSE` = pagamento/saída) |
| Card “Pagamentos” na ficha do cliente | Despesas (`EXPENSE`) vinculadas ao `client_id` |

**Deploy com schema novo:** após publicar código que adiciona modelos Prisma, rode no banco de **produção** (`.env.local` com `DATABASE_URL` real, não `[SENSITIVE]`):

```bash
npm run db:apply-financial-config
```

Usa conexão direta (porta 5432) derivada do pooler quando `DIRECT_URL` não estiver disponível. Implementação: `scripts/ensure-financial-config-tables.ts`.

Se as tabelas ainda não existirem, a tela de configuração mostra aviso em vez de derrubar o painel (`configDbReady` + `error.tsx` em configurações).

---

## Identidade visual

Escritório: **Gurgel Advogados**.

| Cor | Hex | Papel |
|-----|-----|--------|
| Regal Blue | `#082E6C` | Autoridade, confiança e segurança. Cor principal: hero, rodapé, sidebar e textos. |
| Light Coral | `#E97377` | Humanidade, expressão e proximidade. Acento: destaques, links e estados ativos. |
| Crema | `#FBF7F4` | Clareza, equilíbrio e sofisticação. Fundo das páginas. |

Os arquivos originais ficam em `assets/imagens/`. O site usa as cópias em `public/brand/`:

| Arquivo | Uso |
|---------|-----|
| `logo-gurgel.png` | Logo azul (nome + brasão): cabeçalho e SEO; no rodapé, versão crema via classe `brand-logo-crema` (`OfficeLogo onDark`) |
| `logotipo-gurgel.png` | Logotipo tipográfico, sem o brasão |
| `brasao.png` | Símbolo: favicon, sidebar, login e demais marcas reduzidas |
| `gurgeladv-grafismo-azul.png` | Grafismo oficial azul (300ppi) no hero da home (`BRAND.assets.grafismoAzul`) |
| `gurgeladv-bgazul-300x.png` | Marca na sidebar do dashboard (`BRAND.assets.dashboardSidebar`) |
| `banner-curvo-azul-brasao.png` | Banner curvo oficial (azul + coral + brasão), topo da `/bio` |
| `favicon-48.png`, `favicon-192.png`, `favicon-512.png` | Ícones crema + brasão (aba do navegador, PWA/manifest) |
| `public/images/hero-consulta-juridica.png` | Foto da consulta no hero da home |
| `brasao-ornamental-coral.png` | Legado (substituído pelo grafismo azul no hero) |

Originais em `assets/DRIVE GURGEL ADV/` (quando aplicável). Tokens em `src/app/globals.css` e `src/constants/brand.ts`.

**Copy do site público:** evitar travessão (—) em textos visíveis; preferir vírgulas ou frases curtas (tom institucional, não “texto de IA”).

### Cabeçalho público

Implementação em `src/components/layout/public/public-header.tsx`, `office-logo.tsx` e classes em `globals.css` (`site-header-*`).

| Comportamento | Detalhe |
|---------------|---------|
| Faixa superior (desktop, `md+`) | Horário e telefone (`OFFICE_INFO`), posicionada com `absolute` acima do `header` (`site-header-info`). Some com opacidade/`translateY` ao passar de 18px e volta abaixo de 6px (`SCROLL_COMPACT_ON` / `SCROLL_COMPACT_OFF`). Classe `site-header-info--hidden` |
| Altura estável | Espaçador fixo `h-10` reserva o lugar da faixa; o `header` sticky mantém `h-20` (sem “pulo” de layout no scroll) |
| Fundo sticky | Crema translúcido com `backdrop-blur`; `site-header-shell--compact` um pouco mais transparente que `--rest` |
| Logo | Azul original, tamanho maior (`prominence="header"`: até ~64px no desktop, ~56px no mobile) |
| Navegação | Links institucionais; botão **Consulta** (triagem e andamento) |
| Site público | Link **Entrar** não aparece no menu |

### Rodapé

Fundo **Regal Blue** (`site-dark`). Logo com `OfficeLogo onDark` (tratamento crema para contraste). Copy: nome do escritório, Manaus/AM e atuação estratégica.

### Home: Hero

Implementação em `src/components/modules/site/home/hero-section.tsx`. Textos em `HERO_CONTENT` (`src/constants/home-content.ts`): título *“A força da palavra a serviço do Direito.”*, intro institucional e único CTA **Agendar consulta** (`/triagem`). Não há overline duplicando o nome da marca (já presente no cabeçalho).

| Elemento | Desktop (`lg+`) | Celular |
|----------|-----------------|---------|
| Grafismo azul | `gurgeladv-grafismo-azul.png`, espelhado (`scaleX(-1)`), encostado à esquerda com leve bleed; `mix-blend-mode: screen` + brilho para legibilidade no fundo Regal Blue | À direita, do topo do menu até a foto |
| Foto | Coluna direita, altura limitada (`max-h` responsivo) | Entre o texto e o CTA |
| CTA | **Agendar consulta** (`site-hero-cta-primary`) | Igual |
| Luz | Clarão crema no canto superior direito, preenchimento azul e vinheta | Igual, mais contido |
| KPIs / métricas | Ocultos no hero (dados de `STATS` e `trustBadges` permanecem no código como legado/demo; `StatsSection` não está na home) | Igual |

Sem indicador “Scroll” no rodapé do hero. Ordem das seções na home: hero → diferenciais → áreas → equipe → depoimentos → CTA → FAQ → contato (`src/app/(public)/page.tsx`).

### Home: Áreas de atuação

`src/components/modules/site/home/practice-areas-section.tsx` e `src/constants/practice-areas.ts`.

| Item | Detalhe |
|------|---------|
| Na home | **4** cards: Previdenciário (carro-chefe, `sm:col-span-2`, selo “Carro-chefe”), Família, Criminal, Trabalhista (`HOME_FEATURED_PRACTICE_AREA_SLUGS`) |
| Site / triagem / CRM | As mesmas **4** áreas em `PRACTICE_AREA_SLUGS`: landings `/areas-de-atuacao/[slug]`, wizard de triagem e funil comercial |
| Helper | `getHomeFeaturedPracticeAreas()` em `src/lib/practice-areas.ts` |

### Home: Contato (seção 06)

`src/components/modules/site/home/contact-section.tsx`: fundo escuro com **formulário em painel crema** (contraste legível para labels, select e LGPD). Bloco lateral com canais oficiais.

### Link na Bio (`/bio`)

Página dedicada a bio do Instagram e afins: **sem** cabeçalho/rodapé do site nem barra de cookies (`src/app/(bio)/`).

| Item | Detalhe |
|------|---------|
| Rota | `/bio`, título SEO `Gurgel Advogados \| Links Oficiais` |
| Dados | `src/constants/bio.ts` (cards WhatsApp, site, mapa, agenda; copy e redes) |
| UI | `bio-link-page.tsx` → `bio-link-experience.tsx` (splash + conteúdo), `bio-link-motion.tsx` (entradas) |
| Layout mobile | Uma coluna, ~27,5rem; **sem scroll vertical** em viewports comuns (390×844, 360×800) |

**Sequência de abertura** (respeita `prefers-reduced-motion: reduce`, pula animações e abre direto):

1. **Splash:** fundo crema, brasão + logotipo centralizados; preload do banner e das logos (mín. ~620ms).
2. **Posicionamento:** a mesma logo sobe (FLIP) até o lugar do cabeçalho; o banner azul entra com fade; o fundo do splash some.
3. **Conteúdo:** banner, brasão e logotipo ficam estáticos; tagline, cards, redes e domínio surgem com `Reveal` / `StaggerGroup` (`src/components/shared/motion/reveal.tsx`).

Estilos em `globals.css` (bloco “Link na bio”). Banner e logos também em `BRAND.assets` (`src/constants/brand.ts`).

### SEO local e de marca

| Item | Onde |
|------|------|
| Title da home (absoluto) | `Gurgel Advogados \| Escritório de Advocacia em Manaus` |
| Helpers | `src/lib/seo/local.ts` (`LOCAL_SEO_KEYWORDS`, `HOME_BREADCRUMB`) |
| Schema | `LegalService` + `Organization` com `@id`, pessoas da equipe, `knowsAbout` das áreas (`src/lib/seo/json-ld.ts`) |
| Canonical e Open Graph | `getSiteUrl()` em `src/lib/seo/site-url.ts`. Localhost permanece; host `*.vercel.app` é ignorado. Em produção, o fallback é `https://gurgeladvogados.com` |
| Sitemap e robots | Sempre `OFFICIAL_SITE_URL` (`src/app/sitemap.ts`, `src/app/robots.ts`). O XML é gerado em `/sitemap.xml` (não há arquivo estático em `public/`). Rotas estáticas em `src/lib/seo/sitemap-data.ts` (inclui `/consulta` e `/bio`) |
| Favicon / manifest | Metadados em `src/app/layout.tsx` e `manifest` do Next; ícones em `public/brand/` (evita título “Vercel” na aba em produção) |
| Search Console / GBP | Conta e perfil configurados. Depois de cada deploy, conferir se `https://gurgeladvogados.com/sitemap.xml` lista só esse domínio |

Prioridade orgânica: **«Gurgel Advogados»** (marca + domínio + Google Business) e **«advogados manaus»** (conteúdo, áreas, blog). Sem reviews falsas no JSON-LD: depoimentos e KPIs da home ainda são demonstração.

**Contato oficial** (fonte: `src/constants/office-info.ts`):

| Canal | Valor |
|-------|--------|
| E-mail | contato@gurgeladvogados.com |
| Telefone / WhatsApp | (92) 98454-0588 |
| Instagram | [@gurgeladvogados_](https://www.instagram.com/gurgeladvogados_/) |
| Endereço | R. Cássio Dantas, 12, Petrópolis, Manaus/AM, 69067-369 |

---

## Deploy (Vercel)

1. Conecte o repositório na Vercel
2. Configure **todas** as variáveis de `.env.example` em **Production** e **Preview**
3. `DATABASE_URL` deve usar o **transaction pooler** (`6543?pgbouncer=true&connection_limit=1`)
4. **Build:** `npm run build` executa `verify:utf8` antes do Next (evita deploy com arquivo em encoding inválido no Linux).

5. **Banco:** após deploy que altera `schema.prisma`:

   ```bash
   npm run db:push              # schema completo (dev ou quando couber)
   npm run db:apply-financial-config   # só tabelas de config. financeira (produção, mais rápido)
   npm run db:apply-agenda-color       # coluna de cor dos compromissos (produção)
   npm run db:seed:admin        # se precisar recriar admin
   ```

   Código novo + banco antigo = erro em produção; alinhe schema **no mesmo ciclo** do deploy.

6. Supabase Auth → adicionar URL de produção em Redirect URLs
7. `vercel.json`: redirect **301** de `juridico-chi.vercel.app` → `https://www.gurgeladvogados.com` (não usar o host `*.vercel.app` como URL canônica)

**Encoding (Windows):** arquivos `.ts`/`.tsx` devem ser UTF-8 válidos. O `vercel env pull` deixa `[SENSITIVE]` em variáveis não reveladas; para scripts de banco, copie `DATABASE_URL` manualmente no `.env.local`. Prefira ASCII em strings de componentes criados no Windows ou rode `npm run verify:utf8` antes do push.

**Go-live:** use os scripts da seção [Operações de banco](#operações-de-banco-manutenção) com `DATABASE_URL` real no `.env.local` (o `vercel env pull` costuma deixar `[SENSITIVE]` — copie a URL manualmente para scripts). Recomendado: `REVALIDATE_SECRET` em Production para o `db:clear-crm` invalidar cache da app após limpezas.

---

## Operações de banco (manutenção)

Scripts leem `.env.local` via `scripts/load-env.ts`. Sempre rode `--dry-run` antes. **Irreversível.**

| Objetivo | Comando | Confirmação |
|----------|---------|-------------|
| Zerar **leads, casos e clientes** (e triagem, financeiro/docs desses cadastros, tarefas/compromissos, POPs de atendimento, notificações) | `npm run db:clear-crm` | `CONFIRM=CLEAR_CRM_DATA` |
| Zerar **só notificações** (testes de lead convertido, etc.) | `npm run db:clear-notifications` | `CONFIRM=CLEAR_NOTIFICATIONS` |
| Zerar **só lançamentos** (contratos, parcelas, payments) | `npm run db:clear-financial` | `CONFIRM=CLEAR_FINANCIAL_DATA` |
| Limpeza **total** operacional (+ auditoria, notificações, depoimentos demo no storage) | `npm run db:reset-operations` | `CONFIRM=RESET_OPERATIONAL_DATA` |
| Tabelas de **config. financeira** após deploy | `npm run db:apply-financial-config` | — |
| Coluna **cor da agenda** após deploy | `npm run db:apply-agenda-color` | — |

**PowerShell (ex.: CRM):**

```powershell
$env:CONFIRM="CLEAR_CRM_DATA"
npm run db:clear-crm -- --dry-run
npm run db:clear-crm
```

**PowerShell (só notificações de teste):**

```powershell
$env:CONFIRM="CLEAR_NOTIFICATIONS"
npm run db:clear-notifications -- --dry-run
npm run db:clear-notifications
```

- **Não** rode `db:seed` após limpeza (recria demonstração).
- O seed **não** inclui mais contratos, parcelas nem lançamentos fictícios.
- Configure honorários/custas em **Administração → Configurações → Financeiro**; limpeza de lançamentos também na UI (`LIMPAR FINANCEIRO`).
- Remoção de arquivos no Storage exige `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` válidos (não `[SENSITIVE]`).

### CRM limpo mas o site ainda mostra leads/casos

1. Confirme no dry-run que o banco está zerado (`npm run db:clear-crm -- --dry-run` com `CONFIRM=CLEAR_CRM_DATA`).
2. **Deploy** da versão atual (stats/funil/histórico sem cache estático longo).
3. Hard refresh (**Ctrl+Shift+R**) ou aba anônima em `https://www.gurgeladvogados.com/dashboard/crm`.
4. Opcional: defina `REVALIDATE_SECRET` na Vercel e no `.env.local`, rode `db:clear-crm` de novo ou chame manualmente:

   ```bash
   curl -X POST "https://www.gurgeladvogados.com/api/internal/revalidate-crm" \
     -H "Authorization: Bearer SEU_REVALIDATE_SECRET"
   ```

   Implementação: `src/app/api/internal/revalidate-crm/route.ts`, tags em `src/lib/crm/cache-tags.ts`.

### Sino ainda mostra alertas antigos (lead convertido, etc.)

1. Dry-run: `CONFIRM=CLEAR_NOTIFICATIONS` + `npm run db:clear-notifications -- --dry-run`.
2. Execute `npm run db:clear-notifications` e faça **hard refresh** no painel.
3. Deploy com `getNotificationBellData` sem cache estático (versão atual).

---

## Próximos passos

Itens sugeridos para continuar o desenvolvimento:

- [ ] Índices PostgreSQL (`pg_trgm`) para buscas ILIKE no CRM
- [ ] Campo `sourceLeadId` em `Case` (substituir scan em `description`)
- [ ] Testes E2E das rotas críticas (login, triagem, kanban drag)
- [ ] Revisar tipos TypeScript (`ignoreBuildErrors: true` no build)
- [ ] Paginação/virtual scroll no kanban com muitos cards
- [x] Sino/histórico sem cache estático longo; `db:clear-notifications` para go-live
- [ ] Monitoramento de performance em produção (Vercel Analytics / logs Supabase)
- [x] Identidade visual Gurgel Advogados (Regal Blue, Light Coral, Crema, brasão e logo)
- [x] Home: hero com grafismo azul oficial, foto, luz de estúdio, título/intro institucionais e CTA único
- [x] Home e funil: 4 áreas (Previdenciário carro-chefe); landings e triagem alinhadas
- [x] Home: formulário de contato legível (painel crema)
- [x] Cabeçalho: logo maior, faixa informativa some no scroll sem saltar layout, fundo translúcido
- [x] Copy pública sem travessões (—) nos blocos principais do site
- [x] Rodapé: logo em tom crema sobre Regal Blue; copy sem “boutique”
- [x] Dados reais do escritório (contato, Manaus, Instagram, slug `gurgel-advogados`)
- [x] Equipe real (Luciana, Rafaela e Gabriel, OAB/AM)
- [x] SEO de marca: title absoluto, H1/intro institucionais, JSON-LD com equipe e `@id`, breadcrumbs com o nome do escritório
- [x] Sitemap e `robots.txt` fixos em `https://gurgeladvogados.com` (não herdam `*.vercel.app`)
- [x] Google Search Console e Google Business Profile configurados
- [x] Página `/bio` (link na bio): banner oficial, cards oficiais, splash com logo, transição FLIP e animação de conteúdo
- [x] Redirect do domínio legado `juridico-chi.vercel.app` para o site oficial (`vercel.json`)
- [ ] Logo crema em arquivo dedicado (`public/brand/`); hoje o rodapé usa filtro CSS `brand-logo-crema`
- [ ] Revisar copy institucional restante (depoimentos demo; reativar ou substituir `STATS` / `trustBadges` se forem publicados)
- [ ] Alinhar `knowsAbout` no JSON-LD com as 4 áreas publicadas
- [ ] LinkedIn e demais redes em `src/constants/bio.ts` (se forem oficiais)
- [x] Skeleton/loading e feedback em links (documentos, rotas principais, `PendingLink`)
- [x] Configurações → Financeiro (parâmetros + valores padrão + limpeza operacional)
- [x] `verify:utf8` no prebuild; `.editorconfig` com `charset = utf-8`
- [x] Produção sem leads/casos/clientes de teste (`db:clear-crm`); relatórios e funil prontos para dados reais
- [x] Script `db:clear-crm` documentado
- [x] CRM: stats/funil/histórico sem cache estático longo; API `revalidate-crm` para manutenção
- [x] Agenda: cor por evento, cartão sólido no calendário, fuso Manaus, `db:apply-agenda-color`
- [x] Limpeza de notificações de teste (`db:clear-notifications`; incluído no `db:clear-crm`)
- [ ] Preencher vencimento/forma padrão automaticamente nos formulários de recebimento/pagamento
- [ ] Skeleton ao trocar aba na pasta digital (`?tab=`)

---

## Problemas conhecidos

| Problema | Causa / solução |
|----------|-----------------|
| `DATABASE_URL não encontrada` em scripts locais | Criar `.env.local` (copiar de `.env.example`) ou `vercel env pull .env.local` |
| Login ok no Supabase, erro no sistema | Rodar `npm run db:sync-user -- email role` |
| Lentidão extrema no localhost | `npm run dev:clean`; verificar `DATABASE_URL` com pooler |
| `ConnectionReset` no Prisma | Conexão Supabase instável; retry já implementado; confirmar pooler |
| Primeira visita lenta | Compilação on-demand do Next.js em dev (normal) |
| Build ignora erros TS | `typescript.ignoreBuildErrors: true` em `next.config.ts`; `npm run typecheck` ainda falha em pontos antigos do dashboard |
| `@apply` com opacidade Tailwind v4 | Ex.: `bg-background/82` dentro de `@apply` pode falhar no build; usar `background-color: hsl(var(--background) / 0.82)` no CSS |
| `next lint` abre assistente | Não há config do ESLint no projeto; não usar `next lint` como validação até existir config |
| Sitemap com `*.vercel.app` | Código já força o domínio oficial. Se o Search Console ainda mostrar o host da Vercel, o deploy dessa alteração ainda não está no ar |
| Splash da `/bio` não aparece ou logo não sobe | Hard refresh; conferir se `prefers-reduced-motion` está ativo no SO/navegador; assets em `public/brand/` (banner + logos) |
| Build Vercel: `stream did not contain valid UTF-8` | Arquivo salvo com encoding quebrado; `npm run verify:utf8` lista o caminho; reescreva o arquivo em UTF-8 (evite em-dash `—` copiado de editores) |
| Produção: `Application error` em rota nova | Schema do Prisma não aplicado no Supabase; `npm run db:apply-financial-config` ou `db:push`; até lá a UI de config. financeira mostra aviso, não tela branca |
| `db push` trava no pooler (`6543`) | Usar `db:apply-financial-config` ou `DIRECT_URL` / sessão na porta `5432` |
| Script de limpeza falha no Storage | `NEXT_PUBLIC_SUPABASE_URL` mascarado no `.env.local`; banco já foi limpo — preencha URL/chave reais para apagar anexos, ou ignore se não havia arquivos |
| CRM: tabelas “recentes” vazias mas cards/KPIs com números antigos | Era cache do Next (`unstable_cache` em stats/funil). Corrigido em `src/lib/crm/queries.ts`; publique deploy + refresh. Até lá, novo deploy na Vercel também limpa o Data Cache |
| Financeiro: KPI de despesas (ex.: R$ 4.000) com banco zerado | Mesmo padrão: cache em `getFinancialDashboard` (`src/lib/financial/queries.ts`). Corrigido; deploy + hard refresh em `/dashboard/financeiro` |
| Sino com notificações de lead/teste após limpeza | Rodar `db:clear-notifications`; deploy com bell sem `unstable_cache`; Ctrl+Shift+R |
| Agenda: horário “pula” 4h ao salvar (produção) | Eventos antigos gravados em UTC do servidor; reabra, ajuste horário e salve. Novos usam `America/Manaus` |
| Agenda: bolhas de cor vazias no formulário | Classes Tailwind em constantes não entravam no CSS; cores via hex/`style` em `event-color-picker.tsx` |
| `verify:utf8` falha em arquivo novo (Windows) | Reescreva o arquivo em UTF-8; prefira ASCII em labels de componentes sensíveis (ex. “calendario” sem acento) |

---

## Estrutura principal

```
src/
├── app/
│   ├── (public)/          # Site institucional
│   ├── (bio)/             # Link na bio (/bio), layout isolado
│   ├── (auth)/            # Login, recuperar senha
│   ├── (dashboard)/       # Painel interno
│   ├── (portal)/          # Portal do cliente
│   └── api/internal/      # Manutenção (ex.: revalidate-crm)
├── actions/               # Server Actions
├── components/
│   ├── layout/public/     # Header, footer, logo (comportamento no scroll)
│   ├── layout/            # Sidebar, shell dashboard
│   ├── modules/           # CRM, kanban, financeiro, admin (config.), triage, blog, site/bio…
│   └── shared/
│       ├── skeletons/     # Skeletons de páginas (documentos, tabelas, kanban…)
│       └── navigation/    # AppNavLink, PendingLink, NavProgress
├── lib/
│   ├── admin/             # Config. financeira (queries)
│   ├── auth/              # Sessão, guards, permissões
│   ├── crm/               # Queries, cache tags
│   ├── agenda/            # Queries, fuso Manaus, lembretes
│   ├── notifications/     # Sino, histórico
│   ├── kanban/            # Board jurídico
│   ├── prisma/            # Cliente Prisma, retry, detecção de schema ausente
│   └── supabase/          # Client, middleware, admin
└── constants/             # Roles, kanban, office-info, brand, bio, SEO
prisma/
├── schema.prisma
├── seed.ts
├── seed-admin.ts
└── sync-auth-user.ts      # Vincular Supabase ↔ Prisma
scripts/
├── load-env.ts                      # .env.local / .env para tsx
├── verify-utf8.mjs                  # Validação de encoding (prebuild)
├── reset-operational-data.ts        # Limpeza operacional (go-live)
├── clear-crm-data.ts                # Leads, casos, clientes, notificacoes e vinculos
├── clear-notifications.ts           # So notificacoes do escritorio
├── clear-financial-data.ts          # Só lançamentos/contratos/parcelas
├── ensure-financial-config-tables.ts # Tabelas de config. financeira
├── ensure-appointment-color-column.ts # Coluna cor da agenda
├── apply-financial-config-schema.ts # Wrapper db:apply-financial-config
└── ping-app-revalidate.ts             # POST revalidate-crm apos limpezas
```

---

## Licença

Projeto privado, uso interno do escritório.
