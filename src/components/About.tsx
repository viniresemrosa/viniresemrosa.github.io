const skills = {
  "Linguagens": ["Java", "JavaScript", "SQL"],
  "Automação & IA": ["n8n Automation", "API Integration", "APIs de IA (LLMs)", "Data Processing"],
  "Ferramentas": ["Git", "GitHub", "Advanced Excel"],
}

const experience = [
  {
    role: "Backend AI Engineering Intern",
    company: "FlyRank AI",
    period: "Mar 2026 — Atual",
    desc: "Programa de estágio focado em usar IA no trabalho do dia a dia com produtividade e responsabilidade. Aplico o que aprendo em tarefas reais, como a triagem de vagas com IA, e documento cada etapa como case study.",
  },
  {
    role: "Assistente de Pesquisa",
    company: "UFRGS",
    period: "Ago 2022 — Ago 2024",
    desc: "Projeto \"New Methodology for Dibenzothiophene Synthesis via Rongalite-Promoted Radical Cyclization\". Escrita de relatórios técnicos e resumos científicos, análise de dados experimentais e apresentações em eventos acadêmicos.",
  },
  {
    role: "Assistente de Pesquisa",
    company: "UFRGS",
    period: "Ago 2019 — Ago 2022",
    desc: "Projeto \"Preparation of Chitosan Composite Films Containing Gelatin- and Starch-Based Responsive Microgels\". Coleta, análise e interpretação de dados experimentais. Participação no XXXIV Simpósio de Iniciação Científica da UFRGS.",
  },
  {
    role: "Assistente Administrativo (Aprendiz)",
    company: "Memphis S.A. Industrial",
    period: "Jan 2015 — Fev 2016",
    desc: "Controle de estoque, organização e arquivamento de documentos, registro de entradas e saídas de produtos e apoio a atividades administrativas e operacionais.",
  },
]

export default function About() {
  return (
    <section className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-[#2a2a2a] pb-10">
          <p className="text-[#c8ff00] text-xs font-['Inter'] font-medium tracking-[0.2em] uppercase mb-4">
            Quem sou
          </p>
          <h1 className="font-['DM_Serif_Display'] text-5xl md:text-6xl text-[#f0ede6] leading-tight">
            Sobre
            <span className="italic text-[#888880]"> mim</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-[1fr_380px] gap-16">
          {/* Bio */}
          <div>
            <div className="space-y-5 mb-14">
              <p className="font-['Inter'] text-base text-[#f0ede6] leading-loose">
                Estudante de Ciência da Computação (UFRGS) e Análise e Desenvolvimento de
                Sistemas (Unisinos), migrando de uma trajetória em pesquisa científica e
                administração para a área de tecnologia.
              </p>
              <p className="font-['Inter'] text-base text-[#888880] leading-loose">
                Estou aprendendo a programar construindo projetos em Java e uso IA como
                ferramenta de apoio: ela acelera o trabalho, mas eu preciso entender o que o
                código faz. Faço estágio em Backend AI Engineering na FlyRank AI.
              </p>
              <p className="font-['Inter'] text-base text-[#888880] leading-loose">
                Cada projeto aqui é documentado: o problema, o que fiz e o que saiu disso, deixando claro o que a IA fez e o que decidi eu.
              </p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="font-['DM_Serif_Display'] text-2xl text-[#f0ede6] mb-8">
                Experiência
              </h2>
              <div className="space-y-0">
                {experience.map((exp, i) => (
                  <div
                    key={i}
                    className="border-t border-[#2a2a2a] py-7 grid grid-cols-[140px_1fr] gap-6"
                  >
                    <div>
                      <p className="font-['Inter'] text-xs text-[#888880] leading-relaxed">
                        {exp.period}
                      </p>
                    </div>
                    <div>
                      <p className="font-['Inter'] font-medium text-[#f0ede6] text-sm mb-0.5">
                        {exp.role}
                      </p>
                      <p className="font-['Inter'] text-xs text-[#c8ff00] mb-3">{exp.company}</p>
                      <p className="font-['Inter'] text-sm text-[#888880] leading-relaxed">
                        {exp.desc}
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
                <h2 className="font-['DM_Serif_Display'] text-2xl text-[#f0ede6] mb-6">
                  Habilidades
                </h2>
                <div className="space-y-6">
                  {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                      <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">
                        {category}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <span
                            key={skill}
                            className="font-['Inter'] text-sm text-[#f0ede6] bg-[#1c1c1c] border border-[#2a2a2a] px-3 py-1.5 rounded-sm hover:border-[#c8ff00]/40 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#2a2a2a] pt-8">
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">
                  Formação
                </p>
                <p className="font-['Inter'] font-medium text-[#f0ede6] text-sm">
                  Bacharelado em Ciência da Computação
                </p>
                <p className="font-['Inter'] text-sm text-[#888880] mb-3">UFRGS · Em andamento</p>
                <p className="font-['Inter'] font-medium text-[#f0ede6] text-sm">
                  Análise e Desenvolvimento de Sistemas
                </p>
                <p className="font-['Inter'] text-sm text-[#888880]">Unisinos · Em andamento</p>
              </div>

              <div className="border-t border-[#2a2a2a] pt-8">
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">
                  Idiomas
                </p>
                <p className="font-['Inter'] text-sm text-[#f0ede6]">Inglês — Avançado</p>
                <p className="font-['Inter'] text-sm text-[#888880] mt-1">Português — Nativo</p>
              </div>

              <div className="border-t border-[#2a2a2a] pt-8">
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-3">
                  Localização
                </p>
                <p className="font-['Inter'] text-sm text-[#f0ede6]">Porto Alegre, RS — Brasil</p>
                <p className="font-['Inter'] text-xs text-[#888880] mt-1">
                  Disponível para remoto e realocação
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
