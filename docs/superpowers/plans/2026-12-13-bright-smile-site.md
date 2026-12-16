# Bright Smile Family Dental — plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIO: use superpowers:subagent-driven-development ou superpowers:executing-plans para executar este plano tarefa por tarefa. Os passos usam caixas de seleção (`- [ ]`) para acompanhamento.

**Objetivo:** construir e publicar na Vercel o site de demonstração "Bright Smile Family Dental" em Astro, reaproveitável como modelo para clientes reais.

**Arquitetura:**
- Site estático em Astro, com componentes de seção e conteúdo em Markdown (content collections).
- Dados do negócio centralizados em `src/data/business.ts` e tema em `src/styles/tokens.css`.
- Os dois formulários usam endpoints do Astro que rodam como funções na Vercel (`prerender = false`) e enviam e-mail pelo Resend.
- A lógica dos formulários fica em funções puras testadas com Vitest.

**Tecnologias:**
- Astro (última versão estável), `@astrojs/vercel`, `@astrojs/sitemap`;
- `@fontsource-variable/fraunces` e `@fontsource-variable/hanken-grotesk`;
- `resend`, Vitest, TypeScript;
- CSS próprio, sem Tailwind.

**Spec:** `docs/superpowers/specs/2026-12-13-bright-smile-site-design.md`

**Referência visual:** `prototypes/hero-preview.html` (aprovada; descartável, mas o CSS dela pode ser portado).

## Restrições globais

- Todo o conteúdo do site em inglês americano. Explicações ao dono em português simples.
- Rodapé de todas as páginas: `Demo website — fictional business`.
- Depoimentos marcados visivelmente como fictícios: `Sample reviews — written for this demo`.
- Cores: limestone `#F2F4EF`, stone `#DCE1D8`, ink `#12302C`, spring `#0F6E66`, spring-deep `#0B4A44`, pool `#A9DCD3`, sun `#E8B23A` (sun só no traço de sorriso).
- Fontes: Fraunces (títulos, eixos SOFT/WONK) e Hanken Grotesk (texto). Texto corrido ≥ 17 px, linhas < 80 caracteres.
- Proibido na interface:
  - rótulos em CAIXA ALTA;
  - separadores "·";
  - "→" em botões ou links;
  - números 01/02/03 fora de sequências reais;
  - grades de cards idênticos com sombra;
  - gradientes decorativos;
  - destacar uma única palavra de título com outra cor.
- `prefers-reduced-motion: reduce` deixa tudo visível e parado.
- Lighthouse no celular ≥ 95 em Performance, Accessibility e Best Practices. Em SEO, só o item de indexação pode falhar (por causa de `isDemo`).
- `isDemo: true`: `noindex, nofollow` em todas as páginas, `robots.txt` com `Disallow: /` e cabeçalho `X-Robots-Tag: noindex`.
- Telefone `(512) 555-0148`, e-mails públicos em `@brightsmile.example`, endereço inventado, mapa sem alfinete em prédio real.
- Segredos só em variáveis de ambiente: `RESEND_API_KEY`, `FORMS_TO_EMAIL`. Nunca no código nem no Git (`.env` no `.gitignore`).
- Antes de instalar algo ou criar uma conta, explicar ao dono o motivo. Downloads de arquivos (fotos) pedem confirmação do dono, informando nome, origem e tamanho.
- Fim de cada tarefa: commit, `git push` (a partir da Tarefa 2) e uma mensagem ao dono, em português, dizendo o que foi feito e como ver o resultado.
- Comandos para o dono: PowerShell no Windows.

## Foco da revisão

1. **HTML ou script digitado num campo do formulário** (`<img onerror=…>`): deve aparecer como texto no e-mail recebido, sem ser interpretado. Teste na Tarefa 8.
2. **Resend fora do ar ou `RESEND_API_KEY` ausente:** o visitante vê uma mensagem clara com o telefone para ligar, e não uma página em branco ou um erro 500 cru. Teste na Tarefa 8.
3. **Envio sem JavaScript** (ou o JS falhou ao carregar): o formulário ainda funciona, com redirecionamento 303 para `/thanks` no sucesso e de volta ao formulário com `?status=error` na falha. Teste na Tarefa 8.
4. **Campos só com espaços, textos gigantes ou telefone com formatação variada** (`512.555.0148`, `+1 (512) 555 0148`): os campos são aparados; espaços puros contam como vazios; os limites de tamanho valem; telefone com 10 ou 11 dígitos (com o 1 inicial) é aceito. Teste na Tarefa 8.
5. **Bot preenchendo o campo-armadilha:** a resposta é de sucesso falso e nenhum e-mail é enviado. Teste na Tarefa 8.

---

## Estrutura de arquivos

