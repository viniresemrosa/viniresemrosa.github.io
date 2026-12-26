import { useLang, type Text } from "../i18n"

type Project = {
  title: string
  description: Text
  tags: (string | Text)[]
  link?: string
  terminal?: string[]
  ai?: Text
  decision?: Text
  result?: Text
}

const projects: Project[] = [
  {
    title: "Bardfy 4 u",
    description: {
      pt: "Evolução do meu Spotify Playlist Explorer. Programa em Java com site local que lê playlists misturadas, classifica cada música por gênero e vibe com a API do Claude e cria uma playlist para cada gênero e cada vibe.",
      en: "An evolution of my Spotify Playlist Explorer. A Java program with a local website that reads mixed playlists, classifies each song by genre and vibe with the Claude API, and creates one playlist for each genre and each vibe.",
    },
    tags: ["Java", "Claude API", "Spotify API", "OAuth 2.0", "React", { pt: "cache local", en: "local cache" }, { pt: "testes offline", en: "offline tests" }],
    link: "https://github.com/viniresemrosa/SpotifyGenero",
    terminal: [
      'java -cp ".;lib/gson-2.14.0.jar" ServidorWeb',
      "Login feito.",
      "Bardfy 4 u rodando em http://127.0.0.1:8765/ (só neste computador).",
    ],
    ai: {
      pt: "Nesta evolução o Claude foi meu parceiro de código: escreveu boa parte do servidor local, da criação de playlists e da interface em React, e a meu pedido propôs o ReccoBeats como fonte de medidas de áudio para apoiar a vibe.",
      en: "In this version, Claude was my coding partner: it wrote a good part of the local server, the playlist creation and the React interface. At my request, it also suggested ReccoBeats as a source of audio measurements to support the vibe.",
    },
    decision: {
      pt: "A primeira versão (login OAuth e leitura da playlist) eu escrevi sozinho. Na evolução, defini o problema e as regras: gêneros sem lista fixa, o programa só adiciona músicas, nunca cria playlist com nome repetido e só escreve no Spotify depois que eu confirmo uma prévia. Testei cada etapa na minha conta e fui pedindo ajustes na interface.",
      en: "I wrote the first version (OAuth login and playlist reading) on my own. For this one, I defined the problem and the rules: no fixed list of genres, the program only adds songs, it never creates two playlists with the same name, and it only writes to Spotify after I confirm a preview. I tested each step on my own account and kept asking for changes to the interface.",
    },
    result: {
      pt: "Na primeira rodada classificou 328 músicas de 12 playlists, e só 15 ficaram sem gênero definido. Próximos passos: refinar o critério da vibe, que ficou concentrado em \"Animada\", e unificar gêneros parecidos como Eletrônica e EDM.",
      en: "On the first run it classified 328 songs from 12 playlists, and only 15 were left without a genre. Next steps: refine the vibe criteria, since most songs landed in \"Animada\" (upbeat), and merge similar genres such as Electronic and EDM.",
    },
  },
  {
    title: "Task Tracker CLI",
    description: {
      pt: "Gerenciador de tarefas de linha de comando em Java puro, com dados salvos em JSON e parser de JSON escrito à mão.",
      en: "A command-line task manager in plain Java. It saves data as JSON and uses a JSON parser I wrote by hand.",
    },
    tags: ["Java", "CLI", "JSON", { pt: "persistência em arquivo", en: "file storage" }],
    link: "https://github.com/viniresemrosa/TaskManager",
    terminal: ['java Main add "Buy groceries"', "→ Task added successfully (ID: 1)", "java Main list done"],
    ai: {
      pt: "Foi um projeto de estudo guiado: a IA me explicava conceitos novos e, junto comigo, pensamos neste projeto pequeno para fixar o que eu tinha estudado.",
      en: "This was a guided study project: the AI explained new concepts to me, and together we came up with this small project to practice what I had studied.",
    },
    decision: {
      pt: "Escrevi todo o código sozinho, incluindo o parser de JSON à mão.",
      en: "I wrote all the code myself, including the JSON parser.",
    },
  },
  {
    title: "Biblioteca Musical",
    description: {
      pt: "Aplicação de console em Java para cadastrar, listar e buscar músicas, com os dados salvos em arquivo de texto.",
      en: "A Java console app to add, list and search songs, with the data saved in a text file.",
    },
    tags: ["Java", { pt: "POO", en: "OOP" }, { pt: "leitura e escrita de arquivos", en: "reading and writing files" }, { pt: "tratamento de exceções", en: "exception handling" }],
    link: "https://github.com/viniresemrosa/Musica",
    terminal: ["Bohemian Rhapsody;Queen;A Night at the Opera;355;Rock"],
    ai: {
      pt: "Aprendi os conceitos junto com a IA e os apliquei neste projeto pequeno, dentro do meu roadmap de Backend AI Engineering.",
      en: "I learned the concepts with AI and applied them in this small project, as part of my Backend AI Engineering roadmap.",
    },
    decision: {
      pt: "Fixar os fundamentos de Java (POO, arquivos e exceções) antes de avançar para integrações com APIs externas.",
      en: "To get solid on the Java basics (OOP, files and exceptions) before moving on to external APIs.",
    },
  },
  {
    title: "Game Score Board",
    description: {
      pt: "CLI em Java que processa partidas, calcula a média de cada jogador e monta um ranking com Streams e Collections.",
      en: "A Java CLI that processes matches, calculates each player's average and builds a ranking with Streams and Collections.",
    },
    tags: ["Java", "Collections", "Streams", "Comparator"],
    link: "https://github.com/viniresemrosa/Game-Score-Board",
    terminal: ["1º - Banana - média: 16.7", "2º - Ana - média: 15.0", "3º - Bacana - média: 13.3"],
    ai: {
      pt: "Aprendi junto com a IA, na Fase 1 do meu roadmap de Backend AI Engineering em Java: POO, Collections (Map, List e Set) e Streams, do zero.",
      en: "I learned this with AI, in Phase 1 of my Backend AI Engineering in Java roadmap: OOP, Collections (Map, List and Set) and Streams, from scratch.",
    },
    decision: {
      pt: "Montei o roadmap e escolhi aplicar cada conceito novo num projeto pequeno logo depois de estudá-lo.",
      en: "I put the roadmap together and chose to apply each new concept in a small project right after studying it.",
    },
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
  const { t } = useLang()

  return (
    <section className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="mb-4 font-['Inter'] text-sm text-[#888880]">{t({ pt: "Vinicius Rosa, estudante de Ciência da Computação e estagiário em Backend AI Engineering na FlyRank AI.", en: "Vinicius Rosa, Computer Science student and Backend AI Engineering intern at FlyRank AI." })}</p>
        {/* Header */}
        <div className="mb-16 border-b border-[#2a2a2a] pb-10">
          <p className="text-[#c8ff00] text-xs font-['Inter'] font-medium tracking-[0.2em] uppercase mb-4">{t({ pt: "Portfólio", en: "Portfolio" })}</p>
          <h1 className="font-['DM_Serif_Display'] text-5xl md:text-6xl text-[#f0ede6] leading-tight">{t({ pt: "Meus projetos", en: "My projects" })}</h1>
          <p className="mt-4 text-[#888880] font-['Inter'] text-base max-w-lg">{t({ pt: "Faço backend em Java, desde programas de console até os que usam APIs externas. Aprendo bastante construindo, e em cada projeto conto qual era o problema, o que eu fiz e no que deu.", en: "I do backend in Java, from console programs to ones that use external APIs. I learn a lot by building, and for each project I explain the problem, what I did and how it turned out." })}</p>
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
                {t(project.description)}
              </p>

              {project.ai && project.decision && (
                <dl className="mb-6 space-y-3 border-l border-[#c8ff00]/40 pl-4 font-['Inter'] text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-medium tracking-[0.15em] text-[#c8ff00] uppercase">{t({ pt: "Com IA", en: "With AI" })}</dt>
                    <dd className="text-[#888880]">{t(project.ai)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-[0.15em] text-[#c8ff00] uppercase">{t({ pt: "Decisão minha", en: "My decision" })}</dt>
                    <dd className="text-[#888880]">{t(project.decision)}</dd>
                  </div>
                  {project.result && (
                    <div>
                      <dt className="text-xs font-medium tracking-[0.15em] text-[#c8ff00] uppercase">{t({ pt: "Resultado", en: "Result" })}</dt>
                      <dd className="text-[#888880]">{t(project.result)}</dd>
                    </div>
                  )}
                </dl>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={typeof tag === "string" ? tag : tag.pt}
                    className="text-xs font-['Inter'] font-medium bg-[#1c1c1c] text-[#f0ede6] px-2.5 py-1 rounded-sm"
                  >
                    {typeof tag === "string" ? tag : t(tag)}
                  </span>
                ))}
              </div>
              {project.link && (
                <div className="mt-auto pt-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t({
                      pt: `Ver no GitHub: ${project.title} (abre em nova aba)`,
                      en: `View on GitHub: ${project.title} (opens in a new tab)`,
                    })}
                    className="inline-flex min-h-11 items-center rounded-sm border border-[#c8ff00]/30 px-4 text-sm font-medium text-[#c8ff00] hover:border-[#c8ff00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ff00]"
                  >{t({ pt: "Ver no GitHub", en: "View on GitHub" })}</a>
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
            aria-label={t({ pt: "Mais projetos disponíveis no GitHub (abre em nova aba)", en: "More projects on GitHub (opens in a new tab)" })}
            className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8ff00]"
          >
            <span>{t({ pt: "Mais projetos disponíveis no", en: "More projects on" })}{" "}<span className="text-[#c8ff00]">GitHub</span></span>
          </a>
        </p>
      </div>
    </section>
  )
}
