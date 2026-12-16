# Bright Smile Family Dental — documento de design

Data: 2026-12-13 · Status: aguardando aprovação

## 1. Intenção e por quê

Site de demonstração para o portfólio de um desenvolvedor iniciante que quer
vender sites para pequenas empresas nos EUA. O negócio é fictício:
"Bright Smile Family Dental", clínica odontológica familiar em South Austin,
Texas.

O site tem duas funções:

1. **Vitrine.** Um link enviado a potenciais clientes (donos de clínicas,
   salões, oficinas) que precisa parecer um site que uma clínica americana
   pagaria caro, e não um template ou um site "com cara de IA".
2. **Modelo base reaproveitável.** Ao fechar um cliente real, o dono copia o
   projeto e troca dados, textos, fotos e cores sem reescrever as páginas.

O dono do projeto está aprendendo. Cada decisão e comando é explicado em
português simples, e o trabalho é dividido em etapas de 1 a 2 horas, cada uma
com algo visível funcionando no final.

## 2. Objetivos, não objetivos e anti-objetivos

**Objetivos**
- Páginas: Home, Services (visão geral + 3 serviços), About, Blog (listagem +
  3 posts), Contact, Book (pedido de horário) e 404 personalizada.
- Acrescentadas pelo dono em 2026-12-16: Insurance & payment, Your first
  visit, Emergency e uma FAQ geral na Home (ver 5.4).
- O formulário de contato e o pedido de horário enviam e-mail de verdade.
- Lighthouse ≥ 95 em Performance, Accessibility e Best Practices, medido no
  celular, nas páginas principais. Em SEO, todos os itens passam exceto o de
  indexação, que falha de propósito na demonstração (ver 5.6.1).
- SEO completo: título e descrição por página, canonical, Open Graph e
  Twitter cards com imagem, dados estruturados (`Dentist`/LocalBusiness,
  `BlogPosting`, `BreadcrumbList`), `sitemap.xml` e `robots.txt`.
- Acessibilidade básica bem feita (WCAG 2.2 AA como referência).
- Perfeito no celular, com o botão "Book an appointment" sempre visível.
- Publicado na Vercel, com um link para enviar a clientes.
- Estrutura reaproveitável: dados do negócio, tema e conteúdo separados do
  layout.

**Não objetivos**
- Painel de administração, login ou CMS. Quem edita é o desenvolvedor.
- Agendamento em tempo real com calendário e horários disponíveis. É um
  pedido de horário que chega por e-mail.
- Banco de dados. Nada é salvo além do e-mail enviado.
- Site em vários idiomas. Tudo em inglês americano. A frase "Hablamos
  español" é só um diferencial da clínica fictícia.

**Anti-objetivos (fracasso mesmo que funcione)**
- Visual genérico ou "com cara de IA": layout meio a meio previsível, grades
  de cards arredondados idênticos, sombras cinza em tudo, rótulos em CAIXA
  ALTA acima de cada título, gradientes decorativos.
- Fotos de banco de imagem artificiais, texto amontoado, letras pequenas.
- Excesso de cores ou cores fortes.
- Animações exageradas, ou animações que deixam o site lento.
- Textos que soem traduzidos ou robóticos. O inglês tem que ser natural e
  persuasivo, de clínica americana real.
- Qualquer coisa que faça o visitante achar que a clínica existe de verdade
  sem perceber que é uma demonstração.

## 3. Restrições

- Conteúdo 100% em inglês americano. Explicações ao dono em português.
- O rodapé de todas as páginas tem o aviso discreto: "Demo website —
  fictional business".
- Os depoimentos são marcados visivelmente como fictícios.
- Hospedagem na Vercel (plano gratuito).
- Tecnologias padrão de mercado.
- Ambiente do dono: Windows 11, Node.js 26 LTS e Git já instalados.
- Contas que o dono vai criar ao longo do caminho (todas gratuitas): GitHub,
  Vercel e Resend.
- Ritmo: cerca de 10 h/semana, em etapas de 1 a 2 h, cada uma terminando com
  algo visível e com instruções de como ver o resultado.

## 4. Abordagens consideradas

