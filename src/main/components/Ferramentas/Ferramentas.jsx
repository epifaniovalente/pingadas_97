
import { Competencias } from '../competencias/Competencias';

const MinhasFerramentas = [
  'Git & GitHub',
  'Figma',
  'IA - Eng.ª de prompt'
];

const backend =[
  'Node.js',
  'Express',
  'Prisma',
  'PHP',
]

const frontend=[
  'HTML',
  'JavaScript',
  'React',
  'Tailwind CSS',
]

const database=['MySQL',]

export const Ferramentas = () => {
  // const [tools, setTools] = useState([]);
  // useEffect(() => {
  //   function getTools(data) {
  //     setTools(data);
  //   }
  //   getTools(MinhasFerramentas);
  // }, []);

  return (
    <section className="px-6 py-16 border-y-4 border-[#0D0D0D]">
      <div className="mx-auto max-w-5xl flex flex-wrap items-center gap-3">
        <Competencias/>
        <section className="w-full grid gap-4 sm:grid-cols-2">
          
          <article className="w-full flex flex-col gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] mr-2">
              Técnologias Frontend
            </span>
            {frontend.map((tool) => (
              <span
                key={tool}
                className="border-2 border-[#0D0D0D] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide "
              >
                {tool}
              </span>
            ))}
          </article>
          <article className="flex flex-col gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] mr-2">
              Técnologias Backend
            </span>
            {backend.map((tool) => (
              <span
                key={tool}
                className="border-2 border-[#0D0D0D] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide"
              >
                {tool}
              </span>
            ))}
          </article>
          <article className="flex flex-col gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] mr-2">
              Data Base
            </span>
            {database.map((tool) => (
              <span
                key={tool}
                className="border-2 border-[#0D0D0D] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide"
              >
                {tool}
              </span>
            ))}
          </article>
          <article className="flex flex-col gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3D00] mr-2">
              Ferramentas
            </span>
            {MinhasFerramentas.map((tool) => (
              <span
                key={tool}
                className="border-2 border-[#0D0D0D] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide"
              >
                {tool}
              </span>
            ))}
          </article>
        </section>
      </div>
      
    </section>
  );
};