```
astro.config.mjs            site, adapter vercel, sitemap
vercel.json                 cabeçalho X-Robots-Tag (enquanto isDemo)
README.md                   guia em português: como rodar e como adaptar para um cliente
.env.example                RESEND_API_KEY=, FORMS_TO_EMAIL=
src/data/business.ts        dados do negócio + isDemo
src/data/navigation.ts      links do menu
src/styles/tokens.css       cores, fontes, espaçamentos
src/styles/global.css       reset, base tipográfica, foco, textura, utilitários
src/layouts/BaseLayout.astro    <head> (via Seo), Header, Footer, BookBar, motion.ts
src/components/
  Seo.astro  Header.astro  Footer.astro  BookBar.astro  SmileStroke.astro
  PebblePhoto.astro  Hero.astro  TrustNumbers.astro  ServiceHighlights.astro
  Testimonials.astro  FinalCta.astro  Faq.astro  TeamGrid.astro
  ContactForm.astro  BookingForm.astro  FormStatus.astro  HoursList.astro  MapBlock.astro
src/scripts/motion.ts       reveal, parallax, count-up
src/scripts/forms.ts        envio progressivo com fetch
src/lib/hours.ts            formatação de horários + openingHoursSpecification
src/lib/seo.ts              JSON-LD e robots
src/lib/forms/validate.ts   validação de contato e de pedido de horário
src/lib/forms/email.ts      montagem dos e-mails (com escape de HTML)
src/lib/forms/handler.ts    fluxo do POST (honeypot, resposta JSON ou redirect)
src/content.config.ts       coleções services, blog, team, testimonials
src/content/services/*.md   teeth-cleaning, teeth-whitening, dental-implants (+ outros só na visão geral, em business ou data)
src/content/blog/*.md       3 posts
src/content/team/*.md       equipe
src/content/testimonials/*.md
src/assets/photos/*.jpg     fotos otimizadas pelo astro:assets
src/assets/og/*.png         imagens de compartilhamento 1200×630
src/pages/  index  services/index  services/[slug]  about  blog/index  blog/[slug]
            insurance  first-visit  emergency
            contact  book  thanks  credits  404  robots.txt.ts
src/data/insurance.ts  src/data/homeFaq.ts  src/components/EmergencyLine.astro
            api/contact.ts  api/book.ts
tests/  hours.test.ts  seo.test.ts  validate.test.ts  email.test.ts  handler.test.ts  demo-flag.test.ts
```

---

### Tarefa 1: Criar o projeto, o tema e o esqueleto das páginas (≈ 2 h)

**Arquivos:**
- Criar: projeto Astro na raiz, `src/data/business.ts`, `src/data/navigation.ts`, `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/SmileStroke.astro`, `src/pages/index.astro` (provisória), `src/lib/hours.ts`, `tests/hours.test.ts`, `vitest.config.ts`, `.gitignore`
- Mover: `.claude/launch.json` passa a rodar `npm run dev` na porta 4321, com o nome `site`.

**Interfaces:**
- Produz:
  - `business` (default export de `src/data/business.ts`) com o tipo:
    ```ts
    type Day = 'Mo'|'Tu'|'We'|'Th'|'Fr'|'Sa'|'Su';
    interface Business {
      isDemo: boolean; name: string; shortName: string; tagline: string;
      phoneDisplay: string; phoneE164: string; email: string; bookingEmail: string;
      address: { street: string; city: string; region: string; postalCode: string; country: 'US' };
      geo: { lat: number; lng: number }; mapQuery: string;
      hours: { days: Day[]; opens: string; closes: string }[];   // 'HH:MM' 24h
      foundingYear: number; smilesCount: number; languages: string[];
      social: { label: string; url: string }[];
      siteUrl: string;
    }
    ```
  - `formatHours(hours: Business['hours']): { label: string; time: string }[]` em `src/lib/hours.ts`.
  - `yearsInPractice(foundingYear: number, now?: Date): number`.
  - `<SmileStroke variant="logo"|"headline"|"underline"|"link" animate?: boolean />`.
  - `<BaseLayout title description image? noindex? breadcrumbs?>` com slot.

- [ ] **Passo 1: Explicar ao dono e criar o projeto.**
  - O que explicar: o que é o Astro, o que o `npm` faz e o que vai ser criado.
  - Rodar `npm create astro@latest -- . --template minimal --typescript strict --install --git --skip-houston`.
  - Se o comando recusar a pasta, que não está vazia (tem `CLAUDE.md`, `docs/` e `prototypes/`), criar o projeto em `_astro-tmp`, mover o conteúdo para a raiz e apagar a pasta temporária.
  - Incluir `docs/` no primeiro commit.
  - Rodar `git config` com o nome e o e-mail do dono, se ainda não estiverem configurados (perguntar ao dono).
  - Resultado esperado: `npm run dev` sobe em `http://localhost:4321`.
- [ ] **Passo 2: Instalar as fontes e o Vitest.**
  - Rodar `npm i @fontsource-variable/fraunces @fontsource-variable/hanken-grotesk` e `npm i -D vitest`.
  - Adicionar o script `"test": "vitest run"`.
  - Importar `@fontsource-variable/fraunces/full.css` (traz os eixos SOFT e WONK) e `@fontsource-variable/hanken-grotesk` no `BaseLayout`.
- [ ] **Passo 3: Escrever os testes que falham, em `tests/hours.test.ts`.**
  ```ts
  expect(formatHours([{days:['Mo','Tu','We','Th'],opens:'07:30',closes:'17:00'},{days:['Fr'],opens:'07:30',closes:'14:00'}]))
    .toEqual([{label:'Monday – Thursday',time:'7:30 AM – 5:00 PM'},{label:'Friday',time:'7:30 AM – 2:00 PM'}]);
  expect(yearsInPractice(2011, new Date('2026-12-13'))).toBe(15);
  ```
- [ ] **Passo 4: Rodar `npm test`.** Resultado esperado: FALHA, porque `formatHours` ainda não existe.
- [ ] **Passo 5: Implementar `src/lib/hours.ts`.**
  - Os dias consecutivos viram um intervalo ("Monday – Thursday") e os não consecutivos viram uma lista ("Monday, Wednesday").
  - Horário em 12 h com AM/PM.