| Abordagem | Prós | Contras |
|---|---|---|
| **Astro** (escolhida) | Feito para sites de conteúdo; componentes reaproveitáveis; posts e serviços em Markdown; entrega HTML sem JavaScript por padrão (Lighthouse alto); funções de servidor na Vercel para os formulários | Menos famoso que o Next.js |
| Next.js | O mais conhecido do mercado e feito pela Vercel | Pensado para apps complexos: mais conceitos, mais configuração e mais JavaScript no navegador. Excesso para um site de conteúdo e para um iniciante |
| HTML/CSS/JS puros | O mais simples de entender | Sem componentes: cabeçalho e rodapé copiados em cada página. Ruim para reaproveitar, que é um dos dois objetivos |

O dono escolheu o **Astro**.

## 5. Decisões já tomadas

### 5.1 Identidade visual (aprovada a partir da prévia)

A referência visual é `prototypes/hero-preview.html`, aprovada pelo dono. Ela
é descartável e não vira código do site, mas o visual final segue ela.

- **Conceito:** editorial e assimétrico, inspirado em Austin. Lembra as
  piscinas naturais de calcário (Barton Springs) e as flores silvestres do
  Texas.
- **Detalhe recorrente (assinatura): o "traço de sorriso".** Uma linha
  amarela desenhada à mão, em forma de sorriso. Aparece:
  - sob o logo;
  - sob o título do hero, desenhando-se ao carregar e invadindo a foto;
  - sublinhando números;
  - no hover dos links do menu.

  Pode aparecer em outros pontos com moderação, nunca como enfeite em
  tudo.
- **Fotos com formas orgânicas de "pedrinha de rio"** (clip-path em SVG),
  sobreposições entre fotos, um anel desenhado à mão em volta de fotos
  pequenas, e fotos atravessando a divisa entre seções. Nada de foto como
  retângulo simples ao lado do texto.
- **Cores (tokens):**
  - limestone `#F2F4EF` (fundo)
  - stone `#DCE1D8`
  - ink `#12302C` (texto)
  - spring `#0F6E66` (ação principal)
  - spring-deep `#0B4A44` (seções escuras)
  - pool `#A9DCD3`
  - sun `#E8B23A` (apenas para o traço de sorriso)
- **Textura:** ruído sutil de "pedra calcária" no fundo.
- **Tipografia:** Fraunces (variável, eixos SOFT e WONK) para títulos, com
  títulos grandes e linhas recuadas. Hanken Grotesk para o texto. Corpo de
  texto ≥ 17 px e linhas com menos de 80 caracteres.
- **Evitar:**
  - rótulos em CAIXA ALTA;
  - separadores com "·";
  - números de seção (01/02/03), a não ser em sequências reais;
  - grades de cards idênticos;
  - sombras genéricas;
  - destacar uma única palavra do título com outra cor.
- **Celular:** barra fixa no rodapé da tela com "Book an appointment" e um
  botão de ligar.

### 5.2 Animações

- O título do hero sobe linha por linha e, em seguida, o traço de sorriso se
  desenha. É o único momento "orquestrado".
- Textos e imagens entram suavemente ao rolar a página.
- Parallax leve nas fotos.
- Botões, links e cards reagem ao mouse.
- Números contam ao aparecer: 15 anos e mais de 4.000 sorrisos.
- `prefers-reduced-motion` desliga tudo isso, e o conteúdo fica visível e
  parado.
- JavaScript mínimo, sem bibliotecas de animação. Só CSS,
  IntersectionObserver e requestAnimationFrame.

### 5.3 Organização para reaproveitamento

- **`src/data/business.ts`:** um único arquivo com os dados do negócio
  (nome, slogan, telefone, e-mail, endereço, coordenadas, horários, ano de
  fundação, números de destaque, redes sociais e e-mail que recebe os
  formulários). Todas as páginas, o rodapé, os dados estruturados e os
  e-mails leem daqui.
- **`src/styles/tokens.css`:** cores, fontes e espaçamentos. Trocar o tema de
  um cliente novo é editar este arquivo.
