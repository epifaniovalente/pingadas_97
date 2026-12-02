import { SectionHead } from "../SectionHead/SectionHead";

export const Competencias=()=>{
  return(
    <section>
      <div className="mx-auto max-w-5xl">
        <SectionHead n="04.1" label="Competencias" />

      <article className="mx-auto max-w-5xl flex flex-col items-start gap-3 mb-1">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] ml-2">
          Suporte Tecnico
        </span>
        <p className="text-current/70">Instalação e configuração de sistemas, aplicações e perifericos.</p>
      </article>
      <article className="mx-auto max-w-5xl flex flex-col items-start gap-3 mb-1">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] ml-2">
          Redes
        </span>
        <p className="text-current/70">Configuração e manutenção de redes locais, endereçamento IP, conectividade, partilha de recursos e fundamentos de equipamentos de rede.</p>
      </article>
      <article className="mx-auto max-w-5xl flex flex-col items-start gap-3 mb-1">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] ml-2">
          Segurança e Dados
        </span>
        <p className="text-current/70">Boas praticas de seguraça, gestão de dados e procedimentos de backup.</p>
      </article>
      <article className="mx-auto max-w-5xl flex flex-col items-start gap-3 mb-1">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] ml-1">
          Desenvolvimento Web
        </span>
        <p className="text-current/70">Desenvolvimento de interfaces e aplicações web modernas utilizando tecnologias como HTML, CSS, JavaScript e React.</p>
      </article>
      <article className="mx-auto max-w-5xl flex flex-col items-start gap-3 mb-1">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] ml-1">
          Base de Dados
        </span>
        <p className="text-current/70">Modelação e manipulação de dados utilizando MySQL e ferramentas relacionadas.</p>
      </article>
      </div>
    </section>
  )
}