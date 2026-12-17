/**
 * Identidade visual | Gurgel Advogados
 * Regal Blue — autoridade, confiança e segurança
 * Light Coral — humanidade, expressão e proximidade
 * Crema — clareza, equilíbrio e sofisticação
 */

export const BRAND = {
  name: "Gurgel Advogados",
  colors: {
    regalBlue: "#082E6C",
    lightCoral: "#E97377",
    crema: "#FBF7F4",
  },
  assets: {
    /** Logo oficial (wordmark + brasão). Cabeçalho, rodapé e compartilhamento. */
    logo: "/brand/logo-gurgel.png",
    /** Wordmark sem o brasão. */
    wordmark: "/brand/logotipo-gurgel.png",
    /** Símbolo e marca reduzida: login e portal. */
    symbol: "/brand/brasao.png",
    /** Marca horizontal fundo azul: menu do dashboard. */
    dashboardSidebar: "/brand/gurgeladv-bgazul-300x.png",
    /** Favicons quadrados (crema + brasão) para aba do navegador e Google. */
    favicon48: "/brand/favicon-48.png",
    favicon192: "/brand/favicon-192.png",
    favicon512: "/brand/favicon-512.png",
    /** Hero — consulta no escritório (home). */
    heroConsulta: "/images/hero-consulta-juridica.png",
    /** Grafismo oficial azul (300ppi, pasta DRIVE GURGEL ADV / GRAFISMO). */
    grafismoAzul: "/brand/gurgeladv-grafismo-azul.png",
    /** Legado — ornamental coral (substituído pelo grafismo azul no hero). */
    brasaoOrnamentalCoral: "/brand/brasao-ornamental-coral.png",
    /** Banner curvo oficial (azul + coral + brasão) — página /bio. */
    bannerCurvo: "/brand/banner-curvo-azul-brasao.png",
  },
} as const;