- [ ] **Passo 6: Rodar `npm test`.** Resultado esperado: PASSA.
- [ ] **Passo 7: Preencher `business.ts` com estes valores fixos:**
  - `isDemo: true`
  - `name: 'Bright Smile Family Dental'`, `shortName: 'Bright Smile'`, `tagline: 'Smiles that run in the family.'`
  - `phoneDisplay: '(512) 555-0148'`, `phoneE164: '+15125550148'`
  - `email: 'hello@brightsmile.example'`, `bookingEmail: 'book@brightsmile.example'`
  - endereço `1200 Pebble Spring Lane, Suite 120`, `Austin`, `TX`, `78704`
  - `geo: { lat: 30.2470, lng: -97.7690 }`, `mapQuery: 'South Austin, Austin, TX'`
  - horários: seg a qui 07:30–17:00; sex 07:30–14:00
  - `foundingYear: 2011`, `smilesCount: 4000`, `languages: ['English','Spanish']`
  - `siteUrl: 'https://bright-smile-dental.vercel.app'` (ajustado na Tarefa 2)
- [ ] **Passo 8: Criar `tokens.css`, `global.css`, o `BaseLayout`, o `Header`, o `Footer` e o `SmileStroke`, portando o CSS da prévia.**
  - **Header:** logo com o traço de sorriso, menu (Services, About, Blog, Contact), telefone e botão "Book an appointment" (`/book`).
  - **Menu no celular:** botão com `aria-expanded` que abre um painel, fecha com Esc e devolve o foco ao botão.
  - **Footer:** endereço, horários (via `formatHours`), telefone, links, "© {ano} Bright Smile Family Dental" e a linha `Demo website — fictional business`.
  - **Navegação:** link "Skip to content" para `#main`.
  - **Sobre o `SmileStroke`:** usar `viewBox` sem `preserveAspectRatio="none"` no título e sem `vector-effect` em traços animados. A prévia mostrou que essa combinação quebra o desenho do traço.
- [ ] **Passo 9: Verificar no navegador do app (desktop e 375 px).** Resultado esperado: o cabeçalho e o rodapé aparecem, o menu do celular abre e fecha pelo teclado, e o aviso aparece no rodapé.
- [ ] **Passo 10: Fazer o commit** com a mensagem `feat: projeto Astro com tema, layout base e dados do negócio`.
- [ ] **Passo 11: Mensagem ao dono:** o que foi feito e como ver (`npm run dev` e abrir `http://localhost:4321`).

### Tarefa 2: Publicar cedo na Vercel, com o bloqueio de indexação (≈ 1,5 h)

**Arquivos:**
- Criar: `src/lib/seo.ts` (parte de robots), `src/pages/robots.txt.ts`, `vercel.json`, `tests/seo.test.ts`, `tests/demo-flag.test.ts`, `src/components/Seo.astro` (versão inicial)
- Modificar: `astro.config.mjs`, `src/layouts/BaseLayout.astro`

**Interfaces:**
- Consome: `business.isDemo`, `business.siteUrl`.
- Produz:
  - `robotsTxt(isDemo: boolean, siteUrl: string): string`;
  - `<Seo title description image? noindex? jsonLd?: object[] />`, que renderiza `<title>`, a meta description, canonical, Open Graph, Twitter e robots (`noindex, nofollow` quando `business.isDemo || noindex`).

- [ ] **Passo 1: Escrever os testes que falham.**
  - `robotsTxt(true,'https://x.vercel.app')` deve ser igual a `'User-agent: *\nDisallow: /\n'`.
  - `robotsTxt(false,'https://x.vercel.app')` deve conter `'Allow: /'` e `'Sitemap: https://x.vercel.app/sitemap-index.xml'`.
  - Em `demo-flag.test.ts`: ler `vercel.json` e esperar `X-Robots-Tag: noindex` em `source: '/(.*)'` se, e somente se, `business.isDemo` for verdadeiro. Esse teste lembra de remover o cabeçalho para clientes reais.
- [ ] **Passo 2: Rodar `npm test`.** Resultado esperado: FALHA.
- [ ] **Passo 3: Implementar `robotsTxt`, `robots.txt.ts` (GET prerenderizado), `vercel.json` com o cabeçalho e a meta robots no `Seo`.**
- [ ] **Passo 4: Rodar `npm test`.** Resultado esperado: PASSA.
- [ ] **Passo 5: Explicar e instalar o adapter e o sitemap.**
  - Explicar ao dono: o adapter permite os formulários na Vercel, e o sitemap gera a lista de páginas para os buscadores.
  - Rodar `npx astro add vercel sitemap --yes`.
  - Manter `output: 'static'` (padrão).
- [ ] **Passo 6: Explicar ao dono como criar as contas.**
  - Ele cria uma conta no GitHub e um repositório vazio chamado `bright-smile-dental`, e depois uma conta na Vercel entrando com o GitHub.
  - Esses passos ficam com o dono.
- [ ] **Passo 7: Conectar e publicar.**
  - Rodar `git remote add origin <url>` e `git push -u origin main`.
  - O dono importa o repositório na Vercel (preset Astro detectado).
  - Anotar a URL final e atualizar `business.siteUrl` e o `site` do `astro.config.mjs`.
  - Commit e push.
- [ ] **Passo 8: Verificar na URL publicada.**
  - `/robots.txt` mostra `Disallow: /`.
  - O código-fonte tem `<meta name="robots" content="noindex, nofollow">`.
  - `curl -I <url>` mostra `x-robots-tag: noindex`.
- [ ] **Passo 9: Mensagem ao dono:** o site está no ar no link X. Cada `git push` publica uma versão nova sozinho. Explicar por que o Google não vai indexar.

### Tarefa 3: Hero da Home com o traço de sorriso e as animações (≈ 2 h)

