import { useLang, type Text } from "../i18n"

const skills: { category: Text; items: (string | Text)[] }[] = [
  { category: { pt: "Linguagens", en: "Languages" }, items: ["Java", "JavaScript", "SQL"] },
  {
    category: { pt: "Automação & IA", en: "Automation & AI" },
    items: ["n8n Automation", "API Integration", { pt: "APIs de IA (LLMs)", en: "AI APIs (LLMs)" }, "Data Processing"],
  },
  { category: { pt: "Ferramentas", en: "Tools" }, items: ["Git", "GitHub", "Advanced Excel"] },
]

const experience: { role: Text; company: string; period: Text; desc: Text }[] = [
  {
    role: { pt: "Backend AI Engineering Intern", en: "Backend AI Engineering Intern" },
    company: "FlyRank AI",
    period: { pt: "Mar 2026 — Atual", en: "Mar 2026 — Present" },
    desc: {
      pt: "Programa de estágio focado em usar IA no trabalho do dia a dia com produtividade e responsabilidade. Aplico o que aprendo em tarefas reais e documento cada etapa como case study.",
      en: "An internship focused on using AI in day-to-day work, productively and responsibly. I apply what I learn to real tasks and document each step as a case study.",
    },
  },
  {
    role: { pt: "Assistente de Pesquisa", en: "Research Assistant" },
    company: "UFRGS",
    period: { pt: "Ago 2022 — Ago 2024", en: "Aug 2022 — Aug 2024" },
    desc: {
      pt: "Projeto \"New Methodology for Dibenzothiophene Synthesis via Rongalite-Promoted Radical Cyclization\". Escrita de relatórios técnicos e resumos científicos, análise de dados experimentais e apresentações em eventos acadêmicos.",
      en: "Project \"New Methodology for Dibenzothiophene Synthesis via Rongalite-Promoted Radical Cyclization\". I wrote technical reports and scientific abstracts, analyzed experimental data and presented at academic events.",
    },
  },
  {
    role: { pt: "Assistente de Pesquisa", en: "Research Assistant" },
    company: "UFRGS",
    period: { pt: "Ago 2019 — Ago 2022", en: "Aug 2019 — Aug 2022" },
    desc: {
      pt: "Projeto \"Preparation of Chitosan Composite Films Containing Gelatin- and Starch-Based Responsive Microgels\". Coleta, análise e interpretação de dados experimentais. Participação no XXXIV Simpósio de Iniciação Científica da UFRGS.",
      en: "Project \"Preparation of Chitosan Composite Films Containing Gelatin- and Starch-Based Responsive Microgels\". I collected, analyzed and interpreted experimental data, and took part in the 34th UFRGS Undergraduate Research Symposium.",
    },
  },
  {
    role: { pt: "Assistente Administrativo (Aprendiz)", en: "Administrative Assistant (Apprentice)" },
    company: "Memphis S.A. Industrial",
    period: { pt: "Jan 2015 — Fev 2016", en: "Jan 2015 — Feb 2016" },
    desc: {
      pt: "Controle de estoque, organização e arquivamento de documentos, registro de entradas e saídas de produtos e apoio a atividades administrativas e operacionais.",
      en: "Inventory control, document organization and filing, recording products coming in and going out, and support for administrative and operational tasks.",
    },
  },
]

