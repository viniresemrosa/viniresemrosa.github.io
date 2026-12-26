import { useState } from "react"
import { useLang, type Text } from "../i18n"

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaejdgpv"

export default function Contact() {
  const { t } = useLang()
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<Text | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (response.ok) {
        setSent(true)
      } else {
        setError({ pt: "Não foi possível enviar agora. Tente de novo ou escreva para viniresemrosa@gmail.com.", en: "The message could not be sent right now. Try again or write to viniresemrosa@gmail.com." })
      }
    } catch {
      setError({ pt: "Sem conexão com o servidor. Tente de novo ou escreva para viniresemrosa@gmail.com.", en: "No connection to the server. Try again or write to viniresemrosa@gmail.com." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-[#2a2a2a] pb-10">
          <p className="text-[#c8ff00] text-xs font-['Inter'] font-medium tracking-[0.2em] uppercase mb-4">{t({ pt: "Vamos conversar", en: "Let's talk" })}</p>
          <h1 className="font-['DM_Serif_Display'] text-5xl md:text-6xl text-[#f0ede6] leading-tight">
            {t({ pt: "Entre em", en: "Get in" })}
            <span className="italic text-[#888880]"> {t({ pt: "contato", en: "touch" })}</span>
          </h1>
        </div>

        <div className="grid md:grid-cols-[1fr_360px] gap-16">
          {/* Form */}
          <div>
            {sent ? (
              <div className="border border-[#c8ff00]/20 bg-[#c8ff00]/5 p-10 text-center">
                <p className="font-['DM_Serif_Display'] text-3xl text-[#c8ff00] mb-3">{t({ pt: "Mensagem enviada!", en: "Message sent!" })}</p>
                <p className="font-['Inter'] text-[#888880] text-sm">{t({ pt: "Obrigado pelo contato. Responderei em até 48 horas.", en: "Thanks for reaching out. I will reply within 48 hours." })}</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }) }}
                  className="mt-6 text-xs font-['Inter'] font-medium text-[#888880] hover:text-[#f0ede6] transition-colors underline underline-offset-4"
                >{t({ pt: "Enviar outra mensagem", en: "Send another message" })}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-['Inter'] text-xs text-[#888880] tracking-[0.15em] uppercase mb-2">{t({ pt: "Nome", en: "Name" })}</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t({ pt: "Seu nome completo", en: "Your full name" })}
                    className="w-full bg-[#141414] border border-[#2a2a2a] text-[#f0ede6] font-['Inter'] text-sm px-4 py-3 rounded-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[#c8ff00] transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-['Inter'] text-xs text-[#888880] tracking-[0.15em] uppercase mb-2">{t({ pt: "E-mail", en: "Email" })}</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t({ pt: "seu@email.com", en: "you@email.com" })}
                    className="w-full bg-[#141414] border border-[#2a2a2a] text-[#f0ede6] font-['Inter'] text-sm px-4 py-3 rounded-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[#c8ff00] transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-['Inter'] text-xs text-[#888880] tracking-[0.15em] uppercase mb-2">{t({ pt: "Mensagem", en: "Message" })}</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t({ pt: "Conta um pouco sobre a oportunidade ou projeto...", en: "Tell me a bit about the opportunity or project..." })}
                    rows={6}
                    className="w-full bg-[#141414] border border-[#2a2a2a] text-[#f0ede6] font-['Inter'] text-sm px-4 py-3 rounded-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[#c8ff00] transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-['Inter'] text-sm text-red-400">
                    {t(error)}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full disabled:opacity-60 disabled:cursor-not-allowed bg-[#c8ff00] text-[#0a0a0a] font-['Inter'] font-semibold text-sm py-4 rounded-sm hover:bg-[#d4ff33] transition-colors duration-200 tracking-wide"
                >
                  {submitting ? t({ pt: "Enviando...", en: "Sending..." }) : t({ pt: "Enviar mensagem", en: "Send message" })}
                </button>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <aside className="space-y-8">
            <div>
              <p className="font-['Inter'] text-sm text-[#888880] leading-relaxed">{t({ pt: "Aberto a oportunidades de estágio em backend com automação e IA — CLT, PJ ou freela. Sinta-se à vontade para entrar em contato.", en: "Open to backend internships with automation and AI — as an employee (CLT), a contractor (PJ) or a freelancer. Feel free to get in touch." })}</p>
            </div>

            <div className="space-y-5">
              <div>
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-1.5">{t({ pt: "E-mail", en: "Email" })}</p>
                <a
                  href="mailto:viniresemrosa@gmail.com"
                  className="font-['Inter'] text-sm text-[#f0ede6] hover:text-[#c8ff00] transition-colors"
                >
                  viniresemrosa@gmail.com
                </a>
              </div>

              <div>
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-1.5">
                  LinkedIn
                </p>
                <a
                  href="https://linkedin.com/in/viniresemrosa"
                  target="_blank"
                  rel="noreferrer"
                  className="font-['Inter'] text-sm text-[#f0ede6] hover:text-[#c8ff00] transition-colors"
                >
                  linkedin.com/in/viniresemrosa
                </a>
              </div>

              <div>
                <p className="font-['Inter'] text-xs text-[#c8ff00] font-medium tracking-[0.15em] uppercase mb-1.5">
                  GitHub
                </p>
                <a
                  href="https://github.com/viniresemrosa"
                  target="_blank"
                  rel="noreferrer"
                  className="font-['Inter'] text-sm text-[#f0ede6] hover:text-[#c8ff00] transition-colors"
                >
                  github.com/viniresemrosa
                </a>
              </div>
            </div>

            <div className="border-t border-[#2a2a2a] pt-6">
              <p className="font-['Inter'] text-xs text-[#888880] leading-relaxed">
                {t({ pt: "Tempo médio de resposta:", en: "Average response time:" })}{" "}
                <span className="text-[#f0ede6]">{t({ pt: "menos de 48 horas", en: "under 48 hours" })}</span>
              </p>
              <p className="font-['Inter'] text-xs text-[#888880] mt-2 leading-relaxed">
                {t({ pt: "Disponibilidade:", en: "Availability:" })}{" "}
                <span className="text-[#c8ff00]">{t({ pt: "Aberto a oportunidades", en: "Open to opportunities" })}</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
