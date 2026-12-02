import { createPortal } from 'react-dom';
import { Tag } from '../tag/tag';
import { useState } from 'react';

function InfoModal({
  problema,
  solucao,
  tecnologias,
  funcionalidades,
  meuPapel,
  onClose,
}) {
  return createPortal(
    <div className="w-full overflow-hidden backdrop-blur-[2px] fixed z-50 inset-0 flex items-center justify-center">
      <section className="max-w-md  top-1/5 mx-auto bg-white px-3 py-2 shadow-sm flex flex-col gap-2 border-2 border-[#FF3D00]">
        <article>
          <Tag text="Problema" />
          <p className="text-current/70 text-sm">{problema}</p>
        </article>
        <article>
          <Tag text="Solucao" />
          <p className="text-current/70 text-sm">{solucao}</p>
        </article>
        <article>
          <Tag text="Tecnologias" />
          <p className="text-current/70 text-sm">{tecnologias}</p>
        </article>
        <article>
          <Tag text="Funcionalidade" />
          <p className="text-current/70 text-sm">{funcionalidades}</p>
        </article>
        <article>
          <Tag text="Meu Papel como dev" />
          <p className="text-current/70 text-sm">{meuPapel}</p>
        </article>
        <button
          type="button"
          onClick={onClose}
          className="w-full cursor-pointer bg-black text-sm text-white text-center px-3 py-1.5 mt-4"
        >
          Fechar
        </button>
      </section>
    </div>,
    document.body
  );
}

export const Modal = ({ p, s, t, f, mp }) => {
  const [verModal, setVerModal] = useState(false);
  return (
    <div>
      {verModal && (
        <InfoModal
          key={p}
          problema={p}
          solucao={s}
          tecnologias={t}
          funcionalidades={f}
          meuPapel={mp}
          onClose={() => setVerModal(false)}
        />
      )}
      <button
        type="button"
        onClick={() => setVerModal(true)}
        className="outline-none px-2 p-1 bg-black text-white text-sm cursor-pointer border border-[#FF3D00]"
      >
        Ler sobre...
      </button>
    </div>
  );
};