**Arquivos:**
- Criar: `src/components/Hero.astro`, `src/components/PebblePhoto.astro`, `src/scripts/motion.ts`, `src/assets/photos/hero-family.jpg`, `src/assets/photos/girl-mother.jpg`
- Modificar: `src/pages/index.astro`, `src/layouts/BaseLayout.astro` (carrega `motion.ts` uma vez)

**Interfaces:**
- Produz:
  - `<PebblePhoto src: ImageMetadata alt shape: 'a'|'b'|'c' ring?: boolean parallax?: number sizes priority?: boolean caption? />`. Usa `<Image>`/`<Picture>` de `astro:assets` com AVIF/WebP; `priority` liga `loading="eager"` e `fetchpriority="high"`. Os clipPaths `#pebble-a/b/c` ficam num SVG único no `BaseLayout`.
  - `motion.ts` age sobre atributos:
    - `.reveal` recebe a classe `.on` ao entrar na tela;
    - `[data-parallax="0.06"]` aplica parallax na `<img>` interna;
    - `[data-count="4000"][data-suffix="+"]` conta até o número, formatado em `en-US`.
    - Nada roda com `prefers-reduced-motion`.

- [ ] **Passo 1: Pedir ao dono confirmação para baixar as 4 fotos do Unsplash (cada uma com cerca de 300 a 600 KB, em 2000 px de largura) e baixá-las:**

  | Arquivo | Foto no Unsplash |
  |---|---|
  | `hero-family.jpg` | `photo-1588979355313-6711a095465f` |
  | `girl-mother.jpg` | `photo-1560707856-3af2ff5ea652` |
  | `dentist-boy.jpg` | `photo-1758205307836-0829c799890b` |
  | `grandpa-grandson.jpg` | `photo-1758612898305-7c9e13ee21b1` |

  URL: `https://images.unsplash.com/<id>?w=2000&q=80&fm=jpg`. Anotar o fotógrafo e o link de cada foto para a página de créditos (Tarefa 11).
- [ ] **Passo 2: Construir o `Hero` portando a prévia.**
  - Título "Smiles that / run in / the family." com a linha 2 recuada e a linha 3 em itálico 300.
  - Animação `rise` linha por linha e depois o `SmileStroke` do título se desenhando e invadindo a foto.
  - Texto: "Unhurried checkups, gentle cleanings, and a team that remembers your kids’ names. South Austin’s family dentist since 2011." O ano vem de `business.foundingYear`.
  - Botão "Book an appointment" e "or call (512) 555-0148".
  - Legenda da foto: "The Hartwell family, patients since 2014".
- [ ] **Passo 3: Implementar `motion.ts`.**
- [ ] **Passo 4: Verificar no navegador do app, em 1440 px e 375 px.**
  - Não pode haver rolagem horizontal (`document.documentElement.scrollWidth === innerWidth`).
  - A legenda não pode ficar coberta pela foto pequena.
  - Com `prefers-reduced-motion` emulado, tudo aparece sem animação.
  - Atenção: o navegador do app pode capturar animações CSS pela metade. Para checar o resultado, desligar a animação via JS antes da captura.
- [ ] **Passo 5: Commit, push e mensagem ao dono** (ver no link da Vercel e localmente).

### Tarefa 4: Resto da Home e barra fixa de agendamento no celular (≈ 2 h)

**Arquivos:**
- Criar: `src/components/TrustNumbers.astro`, `src/components/ServiceHighlights.astro`, `src/components/Testimonials.astro`, `src/components/FinalCta.astro`, `src/components/BookBar.astro`, `src/content.config.ts` (só a coleção `testimonials` por enquanto), `src/content/testimonials/*.md` (3)
- Modificar: `src/pages/index.astro`, `src/layouts/BaseLayout.astro`

**Interfaces:**
- Consome: `PebblePhoto`, `SmileStroke`, `business`, `yearsInPractice`.
- Produz: a coleção `testimonials` com o schema `{ quote: string; name: string; detail: string; fictional: boolean; order: number }`.

- [ ] **Passo 1: Construir o `TrustNumbers` portando a prévia.**
  - Seção spring-deep, com a foto do dentista atravessando a divisa entre as seções.
  - Frase com os números que contam: "For {years} years, South Austin families have trusted us with {smilesCount}+ smiles, from a first tooth at 18 months to a new crown at 80."
  - Três fatos: "Same-week visits", "Most PPO plans accepted" e "Hablamos español".
  - Foto do avô com o neto e anel desenhado à mão.
- [ ] **Passo 2: Construir o `ServiceHighlights`.**
  - Os 3 serviços com página própria, cada um com link.
  - Layout editorial, sem grade de cards idênticos. Por exemplo, uma lista grande em Fraunces com uma descrição curta e o traço de sorriso no hover.
  - Por enquanto os dados ficam fixos no componente. A Tarefa 5 troca para a coleção `services`.
- [ ] **Passo 3: Construir o `Testimonials`.**
  - 3 depoimentos naturais, com a nota visível `Sample reviews — written for this demo` (quando algum tiver `fictional: true`).
  - Usar `<figure>`, `<blockquote>` e `<figcaption>`.
- [ ] **Passo 4: Construir o `FinalCta`** com um convite a agendar e o telefone.
- [ ] **Passo 5: Construir o `BookBar`.**
  - Visível só abaixo de 860 px.
  - Botão "Book an appointment" mais um botão de ligar com `aria-label="Call (512) 555-0148"`.
  - Adicionar um `padding-bottom` no `body` para a barra não cobrir o rodapé.
- [ ] **Passo 6: Verificar no navegador do app.**
  - Os números contam uma única vez.
  - A barra não cobre conteúdo no fim da página.
  - A ordem de tabulação faz sentido.
