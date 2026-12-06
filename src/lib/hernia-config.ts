export const HERNIA_WHATSAPP_NUMBER = "556135466409";

const MSG_AVALIACAO = "Olá! Vi a página sobre hérnia e gostaria de agendar uma avaliação com o Dr. Eron.";
const MSG_DIASTASE = "Olá! Vi a página sobre diástase e gostaria de agendar uma avaliação com o Dr. Eron.";

export const waLink = (msg: string) =>
  `https://wa.me/${HERNIA_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const WA_AVALIACAO = waLink(MSG_AVALIACAO);
export const WA_DIASTASE = waLink(MSG_DIASTASE);

export function trackWhatsApp(origem: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "whatsapp_click", origem, pagina: "hernia" });
}
