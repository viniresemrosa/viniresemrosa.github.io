import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Lang = "pt" | "en"

/** Texto que existe nas duas línguas. */
export type Text = { pt: string; en: string }

const STORAGE_KEY = "portfolio-lang"

function isLang(value: string | null): value is Lang {
  return value === "pt" || value === "en"
}

/** Ordem: endereço (?lang=en), última escolha da pessoa, idioma do navegador. */
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang")
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // Navegador sem armazenamento: segue para o idioma do navegador.
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en"
}

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** t({ pt: "Projetos", en: "Projects" }) devolve o texto na língua atual. */
  t: (text: Text) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"
  }, [lang])

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sem armazenamento, a escolha vale só para esta visita.
    }
    // Mantém o endereço igual à escolha, para o link copiado abrir na mesma língua.
    const url = new URL(window.location.href)
    url.searchParams.set("lang", next)
    window.history.replaceState(null, "", url)
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t: (text) => text[lang] }}>{children}</LangContext.Provider>
  )
}

export function useLang() {
  const value = useContext(LangContext)
  if (!value) throw new Error("useLang precisa estar dentro de LangProvider")
  return value
}
