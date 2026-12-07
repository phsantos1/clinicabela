import { CLINIC_INFO } from "./clinic";

export type TreatmentCategory =
  | "Facial"
  | "Laser & Luz Pulsada"
  | "Corporal & Bem-Estar"
  | "Depilação & Sobrancelhas";

export type PriceType = "fixed" | "on_consultation" | "from_table";

export interface PriceBreakdownGroup {
  group: string;
  items: readonly { area: string; priceBRL: number }[];
}

export interface TreatmentRecord {
  id: string;
  slug: string;
  category: TreatmentCategory;
  name: string;
  shortDescription: string;
  description: string;
  durationMinutes: number | null;
  priceType: PriceType;
  priceBRL: number | null;
  promotionalFromBRL?: number | null;
  priceBreakdown?: readonly PriceBreakdownGroup[];
  imagePath: string | null;
  beforeImagePath?: string;
  imageFit?: "cover" | "contain";
  frameAspectClass?: string;
  frameMaxWidthClass?: string;
  objectPositionClass?: string;
  imageType: "authentic" | "conceptual" | "typographic";
  imageCaption: string;
  sourceURL: string;
  verified: boolean;
  approvedForPublication: boolean;
}

export const ALL_TREATMENT_CATEGORIES: readonly TreatmentCategory[] = [
  "Facial",
  "Laser & Luz Pulsada",
  "Corporal & Bem-Estar",
  "Depilação & Sobrancelhas",
];

export const WAX_DEPILATION_GROUPS: readonly PriceBreakdownGroup[] = [
  {
    group: "Depilação a Cera",
    items: [
      { area: "Virilha", priceBRL: 50 },
      { area: "Axilas", priceBRL: 30 },
      { area: "Perna completa", priceBRL: 90 },
      { area: "Meia perna", priceBRL: 50 },
      { area: "Braço F.", priceBRL: 50 },
      { area: "Bumbum", priceBRL: 50 },
      { area: "Rosto", priceBRL: 45 },
    ],
  },
  {
    group: "Masculino",
    items: [
      { area: "Perna completa", priceBRL: 90 },
      { area: "Meia perna", priceBRL: 50 },
      { area: "Costas", priceBRL: 50 },
      { area: "Peito", priceBRL: 50 },
      { area: "Peito + Abdômen", priceBRL: 100 },
      { area: "Braço", priceBRL: 65 },
    ],
  },
];

