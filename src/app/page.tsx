import { AcoesFixas } from "@/components/AcoesFixas";
import { Cabecalho } from "@/components/Cabecalho";
import { Confianca } from "@/components/Confianca";
import { Contato } from "@/components/Contato";
import { Hero } from "@/components/Hero";
import { Lazer } from "@/components/Lazer";
import { Lugar } from "@/components/Lugar";
import { Obra } from "@/components/Obra";
import { Projeto } from "@/components/Projeto";
import { Realizacao } from "@/components/Realizacao";
import { Rodape } from "@/components/Rodape";
import { SecaoGaleria } from "@/components/SecaoGaleria";
import { SecaoPlantas } from "@/components/SecaoPlantas";
import { empreendimento as e } from "@/content";

export default function Pagina() {
  const dados = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: e.nome,
    description: e.seo.descricao,
    address: { "@type": "PostalAddress", streetAddress: "Av. Caraguatatuba, s/n, Bairro das Toninhas", addressLocality: "Ubatuba", addressRegion: "SP", addressCountry: "BR" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Confianca />
        <Lugar />
        <Projeto />
        <SecaoGaleria />
        <SecaoPlantas />
        <Lazer />
        <Obra />
        <Realizacao />
        <Contato />
      </main>
      <Rodape />
      <AcoesFixas />
    </>
  );
}
