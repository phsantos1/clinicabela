import { CLINIC_INFO } from "./clinic";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imagePath: string;
  origin: "authentic";
  originLabel: string;
  aspectClass: string;
  objectPositionClass?: string;
  spanClass: string;
  sourceUrl: string;
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-reception",
    title: "Recepção e acolhimento",
    caption: "Raquel na recepção da Clínica Bela em Formiga, Minas Gerais.",
    imagePath: CLINIC_INFO.assets.ownerPhoto,
    origin: "authentic",
    originLabel: "Fotografia real · Clínica Bela",
    aspectClass: "aspect-square",
    objectPositionClass: "object-top",
    spanClass: "md:col-span-5",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
  {
    id: "gal-peeling",
    title: "Limpeza de pele profissional",
    caption: "Protocolos com ativos de uso profissional selecionados pela clínica.",
    imagePath: CLINIC_INFO.assets.facialPeelingPhoto,
    origin: "authentic",
    originLabel: "Atendimento real · Clínica Bela",
    aspectClass: "aspect-[6/5]",
    objectPositionClass: "object-center",
    spanClass: "md:col-span-7",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
  {
    id: "gal-brows",
    title: "Harmonia no olhar",
    caption: "Design de sobrancelhas respeitando os traços naturais de cada rosto.",
    imagePath: CLINIC_INFO.assets.eyebrowPhoto,
    origin: "authentic",
    originLabel: "Atendimento real · Clínica Bela",
    aspectClass: "aspect-square",
    objectPositionClass: "object-center",
    spanClass: "md:col-span-4",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
  {
    id: "gal-brows-after",
    title: "Acabamento de sobrancelhas",
    caption: "Registro real de alinhamento e definição natural realizado na clínica.",
    imagePath: CLINIC_INFO.assets.afterEyebrow,
    origin: "authentic",
    originLabel: "Registro real · Clínica Bela",
    aspectClass: "aspect-[6/5]",
    objectPositionClass: "object-center",
    spanClass: "md:col-span-4",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
  {
    id: "gal-skin-record",
    title: "Cuidado facial em acompanhamento",
    caption: "Registro comparativo compartilhado nos materiais reais da clínica.",
    imagePath: CLINIC_INFO.assets.beforeAfterSkin1,
    origin: "authentic",
    originLabel: "Registro real · Clínica Bela",
    aspectClass: "aspect-[6/5]",
    objectPositionClass: "object-center",
    spanClass: "md:col-span-4",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
  {
    id: "gal-skin-record-2",
    title: "Tratamento e textura da pele",
    caption: "Registro real de acompanhamento facial fornecido pela Clínica Bela.",
    imagePath: CLINIC_INFO.assets.beforeAfterSkin2,
    origin: "authentic",
    originLabel: "Registro real · Clínica Bela",
    aspectClass: "aspect-[6/5]",
    objectPositionClass: "object-center",
    spanClass: "md:col-span-6",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
  {
    id: "gal-brows-prep",
    title: "Avaliação e desenho inicial",
    caption: "Estudo anatômico real antes da finalização do design de sobrancelhas.",
    imagePath: CLINIC_INFO.assets.beforeEyebrow,
    origin: "authentic",
    originLabel: "Registro real · Clínica Bela",
    aspectClass: "aspect-[6/5]",
    objectPositionClass: "object-center",
    spanClass: "md:col-span-6",
    sourceUrl: CLINIC_INFO.socials.instagramUrl,
  },
];
