# Diamond Residencial | Landing page

**Link de teste:** https://lp-diamond.vercel.app (atualizado em 07/12/2026 às 15:55)

Cada push na branch `main` publica de novo neste endereço.

Landing page do Diamond Residencial, na Praia das Toninhas, em Ubatuba. Realização Coli.

## Rodar

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
```

## Estrutura

- `src/content/diamond.ts`: todo o conteúdo da página (textos, números, imagens, plantas, FAQ).
- `src/content/index.ts`: escolhe qual empreendimento a LP exibe.
- `src/components/`: seções e componentes.
- `src/app/api/lead/route.ts`: recebe, valida e registra os cadastros.
- `scripts/otimizar-imagens.mjs`: gera as imagens otimizadas a partir dos originais (que ficam fora do repositório).

## Variáveis de ambiente

Veja `.env.example`: WhatsApp do comercial, IDs de Google Tag Manager e Meta Pixel, link do material completo e destino dos leads.

## Revisão

```bash
npm run build && npx next start -p 3111
node scripts/screenshots.mjs     # capturas de cada seção em 390 e 1440 (pasta screenshots/, fora do git)
node scripts/teste-fluxos.mjs    # formulário, modal das plantas, lightbox e API de leads
```

## Nova LP a partir desta

1. Duplique `src/content/diamond.ts` com o nome do novo empreendimento e troque textos, números e imagens.
2. Coloque as imagens otimizadas em `src/assets/<empreendimento>/` (ajuste `scripts/otimizar-imagens.mjs`).
3. Aponte `src/content/index.ts` para o novo conteúdo e troque os logos em `public/marca/`.
