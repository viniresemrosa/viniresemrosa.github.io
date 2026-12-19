type Page = "projetos" | "sobre" | "contato"

interface NavProps {
  current: Page
  onChange: (page: Page) => void
}

export default function Nav({ current, onChange }: NavProps) {
  const links: { id: Page; label: string }[] = [
    { id: "projetos", label: "Projetos" },
    { id: "sobre", label: "Sobre" },
    { id: "contato", label: "Contato" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#2a2a2a] bg-[#0a0a0a]/90 backdrop-blur-sm">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => onChange("projetos")}
          className="font-['DM_Serif_Display'] text-xl text-[#f0ede6] hover:text-[#c8ff00] transition-colors duration-200"
        >
          Vinicius Rosa
        </button>

        <div className="flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onChange(link.id)}
              className={`text-sm font-['Inter'] font-medium tracking-wide transition-colors duration-200 relative ${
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
        </div>
      </nav>
    </header>
  )
}
