export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FAQItem[] = [
  {
    id: "faq-tratamentos",
    question: "Como posso conhecer os tratamentos disponíveis?",
    answer:
      "Você pode explorar os procedimentos listados nesta página, consultar o catálogo oficial da Clínica Bela no WhatsApp ou conversar diretamente com a equipe pelos canais oficiais para receber orientação sobre a melhor opção para você.",
  },
  {
    id: "faq-avaliacao",
    question: "Como posso solicitar uma avaliação?",
    answer:
      "Utilize o formulário guiado em “Agendar” para escolher o cuidado de interesse, sua preferência de data e período e gerar a mensagem pronta. Como este ambiente é uma demonstração digital, os horários devem ser confirmados diretamente com a clínica.",
  },
  {
    id: "faq-localizacao",
    question: "Onde fica a Clínica Bela?",
    answer:
      "A Clínica Bela está localizada no centro de Formiga, Minas Gerais, próximo ao Colégio Losango. Consulte os canais oficiais da clínica para confirmar o endereço completo e o ponto exato de atendimento antes da sua visita.",
  },
  {
    id: "faq-novidades",
    question: "Onde posso acompanhar as novidades e conteúdos da clínica?",
    answer:
      "As atualizações, vídeos e orientações da Clínica Bela são compartilhados no perfil oficial do Instagram (@clinicabelaesteticaoficial) e na página oficial no Facebook.",
  },
];