- [ ] **Passo 7: Commit, push e mensagem ao dono.**

### Tarefa 5: Páginas de serviços (≈ 2 h)

**Arquivos:**
- Criar: `src/content/services/teeth-cleaning.md`, `teeth-whitening.md`, `dental-implants.md`, `src/pages/services/index.astro`, `src/pages/services/[slug].astro`, `src/components/Faq.astro`
- Modificar: `src/content.config.ts`, `src/components/ServiceHighlights.astro`

**Interfaces:**
- Produz:
  - A coleção `services` com o schema `{ title: string; summary: string; heroImage: image(); heroAlt: string; duration: string; idealFor: string[]; faq: {q: string; a: string}[]; order: number; seoTitle: string; seoDescription: string }`. O corpo em Markdown traz o "what to expect".
  - O componente `<Faq items={{q,a}[]} />` com `<details>`/`<summary>` (sem JS).

- [ ] **Passo 1: Escrever os 3 serviços.**
  - Texto natural, específico e sem promessas médicas exageradas.
  - Cada um com 3 a 4 FAQs e "What to expect at your visit".
- [ ] **Passo 2: Construir `/services`.**
  - Introdução, os 3 serviços em destaque e uma lista simples de outros serviços (fillings, kids’ dentistry, Invisalign, emergency visits) sem página própria.
  - CTA para agendar.
- [ ] **Passo 3: Construir `/services/[slug]`** com `getStaticPaths`, hero com `PebblePhoto`, conteúdo, FAQ e `FinalCta`. Os links de agendamento levam a `/book?service=<slug>`.
- [ ] **Passo 4: Trocar o `ServiceHighlights`** para ler a coleção, ordenada por `order`.
- [ ] **Passo 5: Verificar** as 4 páginas no navegador, os links e o `?service=` no link.
- [ ] **Passo 6: Commit, push e mensagem ao dono**, explicando como criar um serviço novo copiando um `.md`.

### Tarefa 6: Página About com a equipe (≈ 1,5 h)

**Arquivos:**
- Criar: `src/content/team/*.md` (4 pessoas), `src/components/TeamGrid.astro`, `src/pages/about.astro`
- Modificar: `src/content.config.ts`

**Interfaces:**
- Produz: a coleção `team` com o schema `{ name: string; role: string; photo: image(); photoAlt: string; bio: string; order: number }`.

- [ ] **Passo 1: Escrever a história.** Fundada em 2011 por Dr. Marcus Reyes, em South Austin, com foco em visitas sem pressa. Incluir marcos de uma linha do tempo real (aqui os números de sequência são permitidos, porque é uma sequência de verdade).
- [ ] **Passo 2: Montar a equipe** (Dr. Marcus Reyes, DDS; uma segunda dentista; uma higienista; uma recepcionista que fala espanhol).
  - Fotos de retrato do Unsplash, pedindo confirmação ao dono antes de baixar.
  - Fotos com máscaras de pedrinha variadas, em layout assimétrico.
- [ ] **Passo 3: Verificar e fazer commit, push e mensagem ao dono.**

### Tarefa 7: Blog com 3 posts (≈ 2 h)

**Arquivos:**
- Criar: `src/content/blog/*.md` (3), `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`
- Modificar: `src/content.config.ts`

**Interfaces:**
- Produz: a coleção `blog` com o schema `{ title: string; description: string; pubDate: date; updatedDate?: date; author: string; cover: image(); coverAlt: string; tags: string[] }`.

- [ ] **Passo 1: Escrever 3 posts úteis**, de 600 a 900 palavras cada:
  - "How often should kids see the dentist?";
  - "Is professional teeth whitening safe?";
  - "What to expect when you get a dental implant".

  Os temas podem ser ajustados.
- [ ] **Passo 2: Construir a listagem.** O post mais recente aparece em destaque e os outros em lista editorial, com data em formato americano ("March 4, 2026").
- [ ] **Passo 3: Construir a página do post.**
  - Coluna de leitura de 65 a 75 caracteres, com Fraunces nos títulos.
  - Mostrar autor e data.
  - Links para o serviço relacionado e um CTA no fim.
- [ ] **Passo 4: Verificar, commit, push e mensagem ao dono**, explicando como publicar um post novo.

### Tarefa 7A: Páginas Insurance & payment e Your first visit (≈ 2 h)

*(Acrescentada pelo dono em 2026-12-16.)*

**Arquivos:**
- Criar: `src/data/insurance.ts`, `src/pages/insurance.astro`, `src/pages/first-visit.astro`
- Modificar: `src/components/Footer.astro` (links), `src/pages/services/index.astro` (links para as duas páginas)

**Interfaces:**
- Produz: em `src/data/insurance.ts`:
  ```ts
  export const acceptedPlans: string[];      // nomes de convênios PPO comuns nos EUA, em ordem alfabética
  export const paymentMethods: string[];     // 'Visa, Mastercard, Amex, Discover', 'HSA and FSA cards', 'Apple Pay and Google Pay', 'CareCredit financing'
  export const membershipPlan: { name: string; priceMonthly: number; priceYearly: number; includes: string[] };
  ```
  O `membershipPlan` tem `name: 'Bright Smile Membership'`, `priceMonthly: 29` e `priceYearly: 299`, e inclui 2 limpezas e exames por ano, raios X e 15% de desconto nos outros tratamentos.

