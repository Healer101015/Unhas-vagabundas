// Dados do estúdio. Preencha WHATSAPP_NUMBER (só dígitos, com 55 + DDD) para ativar o WhatsApp.
export const WHATSAPP_NUMBER = "5581998331808";
export const INSTAGRAM_HANDLE = "biafreitasnailsflow";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
export const PHONE_DISPLAY = "(81) 99833-1808";
export const PHONE_TEL = `tel:+${WHATSAPP_NUMBER}`;
export const ADDRESS = "R. Visc. de Inhaúma, 1124 - Maurício de Nassau, Caruaru - PE, 55014-410";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Beatriz Freitas Nails Flow, " + ADDRESS)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export const SERVICES = [
  { name: "Unhas em Gel", text: "Acabamento natural, brilho duradouro e resistência para o dia a dia." },
  { name: "Aplicação de Fibra de Vidro", text: "Alongamento leve e fino, com formato sob medida para suas mãos." },
  { name: "Aplicação de Tips", text: "Alongamento prático e elegante, com formatos e comprimentos variados." },
  { name: "Manutenção de Tips & Fibra", text: "Cuidado periódico para manter suas unhas sempre impecáveis." },
  { name: "Manicure", text: "Cutilagem cuidadosa e esmaltação com acabamento caprichado." },
] as const;

export type StudioHours = { day: string; hours: string | null; note?: string };

export const HOURS: StudioHours[] = [
  { day: "Segunda-feira", hours: null },
  { day: "Terça-feira", hours: "9h – 19h", note: "Pausa 12h – 13h" },
  { day: "Quarta-feira", hours: "8h – 14h" },
  { day: "Quinta-feira", hours: "8h – 14h" },
  { day: "Sexta-feira", hours: "9h – 19h", note: "Pausa 12h – 13h" },
  { day: "Sábado", hours: "8h – 14h" },
  { day: "Domingo", hours: null },
];

export const REVIEWS = [
  { name: "Eli Santos", text: "Como não falar que ela é perfeita 🤩 melhor unha de gel da cidade de Caruaru-PE, minha unha ficou super natural nunca fiz pra ficar tão linda e natural, excelente localização próximo do shopping Difusora, lugar limpo, organizado, excelente profissional me atendeu super bem, menina simpática e educada voltarei lá de certeza ganhou uma cliente obrigada por tudo querida." },
  { name: "Larissa Pimentel", text: "Estava precisando fazer minha manutenção e encontrei Beatriz. Amei o trabalho dela, super profissional. Simpática, otimo atendimento. Ainda tem massagem nas mãos e um cafezinho especial. Local aconchegante. Minha unha tá perfeita! Super indico" },
  { name: "Barbara Quetila", text: "Trabalho muito lindo , local bem aconchegante e receptivo, sem contar na simpatia das meninas. Recomendo demais viu.." },
  { name: "Beatriz Santos", text: "Ótimo atendimento e trabalho belíssimo! Além de ser super rápida" },
] as const;

/** Monta o link de contato: WhatsApp quando houver número, senão mensagem direta no Instagram. */
export function contactLink(message: string): string {
  if (WHATSAPP_NUMBER) return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  return INSTAGRAM_DM_URL;
}
export const hasWhatsApp = () => WHATSAPP_NUMBER.length > 0;
