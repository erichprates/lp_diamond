// Conteúdo do Diamond Residencial.
// Para criar a LP de outro empreendimento, duplique este arquivo, troque textos e imagens
// e aponte src/content/index.ts para o novo conteúdo.
import type { Empreendimento } from "./tipos";

import fachada from "@/assets/diamond/perspectivas/fachada.webp";
import fachadaVertical from "@/assets/diamond/perspectivas/fachada-vertical.webp";
import living from "@/assets/diamond/perspectivas/living.webp";
import varanda from "@/assets/diamond/perspectivas/varanda.webp";
import piscina from "@/assets/diamond/perspectivas/piscina.webp";
import piscinaAquecida from "@/assets/diamond/perspectivas/piscina-aquecida.webp";
import spa from "@/assets/diamond/perspectivas/spa.webp";
import gourmetTerreo from "@/assets/diamond/perspectivas/gourmet-praia.webp";
import gourmetCobertura from "@/assets/diamond/perspectivas/gourmet-cobertura.webp";
import academia from "@/assets/diamond/perspectivas/academia.webp";
import cinema from "@/assets/diamond/perspectivas/cinema.webp";
import brinquedoteca from "@/assets/diamond/perspectivas/brinquedoteca.webp";
import playground from "@/assets/diamond/perspectivas/playground.webp";
import jogos from "@/assets/diamond/perspectivas/jogos-adulto.webp";

import p7886 from "@/assets/diamond/plantas/planta-78-86.webp";
import p8045 from "@/assets/diamond/plantas/planta-80-45.webp";
import p8063 from "@/assets/diamond/plantas/planta-80-63.webp";
import p10021 from "@/assets/diamond/plantas/planta-100-21.webp";
import p11440 from "@/assets/diamond/plantas/planta-114-40.webp";
import p12068 from "@/assets/diamond/plantas/planta-120-68.webp";
import p13582 from "@/assets/diamond/plantas/planta-135-82.webp";
import p13448 from "@/assets/diamond/plantas/planta-134-48.webp";
import p14011 from "@/assets/diamond/plantas/planta-140-11.webp";
import p15823 from "@/assets/diamond/plantas/planta-158-23.webp";
import p15950 from "@/assets/diamond/plantas/planta-159-50.webp";
import p16344 from "@/assets/diamond/plantas/planta-163-44.webp";
import p19051 from "@/assets/diamond/plantas/planta-190-51.webp";

import obra1 from "@/assets/diamond/obra/obra-01.webp";
import obra2 from "@/assets/diamond/obra/obra-02.webp";
import obra3 from "@/assets/diamond/obra/obra-03.webp";

import toninhasPraia from "@/assets/diamond/lugar/toninhas-praia.webp";
import toninhasCosteira from "@/assets/diamond/lugar/toninhas-costeira.webp";

const PA = "Perspectiva artística";