- [ ] **Passo 1: Escrever `insurance.ts`** com 8 a 10 convênios PPO e uma frase de rodapé: "Don't see your plan? Call us — we'll check your benefits for free." O plano de assinatura é para quem não tem convênio.
- [ ] **Passo 2: Construir `/insurance`.**
  - Título editorial e a lista de convênios em colunas tipográficas, sem logos e sem cards.
  - Bloco "How billing works" com 3 passos reais, numerados.
  - Formas de pagamento.
  - O plano de assinatura destacado com o traço de sorriso sob o preço, que é o único destaque da página.
  - CTA "Check my benefits" → `/contact`.
- [ ] **Passo 3: Construir `/first-visit`.**
  - Passos numerados (é uma sequência real): check-in e papelada online; conversa sem pressa; exame e raios X; limpeza; plano de tratamento sem pressão para decidir.
  - Duração total ("about 60–75 minutes"), o que levar e uma seção "Nervous about the dentist?" com o que a clínica faz para ajudar.
  - CTA para `/book`.
- [ ] **Passo 4: Ligar as páginas.** Acrescentar as duas páginas ao rodapé e à `/services`. O menu principal continua com 4 itens.
- [ ] **Passo 5: Verificar** as duas páginas em 1440 px e 375 px, sem rolagem horizontal.
- [ ] **Passo 6: Commit, push e mensagem ao dono.**

### Tarefa 7B: Página Emergency, linha de emergência no topo e FAQ na Home (≈ 1,5 h)

*(Acrescentada pelo dono em 2026-12-16.)*

**Arquivos:**
- Criar: `src/pages/emergency.astro`, `src/components/EmergencyLine.astro`, `src/data/homeFaq.ts`
- Modificar: `src/layouts/BaseLayout.astro` (EmergencyLine acima do Header), `src/pages/index.astro` (Faq antes do FinalCta), `src/components/Footer.astro`

**Interfaces:**
- Consome: `<Faq items />` (Tarefa 5) e `business.phoneE164`/`phoneDisplay`.
- Produz: `homeFaq: { q: string; a: string }[]` em `src/data/homeFaq.ts`, com 5 a 6 perguntas: "Are you accepting new patients?", "Do you see kids?", "Do you take my insurance?" (com link para `/insurance`), "What if I'm nervous?" (com link para `/first-visit`), "Do you offer same-day emergency visits?" (com link para `/emergency`) e "Is there parking?".

- [ ] **Passo 1: Construir o `EmergencyLine`.** É uma linha fina no topo da página, fundo spring-deep e texto limestone, com o texto "Dental emergency? Call (512) 555-0148 — same-day visits when you need them." O telefone é um link `tel:`. Não fica fixa nem fecha; é só uma linha.
- [ ] **Passo 2: Construir `/emergency`.**
  - Título direto e o botão de ligar grande no topo (o botão principal da página é ligar, não agendar).
  - "What to do right now": dente quebrado, dente arrancado (guardar no leite e vir em até 1 hora), dor forte e inchaço, com cuidados enquanto o paciente vem para a clínica.
  - "When to go to the ER instead", para inchaço que dificulta respirar ou engolir.
  - O horário de atendimento vem de `formatHours`.
- [ ] **Passo 3: Criar a FAQ da Home** com `homeFaq.ts` e o `Faq`, colocada antes do `FinalCta`.
- [ ] **Passo 4: Verificar.**
  - A linha de emergência aparece em todas as páginas, e o link "Skip to content" continua sendo o primeiro foco.
  - A FAQ abre e fecha pelo teclado.
  - Não há rolagem horizontal em 375 px.
- [ ] **Passo 5: Commit, push e mensagem ao dono.**

### Tarefa 8: Lógica dos formulários com testes (≈ 2 h)

**Arquivos:**
- Criar: `src/lib/forms/validate.ts`, `src/lib/forms/email.ts`, `src/lib/forms/handler.ts`, `tests/validate.test.ts`, `tests/email.test.ts`, `tests/handler.test.ts`

**Interfaces:**
- Produz:
  ```ts
  type FieldErrors = Record<string, string>;
  type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };
  interface ContactInput { name: string; email: string; phone?: string; message: string }
  interface BookingInput { name: string; email: string; phone: string; service: string;
    newPatient: boolean; days: ('Monday'|'Tuesday'|'Wednesday'|'Thursday'|'Friday')[];
    timeOfDay: 'Morning'|'Afternoon'|'Any time'; notes?: string }
  validateContact(fields: Record<string, string | string[]>): Result<ContactInput>
  validateBooking(fields: Record<string, string | string[]>, serviceSlugs: string[]): Result<BookingInput>
  escapeHtml(s: string): string
  buildContactEmail(input: ContactInput, b: Business): { subject: string; text: string; html: string; replyTo: string }
  buildBookingEmail(input: BookingInput, b: Business): { subject: string; text: string; html: string; replyTo: string }
  type SendFn = (msg: { to: string; subject: string; text: string; html: string; replyTo: string }) => Promise<void>;
  handleFormPost(opts: { request: Request; kind: 'contact' | 'book'; send: SendFn; to: string | undefined;
    serviceSlugs: string[]; business: Business }): Promise<Response>
  ```
  Os campos chegam como `FormData` convertido em objeto. O honeypot é o campo `company_website`. Os redirecionamentos usam o `kind`: sucesso → `/thanks?form=<kind>`; falha → `/<kind>?status=invalid|error` (`/contact` ou `/book`). No assunto do e-mail, o nome do serviço vem do slug convertido para título (`teeth-cleaning` → `Teeth Cleaning`; `other` → `Other`).

