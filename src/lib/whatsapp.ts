/**
 * Monta o link oficial do WhatsApp com sufixo dinâmico da palavra-chave
 * e mantém a URL oficial de checkout do XP Player.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=xpplayer";

export function whatsappUrl(keyword: string = "XP Player"): string {
  const message = `Olá, gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
