import { useState } from "react"
import Nav from "./components/Nav"
import Projects from "./components/Projects"
import About from "./components/About"
import Contact from "./components/Contact"
import { useLang } from "./i18n"

type Page = "projetos" | "sobre" | "contato"

export default function App() {
  const { t } = useLang()
  const [page, setPage] = useState<Page>("projetos")

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Nav current={page} onChange={setPage} />
      <main>
        {page === "projetos" && <Projects />}
        {page === "sobre" && <About />}
        {page === "contato" && <Contact />}
      </main>
      <footer className="border-t border-[#2a2a2a] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-['Inter'] text-xs text-[#888880]">
            © 2026 Vinicius Alves Resem da Rosa — Backend AI Engineering
          </p>
          <p className="font-['Inter'] text-xs text-[#888880]">{t({ pt: "Porto Alegre, RS — Brasil", en: "Porto Alegre, RS — Brazil" })}</p>
        </div>
      </footer>
    </div>
  )
}
