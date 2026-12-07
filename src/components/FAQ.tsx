import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "../content/faq";

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? "");

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-[#FAF7F5] text-[#251C23] py-20 sm:py-28"
    >
      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#85526E] font-medium mb-4">
              Dúvidas frequentes
            </p>
            <h2
              id="faq-title"
              className="font-display text-[#64133F] text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.02] tracking-[-0.02em] font-normal"
            >
              Informações{" "}
              <span className="bela-signature-italic text-[#9B165C]">
                essenciais
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#64133F]/15 border-t border-b border-[#64133F]/15">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="w-full flex items-center justify-between gap-6 text-left py-1 cursor-pointer group"
                  >
                    <span className="font-display text-xl sm:text-2xl text-[#251C23] group-hover:text-[#64133F] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full border border-[#64133F]/20 inline-flex items-center justify-center text-[#64133F] shrink-0 group-hover:border-[#64133F]"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="pt-3 pr-8 text-sm sm:text-base text-[#5D4352] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
