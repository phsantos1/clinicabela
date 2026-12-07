import React, { useMemo, useRef, useState, useEffect } from "react";
import { ExternalLink, Search, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useGSAP } from "@gsap/react";
import {
  ALL_TREATMENT_CATEGORIES,
  TREATMENTS,
  WAX_DEPILATION_GROUPS,
  TreatmentCategory,
  TreatmentRecord,
  formatTreatmentPrice,
} from "../content/treatments";
import { CLINIC_INFO } from "../content/clinic";
import { ensureGsapRegistered } from "../motion/gsapRegistry";
import { MagneticButton } from "./MagneticButton";

interface TreatmentExplorerProps {
  onOpenBooking: (treatmentName?: string) => void;
}

export const TreatmentExplorer: React.FC<TreatmentExplorerProps> = ({
  onOpenBooking,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const verifiedTreatments = useMemo(
    () => TREATMENTS.filter((t) => t.verified && t.approvedForPublication),
    []
  );

  const [selectedCategory, setSelectedCategory] = useState<
    "Todos" | TreatmentCategory
  >("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [stageImageView, setStageImageView] = useState<"after" | "before">("after");

  // Normalize search query (strip diacritics / accents)
  const normalizedQuery = useMemo(() => {
    return searchQuery
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }, [searchQuery]);

  const filteredTreatments = useMemo(() => {
    return verifiedTreatments.filter((t) => {
      const matchCat =
        selectedCategory === "Todos" || t.category === selectedCategory;
      if (!matchCat) return false;

      if (!normalizedQuery) return true;

      const normName = t.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const normDesc = t.description
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const normCat = t.category
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      return (
        normName.includes(normalizedQuery) ||
        normDesc.includes(normalizedQuery) ||
        normCat.includes(normalizedQuery)
      );
    });
  }, [verifiedTreatments, selectedCategory, normalizedQuery]);

  const displayedTreatments = useMemo(() => {
    return filteredTreatments.slice(0, visibleCount);
  }, [filteredTreatments, visibleCount]);

  const activeTreatment: TreatmentRecord | undefined = useMemo(() => {
    if (!activeModalId) return undefined;
    return filteredTreatments.find((t) => t.id === activeModalId);
  }, [filteredTreatments, activeModalId]);

  // Handle Escape key & focus return
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeModalId) {
        setActiveModalId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalId]);

  useEffect(() => {
    if (!activeModalId) {
      // return focus to card
      const activeCard = cardRefs.current.get(activeModalId ?? "");
      if (activeCard) activeCard.focus();
    }
  }, [activeModalId]);

  // GSAP animation for modal content switch
  useGSAP(
    () => {
      if (!activeModalId || !modalRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const { gsap } = ensureGsapRegistered();
      const content = modalRef.current.querySelector("[data-modal-content]");
      if (content) {
        gsap.fromTo(
          content,
          { opacity: 0.7, y: 6 },
          { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }
        );
      }
    },
    { dependencies: [activeModalId, activeTreatment?.id, stageImageView], scope: modalRef }
  );

  const handleSelectCategory = (cat: "Todos" | TreatmentCategory) => {
    setSelectedCategory(cat);
    setVisibleCount(6);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(6);
  };

  const openModal = (id: string) => {
    setActiveModalId(id);
    setStageImageView("after");
  };

  const closeModal = () => {
    setActiveModalId(null);
  };

  const handlePrevTreatment = () => {
    if (!activeTreatment) return;
    const idx = filteredTreatments.findIndex((t) => t.id === activeTreatment.id);
    if (idx > 0) {
      setActiveModalId(filteredTreatments[idx - 1].id);
      setStageImageView("after");
    }
  };

  const handleNextTreatment = () => {
    if (!activeTreatment) return;
    const idx = filteredTreatments.findIndex((t) => t.id === activeTreatment.id);
    if (idx >= 0 && idx < filteredTreatments.length - 1) {
      setActiveModalId(filteredTreatments[idx + 1].id);
      setStageImageView("after");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="cuidados"
      aria-labelledby="cuidados-title"
      className="relative bg-[#F3E5ED] text-[#251C23] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b bela-hairline-light">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#85526E] font-medium mb-4">
              Menu de cuidados · Catálogo oficial
            </p>
            <h2
              id="cuidados-title"
              className="font-display text-[#64133F] text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.02em] font-normal"
            >
              Procedimentos e{" "}
              <span className="bela-signature-italic text-[#9B165C]">
                protocolos
              </span>
            </h2>
            <p className="text-sm text-[#5D4352] mt-2">
              Encontre um cuidado por nome ou categoria.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={CLINIC_INFO.socials.whatsappCatalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#64133F] hover:text-[#9B165C] border-b border-[#64133F]/30 hover:border-[#9B165C] pb-1 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Catálogo no WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Search Bar & Category Filter Row */}
        <div className="py-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 border-b bela-hairline-light">
          {/* Search Input */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#85526E]">
              <Search className="w-4 h-4" aria-hidden="true" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Buscar procedimento..."
              aria-label="Buscar procedimento"
              className="w-full pl-11 pr-4 py-3 bg-[#FAF7F5] border border-[#64133F]/20 text-[#251C23] placeholder-[#5D4352]/70 text-sm focus:outline-none focus:border-[#64133F] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#5D4352] hover:text-[#64133F] cursor-pointer text-xs"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Results count indicator */}
          <div className="text-xs text-[#5D4352] tabular-nums text-right md:text-left">
            {filteredTreatments.length}{" "}
            {filteredTreatments.length === 1 ? "procedimento" : "procedimentos"}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar procedimentos por categoria"
          className="flex flex-wrap items-center gap-6 sm:gap-8 py-6 border-b bela-hairline-light overflow-x-auto"
        >
          {(["Todos", ...ALL_TREATMENT_CATEGORIES] as const).map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(cat)}
                className={`relative pb-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? "text-[#64133F] font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#219E95]"
                    : "text-[#5D4352] hover:text-[#64133F]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredTreatments.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-[#64133F] mb-2">
              Nenhum procedimento encontrado
            </p>
            <p className="text-sm text-[#5D4352] mb-6">
              Não encontramos resultados para "{searchQuery}". Tente outro termo ou limpe a busca.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Todos");
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#64133F] text-[#FAF7F5] text-xs font-medium hover:bg-[#9B165C] transition-colors cursor-pointer"
            >
              Ver todos os procedimentos
            </button>
          </div>
        )}

        {/* 3-col Desktop / 2-col Mobile Grid Showcase */}
        {filteredTreatments.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-10">
            {displayedTreatments.map((item) => {
              const hasImage = Boolean(item.imagePath);
              return (
                <button
                  key={item.id}
                  type="button"
                  ref={(el) => {
                    if (el) cardRefs.current.set(item.id, el);
                  }}
                  onClick={() => openModal(item.id)}
                  className="group text-left bg-[#FAF7F5] border border-[#64133F]/15 hover:border-[#64133F]/40 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden shadow-sm hover:shadow-md"
                >
                  <div className="w-full relative overflow-hidden aspect-[4/3] bg-[#251C23]">
                    {hasImage ? (
                      <img
                        src={item.imagePath!}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                          item.imageFit === "contain"
                            ? "object-contain p-2 bg-[#FAF7F5]"
                            : `object-cover ${item.objectPositionClass ?? "object-center"}`
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full bg-[#64133F] text-[#FAF7F5] p-6 flex flex-col justify-between">
                        <span className="text-[10px] tracking-widest uppercase opacity-80">
                          {item.category}
                        </span>
                        <p className="font-display text-lg leading-tight">
                          {item.name}
                        </p>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#64133F]/85 text-[#FAF7F5] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-4 sm:p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[10px] sm:text-xs tracking-[0.14em] uppercase text-[#85526E] font-medium block mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl text-[#251C23] group-hover:text-[#64133F] transition-colors leading-snug mb-3">
                        {item.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t bela-hairline-light mt-2">
                      <span className="font-semibold text-sm sm:text-base text-[#64133F] tabular-nums">
                        {formatTreatmentPrice(item)}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#64133F]/10 text-[#64133F] flex items-center justify-center group-hover:bg-[#64133F] group-hover:text-[#FAF7F5] transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Ver mais procedimentos button */}
        {visibleCount < filteredTreatments.length && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#FAF7F5] border border-[#64133F]/30 text-[#64133F] text-sm font-medium hover:bg-[#64133F] hover:text-[#FAF7F5] transition-all duration-200 cursor-pointer shadow-sm"
            >
              <span>Ver mais procedimentos</span>
              <span className="text-xs opacity-75 tabular-nums">
                ({filteredTreatments.length - visibleCount} restantes)
              </span>
            </button>
          </div>
        )}

        {/* Dedicated always-visible Depilação a Cera Table */}
        <div
          id="tabela-depilacao-cera"
          className="mt-20 pt-16 border-t border-[#64133F]/20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#85526E] font-medium mb-3">
              Valores e serviços · Tabela oficial
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#64133F] mb-4">
              Depilação a{" "}
              <span className="bela-signature-italic text-[#9B165C]">Cera</span>
            </h3>
            <p className="text-sm sm:text-base text-[#251C23]/80 leading-relaxed mb-6">
              Consulte todos os valores por área para atendimento feminino e
              masculino. Clique em qualquer região para preparar sua solicitação de
              avaliação.
            </p>
            <div className="bg-[#FAF7F5] p-3 border border-[#64133F]/12 max-w-xs">
              <img
                src={CLINIC_INFO.assets.waxPriceSheet}
                alt="Tabela oficial Valores e Serviços — Depilação a Cera Clínica Bela"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {WAX_DEPILATION_GROUPS.map((group) => (
              <div key={group.group}>
                <h4 className="text-xs tracking-[0.16em] uppercase text-[#64133F] font-semibold pb-3 border-b border-[#64133F]/20 mb-2">
                  {group.group}
                </h4>
                <div className="divide-y divide-[#64133F]/12">
                  {group.items.map((row) => (
                    <button
                      key={`wax-table-${group.group}-${row.area}`}
                      type="button"
                      onClick={() =>
                        onOpenBooking(
                          `Depilação a Cera (${group.group === "Masculino" ? "Masculino - " : ""}${row.area})`
                        )
                      }
                      className="w-full py-3 flex items-center justify-between gap-4 text-left text-sm hover:text-[#9B165C] transition-colors cursor-pointer"
                    >
                      <span className="font-medium text-[#251C23]">
                        {row.area}
                      </span>
                      <span className="font-semibold tabular-nums text-[#64133F]">
                        {row.priceBRL.toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal / Detailed View Overlay */}
      {activeTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-treatment-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#251C23]/70 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            data-modal-content
            className="relative w-full max-w-3xl bg-[#FAF7F5] border border-[#64133F]/20 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#64133F]/15 bg-[#F3E5ED]">
              <div className="flex items-center gap-3">
                <span className="text-xs tracking-widest uppercase text-[#85526E] font-medium">
                  {activeTreatment.category}
                </span>
                <span aria-hidden="true" className="text-[#85526E]/50">·</span>
                <span className="text-xs text-[#5D4352]">Clínica Bela</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevTreatment}
                  aria-label="Procedimento anterior"
                  className="p-1.5 text-[#64133F] hover:bg-[#FAF7F5] transition-colors cursor-pointer rounded"
                  title="Anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTreatment}
                  aria-label="Próximo procedimento"
                  className="p-1.5 text-[#64133F] hover:bg-[#FAF7F5] transition-colors cursor-pointer rounded"
                  title="Próximo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="w-px h-5 bg-[#64133F]/20 mx-1" />
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Fechar detalhes"
                  className="p-1.5 text-[#64133F] hover:bg-[#64133F] hover:text-[#FAF7F5] transition-colors cursor-pointer rounded"
                  title="Fechar (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {activeTreatment.imagePath ? (
                <div className="flex justify-center bg-[#FAF7F5] border border-[#64133F]/10 p-3">
                  <div
                    className={`relative overflow-hidden w-full ${
                      activeTreatment.frameAspectClass ?? "aspect-[4/3]"
                    } ${activeTreatment.frameMaxWidthClass ?? "max-w-[480px]"} ${
                      activeTreatment.imageFit === "contain"
                        ? "bg-[#FAF7F5]"
                        : "bg-[#251C23]"
                    }`}
                  >
                    <img
                      src={
                        stageImageView === "before" &&
                        activeTreatment.beforeImagePath
                          ? activeTreatment.beforeImagePath
                          : activeTreatment.imagePath
                      }
                      alt={`${activeTreatment.name} — Clínica Bela`}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full ${
                        activeTreatment.imageFit === "contain"
                          ? "object-contain p-2"
                          : `object-cover ${activeTreatment.objectPositionClass ?? "object-center"}`
                      }`}
                    />
                    {activeTreatment.beforeImagePath && (
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#251C23]/90 p-1 z-10">
                        <button
                          type="button"
                          onClick={() => setStageImageView("before")}
                          className={`px-3 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                            stageImageView === "before"
                              ? "bg-[#FAF7F5] text-[#251C23]"
                              : "text-[#FAF7F5]/80 hover:text-[#FAF7F5]"
                          }`}
                        >
                          Antes
                        </button>
                        <button
                          type="button"
                          onClick={() => setStageImageView("after")}
                          className={`px-3 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                            stageImageView === "after"
                              ? "bg-[#FAF7F5] text-[#251C23]"
                              : "text-[#FAF7F5]/80 hover:text-[#FAF7F5]"
                          }`}
                        >
                          Depois
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="relative overflow-hidden aspect-[16/9] bg-[#64133F] text-[#FAF7F5] p-8 flex flex-col justify-between">
                  <span className="text-xs tracking-widest uppercase opacity-80">
                    {activeTreatment.category} · Clínica Bela
                  </span>
                  <div>
                    <p className="font-display text-3xl sm:text-4xl text-[#FAF7F5]">
                      {activeTreatment.name}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                  <span className="text-xs text-[#5D4352]">
                    {activeTreatment.imageCaption}
                  </span>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    {activeTreatment.promotionalFromBRL && (
                      <span className="text-xs text-[#5D4352] line-through">
                        {activeTreatment.promotionalFromBRL.toLocaleString(
                          "pt-BR",
                          {
                            style: "currency",
                            currency: "BRL",
                          }
                        )}
                      </span>
                    )}
                    <span className="font-display text-2xl text-[#64133F]">
                      {formatTreatmentPrice(activeTreatment)}
                    </span>
                  </div>
                </div>

                <h3
                  id="modal-treatment-title"
                  className="font-display text-3xl sm:text-4xl text-[#251C23] mb-3"
                >
                  {activeTreatment.name}
                </h3>

                <p className="text-base text-[#251C23]/85 leading-relaxed mb-6">
                  {activeTreatment.description}
                </p>

                {activeTreatment.priceBreakdown && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 pt-4 border-t bela-hairline-light">
                    {activeTreatment.priceBreakdown.map((group) => (
                      <div key={group.group}>
                        <h4 className="text-xs tracking-[0.14em] uppercase text-[#64133F] font-semibold mb-3">
                          {group.group}
                        </h4>
                        <div className="divide-y divide-[#64133F]/12">
                          {group.items.map((row) => (
                            <button
                              key={`modal-wax-${group.group}-${row.area}`}
                              type="button"
                              onClick={() => {
                                closeModal();
                                onOpenBooking(
                                  `${activeTreatment.name} (${group.group === "Masculino" ? "Masculino - " : ""}${row.area})`
                                );
                              }}
                              className="w-full py-2 flex items-center justify-between gap-3 text-left text-sm hover:text-[#9B165C] transition-colors cursor-pointer"
                            >
                              <span>{row.area}</span>
                              <span className="font-medium tabular-nums text-[#64133F]">
                                {row.priceBRL.toLocaleString("pt-BR", {
                                  style: "currency",
                                  currency: "BRL",
                                })}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t bela-hairline-light">
                <MagneticButton
                  label="Solicitar avaliação"
                  variant="plum"
                  onClick={() => {
                    closeModal();
                    onOpenBooking(activeTreatment.name);
                  }}
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTreatment}
                    className="px-3 py-2 text-xs font-medium text-[#64133F] hover:bg-[#F3E5ED] transition-colors cursor-pointer border border-[#64133F]/20"
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTreatment}
                    className="px-3 py-2 text-xs font-medium text-[#64133F] hover:bg-[#F3E5ED] transition-colors cursor-pointer border border-[#64133F]/20"
                  >
                    Próximo
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-xs font-medium text-[#FAF7F5] bg-[#64133F] hover:bg-[#9B165C] transition-colors cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
