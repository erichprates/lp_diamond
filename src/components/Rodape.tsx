import Image from "next/image";
import { coli, empreendimento as e, marca } from "@/content";

function Marcado({ texto }: { texto: string }) {
  return texto.startsWith("[A CONFIRMAR") ? <span className="marcacao">{texto}</span> : <>{texto}</>;
}

export function Rodape() {
  const r = e.rodape;
  return (
    <footer className="bg-white pb-28 pt-16 text-grafite md:pb-14 md:pt-20">
      <div className="container-lp">
        <div className="flex flex-col gap-10 border-b border-linha pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <Image src={marca.logo} alt={e.nome} width={190} height={95} unoptimized className="h-20 w-auto" />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-grafite-suave">{e.endereco}</p>
          </div>
          <a href={coli.site} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-grafite-suave">
            Realização
            <Image src="/marca/coli.svg" alt="Coli" width={90} height={72} unoptimized className="h-16 w-auto" />
          </a>
        </div>

        <dl className="grid gap-6 border-b border-linha py-10 text-[0.9rem] sm:grid-cols-3">
          <div>
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-bronze-texto">Incorporação</dt>
            <dd className="mt-2"><Marcado texto={r.incorporacao} /></dd>
          </div>
          <div>
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-bronze-texto">Registro de incorporação</dt>
            <dd className="mt-2"><Marcado texto={r.registro} /></dd>
          </div>
          <div>
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-bronze-texto">Vendas</dt>
            <dd className="mt-2">Coli Vendas. <Marcado texto={r.creci} /></dd>
          </div>
        </dl>

        <div className="space-y-3 py-8 text-[0.8rem] leading-relaxed text-grafite-suave">
          {r.avisos.map((a) => (
            <p key={a}>{a}</p>
          ))}
        </div>

        <div className="flex flex-col gap-3 text-[0.8rem] text-grafite-suave sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Coli Empreendimentos. Todos os direitos reservados.</p>
          <ul className="flex gap-6">
            <li><a href="/privacidade" className="underline underline-offset-4 hover:text-azul">Política de Privacidade</a></li>
            <li><a href={coli.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-azul">Instagram</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
