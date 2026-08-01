export const CONTACT_PHONE_DISPLAY = "+996 999 34 99 21";
export const CONTACT_PHONE_INTL = "996999349921";

export const SUPPORT_WHATSAPP_DISPLAY = "+996 225 31 65 36";
export const SUPPORT_WHATSAPP_INTL = "996225316536";

export const TELEGRAM_USERNAME = "spec_dijital";
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}`;

export const LOCATION = "Кыргызстан, г. Бишкек";
export const CONTACT_EMAIL = "akylbaisabaev@gmail.com";

export const LEADS_WHATSAPP_URL = (text: string) =>
  `https://wa.me/${CONTACT_PHONE_INTL}?text=${encodeURIComponent(text)}`;

export const SUPPORT_WHATSAPP_URL = (text: string) =>
  `https://wa.me/${SUPPORT_WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;