- [ ] **Passo 1: Escrever os testes que falham, em `tests/validate.test.ts`.**
  - `validateContact({name:'  ', email:'a@b.co', message:'Hi'})` → erro em `name`: `'Please enter your name.'`
  - E-mail `'not-an-email'` → erro em `email`: `'Please enter a valid email address.'`
  - Mensagem com 2001 caracteres → erro em `message`: `'Please keep your message under 2,000 characters.'`
  - Nome com 101 caracteres → erro em `name`.
  - Valores com espaços nas pontas são aparados: `' Ana '` → `'Ana'`.
  - Telefones `'512.555.0148'`, `'+1 (512) 555 0148'` e `'5125550148'` são aceitos. `'555-0148'` gera erro em `phone`: `'Please enter a 10-digit US phone number.'`
  - `validateBooking` sem `days` → erro em `days`: `'Pick at least one day that works for you.'`
  - `service` fora de `serviceSlugs` e diferente de `'other'` → erro em `service`.
  - `newPatient: 'yes'` → `true`.
- [ ] **Passo 2: Escrever os testes que falham, em `tests/email.test.ts`.**
  - O nome `'<img src=x onerror=alert(1)>'` aparece no `html` como `'&lt;img src=x onerror=alert(1)&gt;'` e cru no `text`.
  - O `subject` do pedido de horário é `'New appointment request — Ana Lima (Teeth Cleaning)'`.
  - O `replyTo` é igual ao e-mail do visitante.
- [ ] **Passo 3: Escrever os testes que falham, em `tests/handler.test.ts`.** Usar um `send` falso.
  - Honeypot preenchido → `send` não é chamado; com `Accept: application/json`, a resposta é 200 `{ ok: true }`.
  - Dados válidos com `Accept: application/json` → 200 `{ ok: true }` e `send` chamado uma vez com `to`.
  - Dados inválidos com JSON → 422 `{ ok: false, errors }`.
  - Dados válidos sem JSON (formulário comum) → 303 com `Location: /thanks?form=book`.
  - Inválidos sem JSON → 303 com `Location: /book?status=invalid`.
  - `send` lança erro, ou `to` é `undefined` → com JSON, 502 `{ ok: false, message: "We couldn't send your request. Please call us at (512) 555-0148." }`; sem JSON, 303 para `/book?status=error`.
- [ ] **Passo 4: Rodar `npm test`.** Resultado esperado: FALHA nos três arquivos.
- [ ] **Passo 5: Implementar `validate.ts`, `email.ts` (todo valor interpolado no HTML passa por `escapeHtml`) e `handler.ts`.**
- [ ] **Passo 6: Rodar `npm test`.** Resultado esperado: todos PASSAM.
- [ ] **Passo 7: Commit e mensagem ao dono**, explicando em português o que os testes garantem.

### Tarefa 9: Páginas Book, Contact e Thanks, com os endpoints (≈ 2 h)

**Arquivos:**
- Criar: `src/components/BookingForm.astro`, `src/components/ContactForm.astro`, `src/components/FormStatus.astro`, `src/components/HoursList.astro`, `src/components/MapBlock.astro`, `src/scripts/forms.ts`, `src/pages/book.astro`, `src/pages/contact.astro`, `src/pages/thanks.astro`, `src/pages/api/contact.ts`, `src/pages/api/book.ts`, `.env.example`
- Modificar: `package.json` (`resend`)

**Interfaces:**
- Consome: `handleFormPost`, `validate*`, a coleção `services` (slugs), `formatHours`.
- Produz:
  - `POST /api/contact` e `POST /api/book`, ambos com `export const prerender = false`. Cada um chama `handleFormPost` com `send` = Resend (`from: 'Bright Smile Demo <onboarding@resend.dev>'`), `to: import.meta.env.FORMS_TO_EMAIL` e a chave `RESEND_API_KEY`.
  - `/thanks?form=contact|book` mostra uma mensagem diferente para cada formulário.

- [ ] **Passo 1: Explicar e instalar o Resend.** Explicar ao dono o que é o Resend e por que ele é necessário, e rodar `npm i resend`.
- [ ] **Passo 2: Implementar os dois endpoints.**
- [ ] **Passo 3: Construir os formulários.**
  - Os formulários enviam para `/api/*` com `method="post"`.
  - Labels visíveis, `autocomplete` correto, `required`, `inputmode="tel"` e a mensagem de erro de cada campo ligada por `aria-describedby`.
  - Honeypot `company_website` escondido de pessoas e de leitores de tela (`aria-hidden`, `tabindex="-1"`, fora da tela).
  - O pedido de horário pré-seleciona o serviço que vier em `?service=`.
  - O `FormStatus` lê `?status=invalid|error` e mostra a mensagem com o telefone.
  - Botões: "Request appointment" e "Send message".
- [ ] **Passo 4: Implementar `forms.ts`.**
  - Intercepta o envio, faz o POST com `Accept: application/json` e desabilita o botão enquanto envia ("Sending…").
  - Sucesso: troca o formulário pela confirmação e move o foco para ela.
  - Erro: preenche as mensagens por campo e foca o primeiro erro.
  - A região de status usa `aria-live="polite"`.
- [ ] **Passo 5: Construir `/contact`.**
  - Formulário, telefone clicável, e-mail, endereço fictício e `HoursList`.
  - `MapBlock`: iframe do Google Maps com `loading="lazy"` e a consulta `business.mapQuery`, sem alfinete. Abaixo dele, o link "Get directions" para a mesma área.
- [ ] **Passo 6: Explicar ao dono como configurar o Resend.**
  - Ele cria uma conta no Resend (com o e-mail em que quer receber os pedidos) e uma API key.
  - Coloca os valores no `.env` local (`RESEND_API_KEY`, `FORMS_TO_EMAIL`) e em Settings → Environment Variables da Vercel.
  - Quem digita a chave é o dono; o agente não digita a chave.
