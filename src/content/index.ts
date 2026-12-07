// Ponto único de troca do empreendimento exibido pela LP.
import { diamond } from "./diamond";

export const empreendimento = diamond;

export const marca = {
  logo: "/marca/diamond.svg",
  logoBranco: "/marca/diamond-branco.svg",
  logoProporcao: 317 / 158,
};

export const coli = {
  nome: "Coli",
  site: process.env.NEXT_PUBLIC_COLI_SITE_URL || "https://www.coliimoveis.com.br",
  instagram: "https://www.instagram.com/coliempreendimentos",
};