- **Componentes de seção reaproveitáveis:** cabeçalho, rodapé, hero, seção
  de números, grade de serviços, depoimentos, chamada final, FAQ, formulário
  e traço de sorriso. As páginas são montadas combinando esses componentes.
- **Content collections do Astro (Markdown):**
  - `services`: os 3 serviços;
  - `blog`: os 3 posts;
  - `team`: a equipe;
  - `testimonials`: os depoimentos, com o campo `fictional`.

  Criar um post ou um serviço novo é copiar um arquivo e editar.
- **Documentação do modelo:** um `README.md` em português explica o que
  trocar para um cliente novo e em que ordem.

### 5.4 Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Hero, destaques dos serviços, diferenciais (seção de números da prévia), depoimentos fictícios marcados, chamada final para agendar |
| `/services` | Visão geral de todos os serviços, com destaque para os 3 com página própria |
| `/services/teeth-cleaning`, `/services/teeth-whitening`, `/services/dental-implants` | Página por serviço: o que é, para quem, como funciona a consulta, FAQ e chamada para agendar |
| `/about` | História da clínica (desde 2011) e equipe |
| `/blog` e `/blog/[slug]` | Listagem e 3 posts de exemplo úteis para pacientes |
| `/contact` | Formulário de contato, mapa, horários, telefone e endereço |
| `/book` | Formulário de pedido de horário. Todos os botões "Book an appointment" apontam para cá |
| 404 | Página personalizada, no tom da marca, com links úteis |
| `/insurance` | Insurance & payment: convênios PPO aceitos, como funciona o faturamento ("we file the claims for you"), formas de pagamento, financiamento e um plano de assinatura próprio para quem não tem convênio (Bright Smile Membership) |
| `/first-visit` | Your first visit: o passo a passo da primeira consulta, numerado porque é uma sequência real, com o que levar e quanto tempo leva. Fala diretamente com quem tem medo de dentista |
| `/emergency` | Dental emergencies: o que fazer agora (dente quebrado, dor forte, dente arrancado), atendimento no mesmo dia e o botão de ligar em destaque. Uma linha discreta "Dental emergency? Call …" aparece no topo de todas as páginas |
| Home (FAQ) | Uma seção de perguntas frequentes gerais na Home ("Do you see kids?", "Are you accepting new patients?", "Do you take my insurance?"), antes da chamada final |

### 5.5 Formulários e e-mail

- Os dois formulários (contato e pedido de horário) enviam para endpoints do
  Astro que rodam como funções na Vercel (`@astrojs/vercel`). O resto do site
  é estático.
- O envio usa o **Resend**. A chave fica em variável de ambiente
  (`RESEND_API_KEY`), nunca no código. O e-mail que recebe também vem de
  variável de ambiente.
- Campos do pedido de horário: nome, telefone, e-mail, serviço desejado,
  paciente novo ou não, dias e período preferidos (manhã/tarde) e mensagem
  opcional.
- Validação no navegador (HTML nativo + mensagens claras) e de novo no
  servidor.
- Anti-spam: um campo-armadilha escondido (honeypot).
- **Funciona sem JavaScript:** o formulário envia normalmente e o servidor
  redireciona para uma página de confirmação. Com JavaScript, o envio
  acontece na mesma página, com mensagem de sucesso ou erro anunciada para
  leitores de tela.
- O e-mail recebido tem `reply-to` com o e-mail do visitante.
- *(Decisão do construtor)* Como o site usa o endereço gratuito
  `*.vercel.app`, não há domínio próprio para verificar no Resend. Os
  e-mails saem do remetente de teste do Resend (`onboarding@resend.dev`) e
  chegam só na caixa de entrada do dono da conta Resend, ou seja, do
  desenvolvedor. Isso é suficiente para a demonstração, porque o dono vê
  cada pedido que um potencial cliente testar. O visitante não recebe e-mail
  de confirmação, só a mensagem na tela. Para clientes reais com domínio
  próprio, o README explica como verificar o domínio e trocar o remetente.

### 5.6 Performance

- Fontes hospedadas no próprio site (pacotes `@fontsource-variable`), sem
  depender do Google Fonts.