// Each procedure uses strictly its exact named real photo from Clínica Bela.
// Procedures without a dedicated uploaded photo use an honest editorial typographic stage (imagePath: null).
export const TREATMENTS: readonly TreatmentRecord[] = [
  {
    id: "limpeza-de-pele",
    slug: "limpeza-de-pele",
    category: "Facial",
    name: "Limpeza de Pele",
    shortDescription:
      "Limpeza de pele Premium: extração de cravos e espinhas com ativos profissionais.",
    description:
      "Procedimento listado no catálogo oficial da Clínica Bela como Limpeza de pele Premium, com etapas dedicadas à higienização profunda e extração cuidadosa, utilizando cosméticos profissionais.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 150,
    imagePath: CLINIC_INFO.assets.limpezaDePele,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Limpeza de pele com alta frequência na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "peeling-facial",
    slug: "peeling-quimico-porcelana-ou-diamante",
    category: "Facial",
    name: "Peeling químico, porcelana ou diamante",
    shortDescription:
      "Renovação facial com indicação personalizada entre diferentes protocolos de peeling.",
    description:
      "Opção presente no catálogo oficial da Clínica Bela contemplando modalidades química, porcelana ou diamante. A indicação ideal é alinhada em avaliação presencial.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 150,
    imagePath: CLINIC_INFO.assets.facialPeelingPhoto,
    imageFit: "cover",
    frameAspectClass: "aspect-[6/5]",
    frameMaxWidthClass: "max-w-[520px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Peeling de Hortelã Iluminador Adcos Profissional em atendimento.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "laser-lavieen",
    slug: "laser-lavieen",
    category: "Laser & Luz Pulsada",
    name: "Laser Lavieen",
    shortDescription:
      "Tecnologia a laser presente no catálogo oficial de estética avançada da clínica.",
    description:
      "Tratamento com tecnologia Laser Lavieen disponível no catálogo oficial da Clínica Bela, com avaliação prévia para alinhamento dos cuidados e recomendações individuais.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 600,
    promotionalFromBRL: 700,
    imagePath: CLINIC_INFO.assets.laserLavieen,
    imageFit: "cover",
    frameAspectClass: "aspect-[4/5]",
    frameMaxWidthClass: "max-w-[400px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: aplicação de Laser Lavieen na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "luz-pulsada-facial",
    slug: "laser-luz-pulsada-facial",
    category: "Laser & Luz Pulsada",
    name: "Laser Luz Pulsada Facial",
    shortDescription:
      "Aplicação facial com luz pulsada listada no catálogo oficial da clínica.",
    description:
      "Procedimento facial realizado mediante avaliação prévia para adequação ao perfil de pele e definição do plano de sessões junto à equipe da Clínica Bela.",
    durationMinutes: null,
    priceType: "on_consultation",
    priceBRL: null,
    imagePath: CLINIC_INFO.assets.laserLuzPulsadaFacial,
    imageFit: "cover",
    frameAspectClass: "aspect-[6/5]",
    frameMaxWidthClass: "max-w-[540px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real (antes e depois): Laser Luz Pulsada Facial na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "luz-pulsada-maos",
    slug: "laser-luz-pulsada-maos",
    category: "Laser & Luz Pulsada",
    name: "Laser Luz Pulsada Mãos",
    shortDescription:
      "Cuidado específico para a região das mãos disponível sob consulta.",
    description:
      "Aplicação de luz pulsada direcionada às mãos, conforme catálogo oficial da Clínica Bela. Os detalhes de protocolo e valores são informados após consulta com a equipe.",
    durationMinutes: null,
    priceType: "on_consultation",
    priceBRL: null,
    imagePath: CLINIC_INFO.assets.laserLuzPulsadaMaos,
    imageFit: "cover",
    frameAspectClass: "aspect-[4/3]",
    frameMaxWidthClass: "max-w-[560px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real (antes e depois): Laser Luz Pulsada Mãos na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "design-sobrancelhas",
    slug: "design-de-sobrancelhas",
    category: "Depilação & Sobrancelhas",
    name: "Design de sobrancelhas",
    shortDescription:
      "Desenho personalizado que valoriza a expressão e a naturalidade do olhar.",
    description:
      "Serviço listado no catálogo oficial da Clínica Bela focado na harmonia do olhar com acabamento natural.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 45,
    imagePath: CLINIC_INFO.assets.designSobrancelhasNew,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Design de sobrancelhas realizado na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "design-com-tintura",
    slug: "design-com-tintura-tinta-ou-henna",
    category: "Depilação & Sobrancelhas",
    name: "Design com tintura (Tinta ou Henna)",
    shortDescription:
      "Design de sobrancelhas combinado à finalização com tinta ou henna.",
    description:
      "Procedimento listado no catálogo oficial da Clínica Bela permitindo escolha entre tinta ou henna conforme a preferência de cada cliente.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 55,
    imagePath: CLINIC_INFO.assets.designComTintura,
    imageFit: "cover",
    frameAspectClass: "aspect-[3/4]",
    frameMaxWidthClass: "max-w-[390px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Antes e Depois de design com tintura na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "depilacao-a-cera",
    slug: "tabela-de-depilacao-a-cera",
    category: "Depilação & Sobrancelhas",
    name: "Depilação a Cera",
    shortDescription:
      "Tabela completa de valores para áreas femininas e masculinas.",
    description:
      "Valores oficiais por região para depilação a cera na Clínica Bela, contemplando atendimento feminino e masculino.",
    durationMinutes: null,
    priceType: "from_table",
    priceBRL: 30,
    priceBreakdown: WAX_DEPILATION_GROUPS,
    imagePath: CLINIC_INFO.assets.waxPriceSheet,
    imageFit: "contain",
    frameAspectClass: "aspect-[7/10]",
    frameMaxWidthClass: "max-w-[340px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Tabela oficial de valores e serviços de Depilação a Cera da Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "depilacao-buco",
    slug: "depilacao-buco",
    category: "Depilação & Sobrancelhas",
    name: "Depilação Buço",
    shortDescription:
      "Atendimento pontual listado no catálogo oficial da Clínica Bela.",
    description:
      "Procedimento de cuidado facial listado no catálogo oficial da clínica.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 25,
    imagePath: CLINIC_INFO.assets.depilacaoBuco,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-top",
    imageType: "authentic",
    imageCaption: "Foto real: Depilação Buço / Egípcia realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "depilacao-egipcia-rosto",
    slug: "depilacao-egipcia-rosto",
    category: "Depilação & Sobrancelhas",
    name: "Depilação Egípcia Rosto",
    shortDescription:
      "Técnica facial delicada com linha listada no catálogo oficial da clínica.",
    description:
      "Procedimento facial tradicional com linha, integrante do catálogo oficial da Clínica Bela.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 45,
    imagePath: CLINIC_INFO.assets.depilacaoEgipciaRosto,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Depilação Egípcia Rosto realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "depilacao-laser-feminina",
    slug: "depilacao-a-laser-feminina",
    category: "Depilação & Sobrancelhas",
    name: "Depilação a Laser Feminina",
    shortDescription:
      "Atendimento a laser para público feminino com áreas consultadas na tabela oficial.",
    description:
      "Serviço presente no catálogo oficial e nos vídeos institucionais da Clínica Bela. Os valores variam conforme a área selecionada.",
    durationMinutes: null,
    priceType: "on_consultation",
    priceBRL: null,
    imagePath: CLINIC_INFO.assets.depilacaoLaserFeminina,
    imageFit: "cover",
    frameAspectClass: "aspect-[3/4]",
    frameMaxWidthClass: "max-w-[380px]",
    objectPositionClass: "object-[center_60%]",
    imageType: "authentic",
    imageCaption: "Foto real: Depilação a Laser Feminina realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "depilacao-laser-masculina",
    slug: "depilacao-a-laser-masculina",
    category: "Depilação & Sobrancelhas",
    name: "Depilação a Laser Masculina",
    shortDescription:
      "Valores e áreas disponíveis mediante consulta ao catálogo oficial da clínica.",
    description:
      "Serviço listado no catálogo oficial da Clínica Bela para o público masculino, com áreas específicas consultadas diretamente com a equipe.",
    durationMinutes: null,
    priceType: "on_consultation",
    priceBRL: null,
    imagePath: CLINIC_INFO.assets.depilacaoLaserMasculina,
    imageFit: "cover",
    frameAspectClass: "aspect-[11/12]",
    frameMaxWidthClass: "max-w-[440px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Depilação a Laser Masculina realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "massagem-relaxante",
    slug: "massagem-relaxante",
    category: "Corporal & Bem-Estar",
    name: "Massagem relaxante",
    shortDescription:
      "Experiência de pausa, relaxamento corporal e bem-estar na Clínica Bela.",
    description:
      "Sessão voltada ao relaxamento físico e ao acolhimento sensorial, destacada tanto no catálogo oficial quanto nos vídeos institucionais da Clínica Bela.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 95,
    imagePath: CLINIC_INFO.assets.massagemRelaxante,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Massagem relaxante realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "drenagem-linfatica",
    slug: "drenagem-linfatica",
    category: "Corporal & Bem-Estar",
    name: "Drenagem Linfática",
    shortDescription:
      "Técnica corporal manual integrante dos cuidados de bem-estar da clínica.",
    description:
      "Procedimento corporal listado no catálogo oficial da Clínica Bela para cuidado contínuo e conforto corporal.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 95,
    imagePath: CLINIC_INFO.assets.drenagemLinfatica,
    imageFit: "cover",
    frameAspectClass: "aspect-[2/3]",
    frameMaxWidthClass: "max-w-[350px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Drenagem Linfática realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "massagem-modeladora",
    slug: "massagem-modeladora",
    category: "Corporal & Bem-Estar",
    name: "Massagem modeladora",
    shortDescription:
      "Protocolo corporal manual integrante da linha de tratamentos da clínica.",
    description:
      "Atendimento corporal listado no catálogo oficial da Clínica Bela, podendo ser alinhado em avaliação conforme os objetivos de cada pessoa.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 95,
    promotionalFromBRL: 100,
    imagePath: CLINIC_INFO.assets.massagemModeladora,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-top",
    imageType: "authentic",
    imageCaption: "Foto real: Massagem modeladora realizada na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "criolipolise-de-placas",
    slug: "criolipolise-de-placas",
    category: "Corporal & Bem-Estar",
    name: "Criolipólise de placas",
    shortDescription:
      "Tecnologia corporal com aplicação por placas listada no catálogo oficial.",
    description:
      "Procedimento corporal com equipamento de placas presente no catálogo oficial da Clínica Bela, realizado mediante avaliação prévia.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 600,
    imagePath: CLINIC_INFO.assets.criolipolisePlacas,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: Criolipólise de placas na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "corrente-aussie",
    slug: "corrente-aussie",
    category: "Corporal & Bem-Estar",
    name: "Corrente Aussie",
    shortDescription:
      "Eletroestimulação corporal presente no catálogo oficial de tratamentos.",
    description:
      "Tecnologia corporal listada no catálogo oficial da Clínica Bela. Informações detalhadas sobre o protocolo são orientadas na avaliação.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 100,
    imagePath: null,
    imageType: "typographic",
    imageCaption: "Procedimento disponível no catálogo oficial da Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "eccus-turbo",
    slug: "eccus-turbo",
    category: "Corporal & Bem-Estar",
    name: "Eccus turbo",
    shortDescription:
      "Tratamento corporal com equipamento específico listado no catálogo oficial.",
    description:
      "Procedimento corporal disponível no catálogo oficial da Clínica Bela, conduzido pela equipe conforme orientação personalizada.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 100,
    imagePath: CLINIC_INFO.assets.eccusTurbo,
    imageFit: "cover",
    frameAspectClass: "aspect-[11/10]",
    frameMaxWidthClass: "max-w-[490px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: aplicação de Eccus turbo na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "vibrocel",
    slug: "vibrocel",
    category: "Corporal & Bem-Estar",
    name: "Vibrocel",
    shortDescription:
      "Usado para tratar celulite e gordura localizada, conforme catálogo oficial.",
    description:
      "Procedimento corporal descrito no catálogo da Clínica Bela como recurso auxiliar no cuidado de celulite e gordura localizada.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 95,
    imagePath: CLINIC_INFO.assets.vibrocel,
    imageFit: "cover",
    frameAspectClass: "aspect-[2/3]",
    frameMaxWidthClass: "max-w-[350px]",
    objectPositionClass: "object-center",
    imageType: "authentic",
    imageCaption: "Foto real: aplicação de Vibrocel na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
  {
    id: "pump-up",
    slug: "pump-up",
    category: "Corporal & Bem-Estar",
    name: "Pump up",
    shortDescription:
      "Procedimento corporal listado no catálogo oficial da Clínica Bela.",
    description:
      "Atendimento corporal disponibilizado no catálogo oficial da Clínica Bela com valor individual por sessão conforme tabela vigente.",
    durationMinutes: null,
    priceType: "fixed",
    priceBRL: 85,
    imagePath: CLINIC_INFO.assets.pumpUp,
    imageFit: "cover",
    frameAspectClass: "aspect-square",
    frameMaxWidthClass: "max-w-[460px]",
    objectPositionClass: "object-top",
    imageType: "authentic",
    imageCaption: "Foto real: procedimento Pump up na Clínica Bela.",
    sourceURL: CLINIC_INFO.socials.whatsappCatalogueUrl,
    verified: true,
    approvedForPublication: true,
  },
];

export function formatTreatmentPrice(t: TreatmentRecord): string {
  if (t.priceType === "fixed" && typeof t.priceBRL === "number") {
    return t.priceBRL.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }
  if (t.priceType === "from_table" && typeof t.priceBRL === "number") {
    return `A partir de ${t.priceBRL.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    })}`;
  }
  return "Sob consulta";
}
