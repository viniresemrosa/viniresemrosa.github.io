const projects = [
  {
    title: "Spotify Playlist Explorer",
    description:
      "App em Java que faz login no Spotify com OAuth 2.0, lê as músicas de uma playlist e descobre o gênero de cada artista pela API oficial.",
    tags: ["Java", "API REST", "OAuth 2.0", "HttpClient", "Gson", "JSON"],
    link: "https://github.com/viniresemrosa/SpotifyGenero",
    terminal: ["Cole o link da playlist:", "Autorizado. Buscando músicas...", "Artista → gênero"],
    ai: "Sugeriu buscar o gênero de cada artista pela API do Spotify, mas a API deixou de fornecer a maioria dos gêneros. Também me ajudou a montar o servidor local que recebe o retorno do OAuth.",
    decision: "A ideia do projeto, e parar de depender do gênero do Spotify quando vi que os dados vinham vazios.",
  },
  {
    title: "Task Tracker CLI",
    description:
      "Gerenciador de tarefas de linha de comando em Java puro, com dados salvos em JSON e parser de JSON escrito à mão.",
    tags: ["Java", "CLI", "JSON", "persistência em arquivo"],
    link: "https://github.com/viniresemrosa/TaskManager",
    terminal: ['java Main add "Buy groceries"', "→ Task added successfully (ID: 1)", "java Main list done"],
    ai: "Foi um projeto de estudo guiado: a IA me explicava conceitos novos e, junto comigo, pensamos neste projeto pequeno para fixar o que eu tinha estudado.",
    decision: "Escrevi todo o código sozinho, incluindo o parser de JSON à mão.",
  },
  {
    title: "Biblioteca Musical",
    description:
      "Aplicação de console em Java para cadastrar, listar e buscar músicas, com os dados salvos em arquivo de texto.",
    tags: ["Java", "POO", "leitura e escrita de arquivos", "tratamento de exceções"],
    link: "https://github.com/viniresemrosa/Musica",
    terminal: ["Bohemian Rhapsody;Queen;A Night at the Opera;355;Rock"],
    ai: "Aprendi os conceitos junto com a IA e os apliquei neste projeto pequeno, dentro do meu roadmap de Backend AI Engineering.",
    decision: "Fixar os fundamentos de Java (POO, arquivos e exceções) antes de avançar para integrações com APIs externas.",
  },
  {
    title: "Game Score Board",
    description:
      "CLI em Java que processa partidas, calcula a média de cada jogador e monta um ranking com Streams e Collections.",
    tags: ["Java", "Collections", "Streams", "Comparator"],
    link: "https://github.com/viniresemrosa/Game-Score-Board",
    terminal: ["1º - Banana - média: 16.7", "2º - Ana - média: 15.0", "3º - Bacana - média: 13.3"],
    ai: "Aprendi junto com a IA, na Fase 1 do meu roadmap de Backend AI Engineering em Java: POO, Collections (Map, List e Set) e Streams, do zero.",
    decision: "Montei o roadmap e escolhi aplicar cada conceito novo num projeto pequeno logo depois de estudá-lo.",
  },
  {
    title: "Em construção: Triagem de vagas com IA",
    description:
      "Classificador em Java com IA (LLMs) que lê vagas do LinkedIn e compara cada uma com os meus critérios, devolvendo JSON estruturado. Publicação prevista para janeiro de 2027.",
    tags: ["Java", "IA / LLMs"],
  },
]

function Terminal({ lines }: { lines: string[] }) {
  return (
    <div className="mb-5 overflow-hidden rounded-sm border border-[#2a2a2a] bg-[#0a0a0a]">
      <div className="flex items-center gap-2 border-b border-[#2a2a2a] bg-[#1c1c1c] px-3 py-2 text-xs font-medium text-[#f0ede6]">
        <span aria-hidden="true" className="font-mono text-[#c8ff00]">&gt;_</span>
        Terminal
      </div>
      <pre className="min-h-24 whitespace-pre-wrap wrap-anywhere px-3 py-3 font-mono text-sm leading-relaxed text-[#c8ff00]">
        <code>{lines.join("\n")}</code>
      </pre>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="mb-4 font-['Inter'] text-sm text-[#888880]">
          Vinicius Rosa — estudante de Ciência da Computação que aprende a programar construindo com IA, e registra o que a IA fez e o que decidi eu.
        </p>
        {/* Header */}
        <div className="mb-16 border-b border-[#2a2a2a] pb-10">
          <p className="text-[#c8ff00] text-xs font-['Inter'] font-medium tracking-[0.2em] uppercase mb-4">
            Portfólio
          </p>
          <h1 className="font-['DM_Serif_Display'] text-5xl md:text-6xl text-[#f0ede6] leading-tight">
            Projetos
          </h1>
          <p className="mt-4 text-[#888880] font-['Inter'] text-base max-w-lg">
            Backend em Java, do console até APIs externas. Aprendo construindo: cada projeto é um case com o problema, o que eu fiz e o que saiu disso.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-px bg-[#2a2a2a]">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex min-w-0 flex-col bg-[#0a0a0a] p-6 transition-colors duration-300 hover:bg-[#141414] motion-reduce:transition-none sm:p-8"
            >
              {project.terminal && <Terminal lines={project.terminal} />}

              <h2 className="font-['DM_Serif_Display'] text-2xl text-[#f0ede6] mb-3 group-hover:text-[#c8ff00] transition-colors duration-200 motion-reduce:transition-none">
                {project.title}
              </h2>

              <p className="font-['Inter'] text-sm text-[#888880] leading-relaxed mb-6">
                {project.description}
              </p>

              {project.ai && (
                <dl className="mb-6 space-y-3 border-l border-[#c8ff00]/40 pl-4 font-['Inter'] text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-medium tracking-[0.15em] text-[#c8ff00] uppercase">Com IA</dt>
                    <dd className="text-[#888880]">{project.ai}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-[0.15em] text-[#c8ff00] uppercase">Decisão minha</dt>
                    <dd className="text-[#888880]">{project.decision}</dd>
                  </div>
                </dl>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-['Inter'] font-medium bg-[#1c1c1c] text-[#f0ede6] px-2.5 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.link && (
                <div className="mt-auto pt-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ver no GitHub: ${project.title} (abre em nova aba)`}
                    className="inline-flex min-h-11 items-center rounded-sm border border-[#c8ff00]/30 px-4 text-sm font-medium text-[#c8ff00] hover:border-[#c8ff00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ff00]"
                  >
                    Ver no GitHub
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-[#888880] text-sm font-['Inter']">
          <a
            href="https://github.com/viniresemrosa"
            target="_blank"
            rel="noreferrer"
            aria-label="Mais projetos disponíveis no GitHub (abre em nova aba)"
            className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ff00]"
          >
            <span>Mais projetos disponíveis no <span className="text-[#c8ff00]">GitHub</span></span>
          </a>
        </p>
      </div>
    </section>
  )
}
