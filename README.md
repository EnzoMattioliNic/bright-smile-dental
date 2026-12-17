# Bright Smile Family Dental — site de demonstração

Site de portfólio de uma clínica odontológica **fictícia** em Austin, Texas.
Serve de modelo para sites de pequenas empresas nos EUA.

- **No ar:** https://bright-smile-dental-orpin.vercel.app
- **Tecnologia:** [Astro](https://astro.build) com CSS próprio, publicado na [Vercel](https://vercel.com)
- **Formulários:** enviam e-mail de verdade pelo [Resend](https://resend.com)

## Como rodar no seu computador

Precisa do Node.js 22 ou mais novo. No PowerShell, use `npm.cmd` no lugar de `npm` se aparecer erro de permissão.

```powershell
npm.cmd install      # instala as dependências (só na primeira vez)
npm.cmd run dev      # abre o site em http://localhost:4321
npm.cmd test         # roda os testes automáticos
npm.cmd run check    # confere erros de tipo no código
npm.cmd run build    # monta a versão final, como a Vercel faz
```

Para os formulários enviarem e-mail no seu computador, copie `.env.example` para `.env` e preencha
`RESEND_API_KEY` e `FORMS_TO_EMAIL`. O `.env` nunca vai para o GitHub.

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Nome, telefone, endereço, horários, e-mails | `src/data/business.ts` |
| Cores, fontes e espaçamentos | `src/styles/tokens.css` |
| Menu e links do rodapé | `src/data/navigation.ts` |
| Serviços, equipe, depoimentos, posts do blog | `src/content/` (um arquivo Markdown por item) |
| Perguntas da Home, convênios, créditos das fotos | `src/data/homeFaq.ts`, `src/data/insurance.ts`, `src/data/credits.ts` |
| Fotos | `src/assets/photos/` e `src/assets/team/` |
| Imagens de compartilhamento (WhatsApp, LinkedIn) | geradas por `scripts/og-images.mjs` em `src/assets/og/` |
| Lógica dos formulários (validação e e-mail) | `src/lib/forms/` (com testes em `tests/`) |
| SEO e dados estruturados do Google | `src/components/Seo.astro` e `src/lib/seo.ts` |

## Checklist: adaptar para um cliente novo

Faça nesta ordem. Depois de cada passo, rode `npm.cmd run dev` e confira.

1. **Dados da empresa** em `src/data/business.ts`: nome, telefone, endereço, coordenadas, horários,
   e-mails, ano de fundação, idiomas, a linha embaixo do logo (`brandLine`) e o endereço final do
   site (`siteUrl`, que o `astro.config.mjs` já lê daqui).
   Mude **`isDemo` para `false`**: isso libera o site para o Google.
2. **Bloqueio do Google na Vercel:** apague o bloco `X-Robots-Tag` de `vercel.json`.
   Se esquecer, `npm.cmd test` falha e avisa.
3. **Aviso de demo:** o "Demo website — fictional business" do rodapé some sozinho com `isDemo: false`
   (junto com o link "Photo credits"). O aviso "Sample reviews" some quando nenhum depoimento tiver
   `fictional: true`.
4. **Cores e fontes** em `src/styles/tokens.css`.
5. **Fotos:** substitua os arquivos em `src/assets/` pelas fotos do cliente (de preferência, fotos reais
   da equipe e do consultório). Atualize `src/data/credits.ts` ou remova a página `/credits`.
6. **Conteúdo** em `src/content/`: serviços, equipe e posts.
   **Depoimentos precisam ser reais** e usados com permissão do paciente. Nos EUA, depoimento inventado
   é proibido pela FTC.
7. **Textos das páginas:** hero (`src/components/Hero.astro`), perguntas da Home, convênios aceitos,
   plano de assinatura, primeira visita e emergência. **O dentista deve revisar** as orientações de
   `src/pages/emergency.astro` e `src/pages/first-visit.astro`.
8. **Imagens de compartilhamento:** ajuste a lista de fotos e a faixa de cada uma em
   `scripts/og-images.mjs` e rode `node scripts/og-images.mjs`.
9. **E-mail dos formulários:** no Resend, verifique o domínio do cliente (o Resend mostra os registros
   DNS para adicionar) e troque `FROM_ADDRESS` em `src/lib/forms/resend.ts` por um endereço desse
   domínio, por exemplo `Bright Smile <forms@clinica.com>`.
10. **Variáveis na Vercel** (Settings → Environments → Production): `RESEND_API_KEY` (tipo Secret) e
    `FORMS_TO_EMAIL` (o e-mail da recepção). Depois, faça um Redeploy.
    Os formulários já aceitam no máximo 5 envios a cada 10 minutos por visitante. Se o site receber muito
    spam, crie também uma regra de limite (Rate Limiting) em Firewall, no painel da Vercel.
11. **Domínio próprio** na Vercel (Settings → Domains) e, por fim, envie o site ao Google Search Console.

## Qualidade

- Lighthouse no celular (17/12/2026): 100 em Desempenho, Acessibilidade e Boas práticas nas páginas
  principais. Em SEO só falha "página bloqueada para indexação", de propósito no demo.
- 50 testes automáticos (formulários, SEO, horários, datas e o bloqueio de indexação).
- Funciona sem JavaScript, respeita "reduzir movimento" e pode ser usado só com o teclado.