export default function About() {
  const { t } = useLang()

  return (
    <section className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-[#2a2a2a] pb-10">
          <p className="text-[#c8ff00] text-xs font-['Inter'] font-medium tracking-[0.2em] uppercase mb-4">{t({ pt: "Quem sou", en: "Who I am" })}</p>
          <h1 className="font-['DM_Serif_Display'] text-5xl md:text-6xl text-[#f0ede6] leading-tight">
            {t({ pt: "Sobre", en: "About" })}
            <span className="italic text-[#888880]"> {t({ pt: "mim", en: "me" })}</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-[1fr_380px] gap-16">
          {/* Bio */}
          <div>
            <div className="space-y-5 mb-14">
              <p className="font-['Inter'] text-base text-[#f0ede6] leading-loose">{t({ pt: "Estudante de Ciência da Computação (UFRGS) e Análise e Desenvolvimento de Sistemas (Unisinos), migrando de uma trajetória em pesquisa científica e administração para a área de tecnologia.", en: "I study Computer Science (UFRGS) and Systems Analysis and Development (Unisinos), and I am moving into tech from a background in scientific research and administration." })}</p>
              <p className="font-['Inter'] text-base text-[#888880] leading-loose">{t({ pt: "Estou aprendendo a programar construindo projetos em Java e uso IA como ferramenta de apoio: ela acelera o trabalho, mas eu preciso entender o que o código faz. Faço estágio em Backend AI Engineering na FlyRank AI.", en: "I am learning to code by building projects in Java, and I use AI as a support tool: it speeds up the work, but I need to understand what the code does. I am a Backend AI Engineering intern at FlyRank AI." })}</p>
              <p className="font-['Inter'] text-base text-[#888880] leading-loose">{t({ pt: "Cada projeto aqui é documentado: o problema, o que fiz e o que saiu disso, deixando claro o que a IA fez e o que decidi eu.", en: "Every project here is documented: the problem, what I did and what came of it, making clear what the AI did and what I decided." })}</p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="font-['DM_Serif_Display'] text-2xl text-[#f0ede6] mb-8">{t({ pt: "Experiência", en: "Experience" })}</h2>
              <div className="space-y-0">
                {experience.map((exp, i) => (
                  <div
                    key={i}
                    className="border-t border-[#2a2a2a] py-7 grid grid-cols-[140px_1fr] gap-6"
                  >
                    <div>
                      <p className="font-['Inter'] text-xs text-[#888880] leading-relaxed">
                        {t(exp.period)}
                      </p>
                    </div>
                    <div>
                      <p className="font-['Inter'] font-medium text-[#f0ede6] text-sm mb-0.5">
                        {t(exp.role)}
                      </p>
                      <p className="font-['Inter'] text-xs text-[#c8ff00] mb-3">{exp.company}</p>
                      <p className="font-['Inter'] text-sm text-[#888880] leading-relaxed">
                        {t(exp.desc)}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="border-t border-[#2a2a2a]" />
              </div>
            </div>
          </div>

          {/* Skills sidebar */}
          <aside>
            <div className="sticky top-24 space-y-8">
              <div>
                <h2 className="font-['DM_Serif_Display'] text-2xl text-[#f0ede6] mb-6">{t({ pt: "Habilidades", en: "Skills" })}</h2>
                <div className="space-y-6">
                  {skills.map(({ category, items }) => (
                    <div key={category.pt}>
                      <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">
                        {t(category)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <span
                            key={typeof skill === "string" ? skill : skill.pt}
                            className="font-['Inter'] text-sm text-[#f0ede6] bg-[#1c1c1c] border border-[#2a2a2a] px-3 py-1.5 rounded-sm hover:border-[#c8ff00]/40 transition-colors"
                          >
                            {typeof skill === "string" ? skill : t(skill)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#2a2a2a] pt-8">
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">{t({ pt: "Formação", en: "Education" })}</p>
                <p className="font-['Inter'] font-medium text-[#f0ede6] text-sm">{t({ pt: "Bacharelado em Ciência da Computação", en: "BSc in Computer Science" })}</p>
                <p className="font-['Inter'] text-sm text-[#888880] mb-3">{t({ pt: "UFRGS · Em andamento", en: "UFRGS · In progress" })}</p>
                <p className="font-['Inter'] font-medium text-[#f0ede6] text-sm">{t({ pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" })}</p>
                <p className="font-['Inter'] text-sm text-[#888880]">{t({ pt: "Unisinos · Em andamento", en: "Unisinos · In progress" })}</p>
              </div>

              <div className="border-t border-[#2a2a2a] pt-8">
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">{t({ pt: "Idiomas", en: "Languages" })}</p>
                <p className="font-['Inter'] text-sm text-[#f0ede6]">{t({ pt: "Inglês — Avançado", en: "English — Advanced" })}</p>
                <p className="font-['Inter'] text-sm text-[#888880] mt-1">{t({ pt: "Português — Nativo", en: "Portuguese — Native" })}</p>
              </div>

              <div className="border-t border-[#2a2a2a] pt-8">
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">{t({ pt: "Localização", en: "Location" })}</p>
                <p className="font-['Inter'] text-sm text-[#f0ede6]">{t({ pt: "Porto Alegre, RS — Brasil", en: "Porto Alegre, RS — Brazil" })}</p>
                <p className="font-['Inter'] text-xs text-[#888880] mt-1">{t({ pt: "Disponível para remoto e realocação", en: "Open to remote work and relocation" })}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
