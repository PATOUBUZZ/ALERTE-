/* =====================================================================
   config.js — Paramètres PUBLICS du frontend (visibles par tous, c'est normal).
   Les secrets (base Neon, clé de chiffrement, VAPID privée…) sont dans
   les variables Cloudflare et dans engine/.env, jamais ici.
   ===================================================================== */

export const CONFIG = {
  // Google Cloud Console > Identifiants > ID client OAuth (type "Application Web")
  GOOGLE_CLIENT_ID: "67641581687-sjv9h2aajhr6540rtto5m4mqq682qrec.apps.googleusercontent.com",

  // npx web-push generate-vapid-keys  →  "Public Key"
  VAPID_PUBLIC_KEY: "BN4goek4tgbKKEALVvRd5XFR1kKAi4_IHoykB9_KChaa3dm5_h-ImwWXQyej1Ui-82sO-IGgbLYTSOCS_Z-EkgwiM1yP-hIQO85dCU",

  // Nom du bot créé avec @BotFather (sans @)
  TELEGRAM_BOT_USERNAME: "NyaMarket_bot",

  APP_NAME: "Market Alerts",
};