export const diamond: Empreendimento = {
  slug: "diamond",
  nome: "Diamond Residencial",
  local: "Praia das Toninhas, Ubatuba",
  endereco: "Av. Caraguatatuba, s/n, Bairro das Toninhas, Ubatuba, SP",
  seo: {
    titulo: "Diamond Residencial | Praia das Toninhas, Ubatuba | Realização Coli",
    descricao:
      "Apartamentos de 2 ou 3 suítes e coberturas, de 78,86 m² a 190,51 m², a poucos passos da Praia das Toninhas, em Ubatuba. Obra retomada. Realização Coli.",
  },
  whatsapp: { mensagemPadrao: "Olá! Quero saber mais sobre o Diamond Residencial." },

  hero: {
    selo: "Obra retomada",
    frase: "Apartamentos de 2 ou 3 suítes e coberturas, a poucos passos do mar.",
    imagem: { src: fachada, alt: "Fachada do Diamond Residencial, na Praia das Toninhas", legenda: `${PA} da fachada`, foco: "30% 60%" },
    imagemVertical: fachadaVertical,
  },

  confianca: {
    titulo: "Obra retomada.",
    texto:
      "O Tribunal de Justiça de São Paulo reconheceu que o projeto do Diamond Residencial foi aprovado conforme a lei. A construção segue, com a solidez de quem entrega em Ubatuba desde 1989.",
    numeros: [
      { valor: "+40", rotulo: "anos de história" },
      { valor: "+30", rotulo: "empreendimentos entregues" },
      { valor: "+1.900", rotulo: "unidades entregues" },
    ],
  },

  lugar: {
    olho: "O lugar",
    titulo: "Toninhas. O mar faz parte do endereço.",
    paragrafos: [
      "A Praia das Toninhas é praia de família, de surf e de trilhas, com boa estrutura de quiosques. O nome vem da toninha, golfinho comum na região.",
      "O Diamond Residencial fica na Av. Caraguatatuba, a poucos passos da areia e a cerca de 20 minutos do centro de Ubatuba, com acessos pela Rodovia Rio-Santos.",
    ],
    destaques: [
      { valor: "Poucos passos", rotulo: "até a Praia das Toninhas" },
      { valor: "Cerca de 20 min", rotulo: "do centro de Ubatuba" },
      { valor: "Rio-Santos", rotulo: "acessos pela rodovia" },
    ],
    imagens: [
      { src: toninhasPraia, alt: "Vista aérea da Praia das Toninhas, em Ubatuba", legenda: "Praia das Toninhas, Ubatuba" },
      { src: toninhasCosteira, alt: "Costeira e mar de Ubatuba vistos do alto", legenda: "Litoral de Ubatuba" },
    ],
    pontos: [
      { n: 1, nome: "Praia das Toninhas", detalhe: "A poucos passos", x: 598, y: 322 },
      { n: 2, nome: "Acessos à praia", detalhe: "Pelas ruas do bairro", x: 512, y: 418 },
      { n: 3, nome: "Mirante Toninhas e Praia Grande", detalhe: "Na Rodovia Rio-Santos", x: 612, y: 150 },
      { n: 4, nome: "Rodovia Rio-Santos", detalhe: "Ligação com o centro, a cerca de 20 minutos", x: 437, y: 236 },
    ],
    cta: { rotulo: "Agendar uma visita", mensagem: "Olá! Quero agendar uma visita ao Diamond Residencial, na Praia das Toninhas." },
  },

  projeto: {
    olho: "O projeto",
    titulo: "Plantas amplas, varanda gourmet e o padrão construtivo Coli.",
    paragrafos: [
      "O Diamond Residencial reúne apartamentos de 2 ou 3 suítes e coberturas em uma única torre, com quatro pavimentos tipo e um pavimento de coberturas. São plantas de 78,86 m² a 190,51 m², com varanda gourmet e 2 ou 3 vagas de garagem.",
      "A execução segue o Padrão Coli: estrutura em concreto armado, piso em porcelanato em todos os ambientes, infraestrutura para ar-condicionado e hobby box individual. Escolhas de obra que se percebem no uso, ano após ano.",
    ],
    numeros: [
      { valor: "2 ou 3", rotulo: "suítes", icone: "casa" },
      { valor: "78,86 a 190,51 m²", rotulo: "nas metragens das plantas", icone: "trena" },
      { valor: "13", rotulo: "opções de planta, entre apartamentos e coberturas", icone: "planta" },
      { valor: "2 ou 3", rotulo: "vagas de garagem", icone: "chave" },
    ],
    diferenciais: [
      "Estrutura em concreto armado",
      "Hobby box individual",
      "Infraestrutura para ar-condicionado e varanda técnica",
      "Piso em porcelanato em todos os ambientes",
      "Bacias com sistema dual flush",
      "Tomadas USB nos apartamentos",
      "4 elevadores",
      "Portaria",
    ],
    imagem: { src: living, alt: "Living integrado à varanda gourmet", legenda: `${PA} do living` },
    cta: { rotulo: "Falar com um consultor", mensagem: "Olá! Quero conhecer o projeto do Diamond Residencial." },
  },

  galeria: {
    olho: "Galeria",
    titulo: "Um passeio pelo Diamond Residencial.",
    texto: "Fachada, apartamentos e áreas comuns. Toque em uma imagem para ampliar.",
    imagens: [
      { src: fachada, alt: "Fachada do Diamond Residencial", legenda: `${PA} da fachada` },
      { src: living, alt: "Living do apartamento", legenda: `${PA} do living` },
      { src: varanda, alt: "Varanda gourmet com vista para o mar", legenda: `${PA} da varanda gourmet` },
      { src: piscina, alt: "Piscina externa com deck", legenda: `${PA} da piscina externa` },
      { src: piscinaAquecida, alt: "Piscina coberta e aquecida", legenda: `${PA} da piscina coberta e aquecida` },
      { src: spa, alt: "Spa com ofurô", legenda: `${PA} do spa` },
      { src: gourmetCobertura, alt: "Espaço gourmet na cobertura", legenda: `${PA} do espaço gourmet na cobertura` },
      { src: gourmetTerreo, alt: "Espaço gourmet no térreo", legenda: `${PA} do espaço gourmet no térreo` },
      { src: academia, alt: "Academia", legenda: `${PA} da academia` },
      { src: cinema, alt: "Cinema", legenda: `${PA} do cinema` },
      { src: jogos, alt: "Salão de jogos adulto", legenda: `${PA} do salão de jogos adulto` },
      { src: brinquedoteca, alt: "Brinquedoteca", legenda: `${PA} da brinquedoteca` },
      { src: playground, alt: "Playground", legenda: `${PA} do playground` },
    ],
  },

  plantas: {
    olho: "Plantas",
    titulo: "Uma planta para cada jeito de viver a praia.",
    texto: "São 13 opções, de 78,86 m² a 190,51 m². Escolha uma tipologia para ver a planta e receba o material completo no seu WhatsApp.",
    aviso:
      "Perspectivas artísticas das plantas. Móveis, utensílios e equipamentos são sugestões de decoração e não fazem parte do memorial descritivo. Metragens sujeitas a alterações.",
    itens: [
      { id: "78-86", grupo: "apartamentos", area: "78,86 m²", titulo: "2 suítes", finais: "Finais 04 a 08 e 10 a 13", dormitorios: "2 suítes", vagas: "2 vagas", extras: "Varanda gourmet", imagem: p7886 },
      { id: "80-45", grupo: "apartamentos", area: "80,45 m²", titulo: "2 suítes", finais: "Finais 09 e 16", dormitorios: "2 suítes", vagas: "2 vagas", extras: "Varanda gourmet", imagem: p8045 },
      { id: "80-63", grupo: "apartamentos", area: "80,63 m²", titulo: "2 suítes", finais: "Finais 14 e 15", dormitorios: "2 suítes", vagas: "2 vagas", extras: "Varanda gourmet", imagem: p8063 },
      { id: "100-21", grupo: "apartamentos", area: "100,21 m²", titulo: "1 suíte e 2 demi-suítes", finais: "Final 02", dormitorios: "1 suíte e 2 demi-suítes", vagas: "3 vagas", extras: "Varanda gourmet", imagem: p10021 },
      { id: "114-40", grupo: "apartamentos", area: "114,40 m²", titulo: "3 suítes", finais: "Final 17", dormitorios: "3 suítes", vagas: "3 vagas", extras: "Ampla varanda gourmet", imagem: p11440 },
      { id: "120-68", grupo: "apartamentos", area: "120,68 m²", titulo: "3 suítes", finais: "Final 01", dormitorios: "3 suítes", vagas: "3 vagas", extras: "Ampla varanda gourmet", imagem: p12068 },
      { id: "135-82", grupo: "apartamentos", area: "135,82 m²", titulo: "3 suítes", finais: "Final 03", dormitorios: "3 suítes", vagas: "3 vagas", extras: "Ampla varanda gourmet", imagem: p13582 },
      { id: "134-48", grupo: "coberturas", area: "134,48 m²", titulo: "Cobertura, 3 suítes", finais: "Cobertura 517", dormitorios: "3 suítes", vagas: "3 vagas", imagem: p13448 },
      { id: "140-11", grupo: "coberturas", area: "140,11 m²", titulo: "Cobertura, 3 suítes", finais: "Cobertura 509", dormitorios: "3 suítes", vagas: "3 vagas", imagem: p14011 },
      { id: "158-23", grupo: "coberturas", area: "158,23 m²", titulo: "Cobertura, 3 suítes", finais: "Coberturas 505, 506 e 510", dormitorios: "3 suítes", vagas: "3 vagas", imagem: p15823 },
      { id: "159-50", grupo: "coberturas", area: "159,50 m²", titulo: "Cobertura, 3 suítes", finais: "Cobertura 514", dormitorios: "3 suítes", vagas: "3 vagas", imagem: p15950 },
      { id: "163-44", grupo: "coberturas", area: "163,44 m²", titulo: "Cobertura, 3 suítes", finais: "Cobertura 501", dormitorios: "3 suítes", vagas: "3 vagas", imagem: p16344 },
      { id: "190-51", grupo: "coberturas", area: "190,51 m²", titulo: "Cobertura, 3 suítes", finais: "Cobertura 503", dormitorios: "3 suítes", vagas: "3 vagas", imagem: p19051 },
    ],
  },

  lazer: {
    olho: "Lazer",
    titulo: "Lazer completo, do térreo à cobertura.",
    texto: "Espaços para o dia de sol, para a chuva de verão e para receber quem você gosta.",
    itens: [
      { nome: "Piscina externa", icone: "piscina", imagem: { src: piscina, alt: "Piscina externa", legenda: PA } },
      { nome: "Piscina coberta e aquecida", icone: "raia", imagem: { src: piscinaAquecida, alt: "Piscina coberta e aquecida", legenda: PA } },
      { nome: "Spa e ofurô", icone: "spa", imagem: { src: spa, alt: "Spa e ofurô", legenda: PA } },
      { nome: "Espaço gourmet na cobertura", icone: "gourmet", imagem: { src: gourmetCobertura, alt: "Espaço gourmet na cobertura", legenda: PA } },
      { nome: "Espaço gourmet no térreo", icone: "taca", imagem: { src: gourmetTerreo, alt: "Espaço gourmet no térreo", legenda: PA } },
      { nome: "Academia", icone: "academia", imagem: { src: academia, alt: "Academia", legenda: PA } },
      { nome: "Cinema", icone: "cinema", imagem: { src: cinema, alt: "Cinema", legenda: PA } },
      { nome: "Salão de jogos adulto", icone: "jogos", imagem: { src: jogos, alt: "Salão de jogos adulto", legenda: PA } },
      { nome: "Brinquedoteca", icone: "brinquedoteca", imagem: { src: brinquedoteca, alt: "Brinquedoteca", legenda: PA } },
      { nome: "Playground", icone: "playground", imagem: { src: playground, alt: "Playground", legenda: PA } },
      { nome: "Deck molhado", icone: "deck" },
      { nome: "Sauna", icone: "sauna" },
      { nome: "Fitness ao ar livre", icone: "arlivre" },
    ],
    cta: { rotulo: "Quero conhecer o lazer", mensagem: "Olá! Quero conhecer as áreas de lazer do Diamond Residencial." },
  },

  obra: {
    olho: "Andamento da obra",
    titulo: "Obra retomada. A construção fala por si.",
    paragrafos: [
      "A torre do Diamond Residencial está de pé, na Praia das Toninhas. Com o reconhecimento do Tribunal de Justiça de São Paulo de que o projeto foi aprovado conforme a lei, o canteiro voltou ao trabalho.",
      "Transparência em cada etapa: os registros são feitos na própria obra e o time comercial compartilha as imagens mais recentes com quem pedir.",
    ],
    fotos: [
      { src: obra1, alt: "Torre do Diamond Residencial em construção, vista da rua", legenda: "Registro da obra" },
      { src: obra2, alt: "Estrutura do Diamond Residencial com a serra ao fundo", legenda: "Registro da obra" },
      { src: obra3, alt: "Pavimentos inferiores do Diamond Residencial em obra", legenda: "Registro da obra" },
    ],
    cta: { rotulo: "Pedir fotos atuais da obra", mensagem: "Olá! Quero receber as fotos mais recentes da obra do Diamond Residencial." },
  },

  realizacao: {
    olho: "Realização Coli",
    titulo: "Quem compra Coli compra um histórico, não uma promessa.",
    paragrafos: [
      "São mais de 40 anos de construção, mais de 30 empreendimentos entregues e mais de 1.900 unidades, no Vale do Paraíba e no Litoral Norte.",
      "Em Ubatuba, a história começa em 1989 e segue por mais de 20 empreendimentos entregues. Construímos o que permanece.",
    ],
    entregues: [
      { nome: "Regina", ano: "1989" },
      { nome: "Costa Esmeralda", ano: "2007" },
      { nome: "Mata Atlântica", ano: "2008 a 2014" },
      { nome: "Jerivá e Jacarandá", ano: "2011" },
      { nome: "Safira", ano: "2017" },
      { nome: "Rubi", ano: "2018" },
      { nome: "Ágata", ano: "2021" },
    ],
    notaEntregues: "Alguns dos empreendimentos entregues pela Coli em Ubatuba.",
  },

  contato: {
    olho: "Fale com a Coli",
    titulo: "Receba a apresentação do Diamond Residencial.",
    texto: "Deixe seu contato. Um consultor da Coli Vendas envia o material e tira suas dúvidas pelo WhatsApp.",
  },

  faq: [
    {
      pergunta: "Posso financiar a compra?",
      resposta:
        "As formas de pagamento e as possibilidades de financiamento são apresentadas pelo consultor, de acordo com o seu perfil. Fale com o time comercial para receber uma orientação individual.",
    },
    {
      pergunta: "Posso visitar o Diamond Residencial?",
      resposta:
        "Sim. A visita é agendada com o consultor, que acompanha você no local e apresenta a região da Praia das Toninhas.",
    },
    {
      pergunta: "Como está a documentação do empreendimento?",
      resposta:
        "O Tribunal de Justiça de São Paulo reconheceu que o projeto foi aprovado conforme a lei. O consultor apresenta a documentação completa, incluindo o registro de incorporação e o memorial descritivo.",
    },
    {
      pergunta: "Em que momento está a obra?",
      resposta:
        "Obra retomada e em andamento. O consultor compartilha os registros mais recentes do canteiro sempre que você quiser.",
    },
  ],

  rodape: {
    creci: "[A CONFIRMAR: CRECI]",
    registro: "[A CONFIRMAR: número do registro de incorporação]",
    incorporacao: "[A CONFIRMAR: razão social da incorporadora]",
    avisos: [
      "Imagens meramente ilustrativas. Metragens e imagens sujeitas a alterações.",
      "Móveis, utensílios e equipamentos não fazem parte do memorial descritivo. O detalhamento de serviços, equipamentos e acabamentos consta no memorial descritivo.",
    ],
  },
};
