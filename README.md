# Diamond Residencial | Landing page

**Link de teste:** (publicando)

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
