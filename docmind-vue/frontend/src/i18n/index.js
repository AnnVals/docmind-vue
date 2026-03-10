import { createI18n } from "vue-i18n"
import es from "./locales/es.js"
import en from "./locales/en.js"
import fr from "./locales/fr.js"
import de from "./locales/de.js"
import it from "./locales/it.js"
import pt from "./locales/pt.js"
import ja from "./locales/ja.js"
import zh from "./locales/zh.js"
import ca from "./locales/ca.js"
import gl from "./locales/gl.js"
import eu from "./locales/eu.js"

const SUPPORTED_LOCALES = ["es", "en", "fr", "de", "it", "pt", "ja", "zh", "ca", "gl", "eu"]

export const LOCALES = [
  { code: "es", name: "Español",    flag: "🇪🇸" },
  { code: "en", name: "English",    flag: "🇬🇧" },
  { code: "fr", name: "Français",   flag: "🇫🇷" },
  { code: "de", name: "Deutsch",    flag: "🇩🇪" },
  { code: "it", name: "Italiano",   flag: "🇮🇹" },
  { code: "pt", name: "Português",  flag: "🇵🇹" },
  { code: "ja", name: "日本語",      flag: "🇯🇵" },
  { code: "zh", name: "中文",        flag: "🇨🇳" },
  { code: "ca", name: "Català",     flag: "🏴" },
  { code: "gl", name: "Galego",     flag: "🏴" },
  { code: "eu", name: "Euskera",    flag: "🏴" },
]

function getSavedLocale()
{
  return localStorage.getItem("docmind-locale")
}

function getBrowserLocale()
{
  const LANG = navigator.language
  if (!LANG)
  {
    return "es"
  }
  return LANG.split("-")[0]
}

function isSupportedLocale(CODE)
{
  return SUPPORTED_LOCALES.includes(CODE)
}

function detectLocale()
{
  const SAVED = getSavedLocale()
  if (SAVED)
  {
    return SAVED
  }

  const BROWSER = getBrowserLocale()
  if (isSupportedLocale(BROWSER))
  {
    return BROWSER
  }

  return "es"
}

export const i18n = createI18n({
  legacy:         false,
  locale:         detectLocale(),
  fallbackLocale: "es",
  messages:       { es, en, fr, de, it, pt, ja, zh, ca, gl, eu },
})

export function setLocale(CODE)
{
  i18n.global.locale.value      = CODE
  localStorage.setItem("docmind-locale", CODE)
  document.documentElement.lang = CODE
}