- As fotos escolhidas no Unsplash ficam baixadas dentro do projeto e são
  otimizadas pelo componente de imagem do Astro: AVIF/WebP, tamanhos
  responsivos e lazy loading fora da primeira tela.
- O mapa não carrega na abertura da página. Ele carrega com lazy loading ou
  aparece como imagem até o visitante interagir.
- Meta: Lighthouse ≥ 95 no celular em todas as categorias.

### 5.6.1 Indexação (decisão do dono)

- O site de demonstração **não é indexado** pelos buscadores, para que uma
  clínica fictícia não apareça em buscas reais.
- O controle é a configuração `isDemo` em `src/data/business.ts`:
  - **`isDemo: true`:** o site recebe `<meta name="robots" content="noindex, nofollow">`
    em todas as páginas, `robots.txt` com `Disallow: /` e o cabeçalho
    `X-Robots-Tag: noindex`.
  - **`isDemo: false`:** indexação normal, para clientes reais.
- Todo o resto do SEO continua presente com `isDemo: true` (títulos,
  descrições, canonical, Open Graph, dados estruturados e sitemap), para
  demonstrar o trabalho.

### 5.7 Acessibilidade

- Contraste AA, foco visível em tudo e link "Skip to content".
- HTML semântico (landmarks, um `h1` por página, hierarquia de títulos).
- Labels em todos os campos e erros ligados ao campo (`aria-describedby`).
- Menu do celular operável por teclado, com `aria-expanded`.
- Texto alternativo descritivo nas fotos e decorações SVG marcadas como
  `aria-hidden`.
- Respeito a `prefers-reduced-motion`.

### 5.8 Fotos e conteúdo

- Fotos reais de bancos gratuitos (Unsplash/Pexels), naturais e não posadas.
  As fotos da prévia são as candidatas iniciais. Os créditos dos fotógrafos
  ficam numa página ou seção de créditos.
- Os nomes de pessoas são fictícios: Dr. Marcus Reyes, família Hartwell,
  Theo etc.
- Telefone no formato fictício americano `(512) 555-0148`.
- *(Decisão do construtor)* O endereço é claramente fictício (rua com nome
  inventado, sem número real). O mapa mostra a região de South Austin sem
  alfinete sobre nenhum prédio ou negócio real. O link "Get directions"
  aponta para essa área, e não para um endereço exato.
- Os e-mails exibidos no site usam o domínio fictício reservado
  `brightsmile.example`, que não envia nem recebe nada. Os formulários
  continuam funcionando pelo Resend.
- Textos escritos como uma clínica americana real escreveria: frases
  curtas, específicas e calorosas, sem clichês de marketing.

### 5.9 Publicação e versionamento

- Git desde a primeira etapa, com commits ao fim de cada etapa.
- Repositório no GitHub conectado à Vercel. Cada `git push` publica uma
  versão nova automaticamente.
- O endereço final é o subdomínio gratuito da Vercel (`*.vercel.app`).
- *(Decisão do construtor)* O site vai ao ar cedo, nas primeiras etapas, com
  uma Home simples, e cada etapa seguinte publica o que avançou. Assim
  existe sempre um link funcionando, mesmo antes de tudo ficar pronto. Não há
  prazo definido; o escopo total estimado é de 30 a 40 horas. Com as 4
  seções acrescentadas, ficam mais 3 a 4 horas.

### 5.10 Qualidade

- A lógica dos formulários (validação e montagem do e-mail) tem testes
  automatizados (Vitest).
- Ao fim de cada etapa: verificação visual no navegador, no celular e no
  computador.
- Lighthouse rodado nas etapas finais e antes da publicação.

## 6. Deixado ao construtor

- A estrutura exata de pastas e os nomes de componentes dentro do padrão do
  Astro.
- O layout detalhado de cada página além do hero e da seção de números,
  seguindo os princípios da seção 5.1.
- Os textos finais em inglês, os temas dos 3 posts e as fotos definitivas.
- Como mostrar o mapa (iframe com lazy loading ou imagem + link "Get
  directions"), desde que não prejudique a performance.
- A ordem e a divisão exata das etapas, respeitando 1 a 2 h cada, com algo
  visível no fim.
