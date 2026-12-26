import { useLang, type Lang } from "../i18n"

type Page = "projetos" | "sobre" | "contato"

interface NavProps {
  current: Page
  onChange: (page: Page) => void
}

export default function Nav({ current, onChange }: NavProps) {
  const { lang, setLang, t } = useLang()

  const links: { id: Page; label: string }[] = [
    { id: "projetos", label: t({ pt: "Projetos", en: "Projects" }) },
    { id: "sobre", label: t({ pt: "Sobre", en: "About" }) },
    { id: "contato", label: t({ pt: "Contato", en: "Contact" }) },
  ]

  const languages: { id: Lang; label: string; name: string }[] = [
    { id: "pt", label: "PT", name: "Português" },
    { id: "en", label: "EN", name: "English" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#2a2a2a] bg-[#0a0a0a]/90 backdrop-blur-sm">
      <nav className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <button
          onClick={() => onChange("projetos")}
          className="shrink-0 whitespace-nowrap font-['DM_Serif_Display'] text-sm min-[400px]:text-base sm:text-xl text-[#f0ede6] hover:text-[#c8ff00] transition-colors duration-200"
        >
          Vinicius Rosa
        </button>

        <div className="flex items-center gap-2 min-[400px]:gap-3 sm:gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onChange(link.id)}
              className={`text-xs sm:text-sm font-['Inter'] font-medium sm:tracking-wide transition-colors duration-200 relative ${
                current === link.id
                  ? "text-[#c8ff00]"
                  : "text-[#888880] hover:text-[#f0ede6]"
              }`}
            >
              {link.label}
              {current === link.id && (
                <span className="absolute -bottom-[22px] left-0 right-0 h-[2px] bg-[#c8ff00]" />
              )}
            </button>
          ))}

          <div
            role="group"
            aria-label={t({ pt: "Idioma do site", en: "Site language" })}
            className="flex items-center rounded-sm border border-[#2a2a2a]"
          >
            {languages.map((item) => (
              <button
                key={item.id}
                type="button"
                lang={item.id === "pt" ? "pt-BR" : "en"}
                aria-label={item.name}
                aria-pressed={lang === item.id}
                onClick={() => setLang(item.id)}
                className={`min-h-9 px-1.5 min-[400px]:px-2 sm:px-2.5 text-xs font-['Inter'] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8ff00] ${
                  lang === item.id
                    ? "bg-[#c8ff00] text-[#0a0a0a]"
                    : "text-[#888880] hover:text-[#f0ede6]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
