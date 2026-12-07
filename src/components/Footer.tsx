import React from "react";
import { CLINIC_INFO } from "../content/clinic";
import { BelaBrandMark } from "./BelaBrandMark";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#251C23] text-[#FAF7F5] border-t bela-hairline-dark">
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b bela-hairline-dark">
          <div>
            <BelaBrandMark tone="light" />
            <p className="text-xs text-[#FAF7F5]/70 mt-3">
              {CLINIC_INFO.subtitle} · {CLINIC_INFO.locationDisplay}
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-sm text-[#FAF7F5]/80"
          >
            <a href="#clinica" className="hover:text-[#E9D0DF] transition-colors">
              A clínica
            </a>
            <a href="#cuidados" className="hover:text-[#E9D0DF] transition-colors">
              Cuidados
            </a>
            <a href="#bem-estar" className="hover:text-[#E9D0DF] transition-colors">
              Bem-estar
            </a>
            <a href="#galeria" className="hover:text-[#E9D0DF] transition-colors">
              Galeria
            </a>
            <a href="#contato" className="hover:text-[#E9D0DF] transition-colors">
              Contato
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF7F5]/60">
          <p>
            Demonstração de proposta digital · Conteúdo visual conceitual e registros
            fornecidos sujeitos à confirmação para publicação oficial.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {CLINIC_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
};
