export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o XP Player e para que serve o código 98653?",
    a: "O XP Player é uma plataforma avançada de streaming IPTV otimizada para transmitir mais de 35.000 canais ao vivo, filmes e séries em até 4K 60fps. O código oficial 98653 identifica o servidor dedicado de alta velocidade no Brasil, garantindo carregamento instantâneo da lista e estabilidade em horários de pico.",
  },
  {
    q: "O XP Player trava durante jogos de futebol ou lançamentos?",
    a: "Não. A arquitetura do XP Player utiliza compressão H265 (HEVC) aliada a rotas CDN redundantes e protocolos HLS, MPEGTS e RTMP, evitando buffering mesmo durante finais de campeonatos ou estreias simultâneas.",
  },
  {
    q: "Em quais dispositivos e aplicativos o XP Player funciona?",
    a: "Funciona em Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire TV Stick, celulares Android e iOS, computadores Windows/Mac e receptores MAG, com suporte nativo a listas M3U e API Xtream Codes.",
  },
  {
    q: "Posso fazer um teste grátis do XP Player antes de assinar?",
    a: "Sim. Você solicita o teste grátis diretamente pelo WhatsApp (+55 62 98265-8713), recebe as credenciais vinculadas ao código 98653 em poucos minutos e valida a qualidade 4K 60fps antes de escolher seu plano.",
  },
  {
    q: "Quais são os planos e formas de pagamento disponíveis?",
    a: "São quatro planos com o mesmo catálogo completo de 35.000+ canais: Mensal (R$35), Trimestral (R$90), Semestral (R$170) e Anual (R$280). O checkout oficial aceita Pix com liberação imediata, cartão de crédito e boleto.",
  },
  {
    q: "Existe suporte técnico humano caso eu precise configurar minha TV?",
    a: "Sim. Nossa equipe atende todos os dias pelo WhatsApp para ajudar na instalação do aplicativo, inserção da lista M3U ou código 98653, ajuste de player H265 e renovações.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet é recomendada para rodar 4K 60fps no XP Player?",
    a: "Graças ao codec H265 de alta eficiência, 10 Mbps bastam para canais em HD, 15 Mbps para Full HD e a partir de 25 Mbps você já assiste transmissões 4K 60fps com total fluidez — preferencialmente via cabo Ethernet ou Wi-Fi 5 GHz.",
  },
  {
    q: "O plano inclui filmes, séries, desenhos e canais adulto (+18)?",
    a: "Sim. Todos os planos do XP Player liberam grade completa: esportes ao vivo, futebol nacional e internacional, desenhos infantis, catálogo VOD com filmes e séries dublados e legendados, além da categoria Adulto (+18) protegida por senha.",
  },
  {
    q: "Posso usar minha assinatura em mais de um aparelho?",
    a: "Você pode instalar o aplicativo em quantos aparelhos desejar (Smart TV, celular e TV Box), mantendo uma reprodução simultânea por acesso padrão. Para telas simultâneas extras, basta solicitar ponto adicional no WhatsApp.",
  },
  {
    q: "Como funciona a renovação do XP Player ao final do período?",
    a: "Não há cobrança surpresa ou fidelidade automática. Quando o ciclo estiver perto do vencimento, basta chamar no WhatsApp ou acessar o link oficial de renovação para manter sua mesma lista, favoritos e histórico.",
  },
];
