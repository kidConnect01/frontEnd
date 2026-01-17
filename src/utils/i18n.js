import en from "../translations/en.json";
import fr from "../translations/fr.json";

const translations = {
  en,
  fr,
};

export const t = (key, lang = "en") => {
  const keys = key.split(".");
  let value = translations[lang];

  for (const k of keys) {
    if (value && value[k] !== undefined) {
      value = value[k];
    } else {
      console.warn(`Translation key "${key}" not found for language "${lang}"`);
      return key;
    }
  }

  return value;
};

export const getCurrentLanguage = () => {
  return localStorage.getItem("kidconnect_language") || "en";
};