- [ ] **Passo 7: Verificar localmente.**
  - Enviar os dois formulários com JS e com o JS desligado, e conferir a chegada do e-mail.
  - Testar um erro com o `FORMS_TO_EMAIL` vazio: a mensagem com o telefone aparece.
- [ ] **Passo 8: Commit, push e verificação na Vercel**, com um envio real no link publicado.
- [ ] **Passo 9: Mensagem ao dono.**

### Tarefa 10: SEO completo, imagens de compartilhamento e página 404 (≈ 2 h)

**Arquivos:**
- Criar: `src/assets/og/default.png`, `home.png`, `services.png`, `blog.png` (1200×630, desenhadas no estilo do site e exportadas de um HTML via captura de tela no navegador do app), `src/pages/404.astro`
- Modificar: `src/lib/seo.ts`, `tests/seo.test.ts`, `src/components/Seo.astro`, todas as páginas (título e descrição próprios)

**Interfaces:**
- Produz:
  - `dentistSchema(b: Business): object` (`@type: 'Dentist'`, name, telephone, email, url, address `PostalAddress`, geo, `openingHoursSpecification`, priceRange `'$$'`, `availableLanguage`);
  - `breadcrumbSchema(items: {name: string; url: string}[]): object`;
  - `blogPostingSchema(post: {title; description; pubDate: Date; updatedDate?: Date; author: string; url: string; image: string}): object`;
  - `pageTitle(title?: string): string` (`'Teeth Whitening | Bright Smile Family Dental'`, e só o nome do negócio quando não há título).

- [ ] **Passo 1: Escrever os testes que falham.**
  - `dentistSchema(business)['@type'] === 'Dentist'`.
  - `openingHoursSpecification[0]` igual a `{ '@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Tuesday','Wednesday','Thursday'], opens:'07:30', closes:'17:00' }`.
  - `address.postalCode === '78704'`.
  - `breadcrumbSchema` gera `position` 1..n.
  - `blogPostingSchema(...).datePublished` em ISO.
  - `pageTitle()` igual a `'Bright Smile Family Dental'`.
- [ ] **Passo 2: Rodar `npm test`.** Resultado esperado: FALHA.
- [ ] **Passo 3: Implementar as funções.**
- [ ] **Passo 4: Rodar `npm test`.** Resultado esperado: PASSA.
- [ ] **Passo 5: Ligar o SEO no `Seo`.**
  - JSON-LD do `Dentist` em todas as páginas, `BreadcrumbList` nas internas e `BlogPosting` nos posts.
  - `og:image` absoluta.
  - Título e descrição únicos por página, com descrições de 140 a 160 caracteres.
- [ ] **Passo 6: Criar as imagens de compartilhamento.**
- [ ] **Passo 7: Criar a página 404.**
  - Título grande no estilo do hero, por exemplo "This page must have skipped its checkup."
  - Links para Home, Services e Book, e o telefone.
- [ ] **Passo 8: Verificar.**
  - `npm run build` gera `sitemap-index.xml` e as páginas sem erros.
  - Validar o JSON-LD da Home e de um post no Rich Results Test (o dono cola o HTML, porque a página tem `noindex`).
  - Uma rota inexistente mostra a 404.
- [ ] **Passo 9: Commit, push e mensagem ao dono.**

### Tarefa 11: Acessibilidade, Lighthouse, créditos e guia do modelo (≈ 2 h)

**Arquivos:**
- Criar: `src/pages/credits.astro`, `README.md`
- Modificar: o que as auditorias apontarem

- [ ] **Passo 1: Rodar o Lighthouse (modo celular) na versão publicada** em `/`, `/services/teeth-whitening`, `/blog/<post>`, `/insurance`, `/emergency`, `/contact` e `/book`. Resultado esperado: ≥ 95 em Performance, Accessibility e Best Practices. Em SEO, só "Page is blocked from indexing" pode falhar.
- [ ] **Passo 2: Corrigir o que estiver abaixo da meta.** Os suspeitos de sempre são o tamanho da imagem do hero, a fonte bloqueando a renderização, o CLS das fotos sem `width`/`height` e o contraste do texto pool sobre spring-deep.
- [ ] **Passo 3: Testar só com o teclado.**
  - Navegar com Tab pelas 5 páginas: o foco fica sempre visível, o menu do celular funciona e os formulários podem ser preenchidos e enviados.
  - Ativar o `prefers-reduced-motion` e conferir que tudo aparece parado.
- [ ] **Passo 4: Criar a página `/credits`.** Lista o fotógrafo e o link do Unsplash de cada foto, e é linkada no rodapé.
- [ ] **Passo 5: Escrever o `README.md` em português.**
  - Como rodar o projeto (`npm install`, `npm run dev`, `npm test`).
  - Checklist "Adaptar para um cliente novo", nesta ordem:
    1. `business.ts`, incluindo `isDemo: false`;
    2. remover o `X-Robots-Tag` do `vercel.json` (o teste avisa);
    3. `tokens.css`;
    4. fotos;
    5. conteúdo das coleções;
    6. textos do hero;
    7. imagens OG;
    8. domínio próprio verificado no Resend, trocando o `from`;
    9. variáveis de ambiente na Vercel.
- [ ] **Passo 6: Apagar a pasta `prototypes/` e ajustar `.claude/launch.json`.** Pedir confirmação ao dono antes de apagar.
- [ ] **Passo 7: Commit, push e mensagem final ao dono**, com o link pronto para enviar a clientes e as notas do Lighthouse.
