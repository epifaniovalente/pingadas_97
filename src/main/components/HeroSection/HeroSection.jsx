import { FaGraduationCap, FaLaptop } from "react-icons/fa";
import { BigNumeral } from "../BigNumeral/BigNumeral";

export const HeroSection=()=>{
  return(
    <section id="home" className="relative overflow-hidden border-b-4 border-[#0D0D0D] px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <BigNumeral className="absolute -top-4 left-2 text-[7rem] sm:text-[10rem] md:-top-10 md:text-[16rem]">
            01
          </BigNumeral>
          

          <div className="relative mx-auto max-w-5xl">

            <h1 className="font-display font-black uppercase leading-[0.92] text-[15vw] sm:text-6xl md:text-7xl lg:text-8xl tracking-tight">
              Epifânio
              <br />
              <span className="text-[#FF3D00]">Fernando</span>
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
              <p className="max-w-lg text-lg text-[#0D0D0D]/70 md:text-xl">
                 Desenvolvedor Web focado na criação de websites e aplicações modernas, responsivas e funcionais.
              </p>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {["Front-end", "Back-end", "Database"].map((t) => (
                  <span
                    key={t}
                    className="bg-[#FF3D00] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <section className="mt-12 flex flex-wrap items-center gap-4">
              <article
                className="group inline-flex items-center gap-2 bg-[#0D0D0D] px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide text-white"
              >
                <FaGraduationCap/>
                Técnico Médio Informático
                
              </article>
              <article
                className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide"
              >
                <FaLaptop/>
                Desenvolvedor Web
              </article>
            </section>
          </div>
        </section>
  )
}