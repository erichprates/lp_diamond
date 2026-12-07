// Gera as imagens otimizadas do site a partir da pasta local de originais (fora do git).
// Uso: npm run imagens  (variável BRUTOS aponta para a pasta de originais; padrão: ./_brutos)
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const BRUTOS = process.env.BRUTOS || "_brutos";
const SAIDA = "src/assets/diamond";
sharp.cache(false);

const slug = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function salvar(img, destino, { largura = 2400, qualidade = 78 } = {}) {
  await mkdir(path.dirname(destino), { recursive: true });
  const info = await img
    .resize({ width: largura, withoutEnlargement: true })
    .webp({ quality: qualidade, effort: 6 })
    .toFile(destino);
  console.log(destino, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

// Perspectivas: corta a faixa superior (legenda embutida) e a inferior (texto legal embutido).
// A legenda "Perspectiva artística" e o aviso legal são reescritos em HTML na página.
const CORTE = { topo: 0.06, base: 0.075 };
for (const arq of await readdir(path.join(BRUTOS, "perspectivas"))) {
  if (!/\.tiff?$/i.test(arq)) continue;
  const origem = path.join(BRUTOS, "perspectivas", arq);
  const meta = await sharp(origem, { limitInputPixels: false }).metadata();
  const topo = Math.round(meta.height * CORTE.topo);
  const altura = Math.round(meta.height * (1 - CORTE.topo - CORTE.base));
  const img = sharp(origem, { limitInputPixels: false }).extract({ left: 0, top: topo, width: meta.width, height: altura });
  const nome = slug(path.parse(arq).name);
  await salvar(img, path.join(SAIDA, "perspectivas", `${nome}.webp`), { largura: nome === "fachada" ? 2880 : 2400 });
}

// Plantas (já limpas, só o desenho) em fundo branco.
for (const arq of await readdir(path.join(BRUTOS, "plantas-limpas"))) {
  if (!arq.endsWith(".png")) continue;
  await salvar(sharp(path.join(BRUTOS, "plantas-limpas", arq)).flatten({ background: "#fff" }), path.join(SAIDA, "plantas", arq.replace(".png", ".webp")), { largura: 1800, qualidade: 82 });
}

// Fotos reais da obra: registros pequenos.
const OBRA = {
  "WhatsApp Image 2025-10-13 at 11.01.30 (1).jpeg": "obra-01",
  "WhatsApp Image 2025-10-13 at 11.01.31 (1).jpeg": "obra-02",
  "WhatsApp Image 2025-10-13 at 11.01.31 (3).jpeg": "obra-03",
  "WhatsApp Image 2025-10-13 at 11.01.31.jpeg": "obra-04",
  "WhatsApp Image 2025-10-13 at 11.01.09.jpeg": "obra-05",
};
for (const [arq, nome] of Object.entries(OBRA)) {
  await salvar(sharp(path.join(BRUTOS, "obra", arq)).rotate(), path.join(SAIDA, "obra", `${nome}.webp`), { largura: 1280, qualidade: 76 });
}

// Fotos aéreas do lugar.
const LUGAR = { "shutterstock_1473917666.jpg": "toninhas-praia", "shutterstock_1473917684.jpg": "toninhas-costeira", "shutterstock_1473917639.jpg": "toninhas-baia" };
for (const [arq, nome] of Object.entries(LUGAR)) {
  await salvar(sharp(path.join(BRUTOS, "lugar", arq), { limitInputPixels: false }), path.join(SAIDA, "lugar", `${nome}.webp`), { largura: 2400, qualidade: 76 });
}

// Open Graph: fachada 1200x630.
{
  const origem = path.join(BRUTOS, "perspectivas", "FACHADA.tif");
  const meta = await sharp(origem).metadata();
  const topo = Math.round(meta.height * 0.1);
  await sharp(origem)
    .extract({ left: 0, top: topo, width: meta.width, height: Math.round(meta.height * 0.8) })
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile("public/og-diamond.jpg");
  console.log("public/og-diamond.jpg");
}

// Hero no celular: recorte vertical da fachada (direção de arte para telas em pé).
{
  const origem = path.join(BRUTOS, "perspectivas", "FACHADA.tif");
  const meta = await sharp(origem).metadata();
  const topo = Math.round(meta.height * CORTE.topo);
  const altura = Math.round(meta.height * (1 - CORTE.topo - CORTE.base));
  const largura = Math.round((altura * 9) / 16);
  const esquerda = Math.round(meta.width * 0.385 - largura / 2);
  await salvar(sharp(origem).extract({ left: esquerda, top: topo, width: largura, height: altura }), path.join(SAIDA, "perspectivas", "fachada-vertical.webp"), { largura: 1440 });
}
