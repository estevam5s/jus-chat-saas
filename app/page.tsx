import Link from "next/link"
import { Scale, MessageSquare, FileText, Search, ShieldCheck, Sparkles, ArrowRight, Check } from "lucide-react"
import { HomePricing } from "@/components/home-pricing"
import { NavAuth } from "@/components/nav-auth"
import { MobileMenu } from "@/components/mobile-menu"
import { SiteFooter } from "@/components/site-footer"
import { GradientBars } from "@/components/gradient-bars"
import { FeedbackWidget } from "@/components/feedback-widget"

const FEATURES = [
  { icon: MessageSquare, title: "Chat jurídico", desc: "Tire dúvidas em linguagem natural e receba respostas fundamentadas no direito brasileiro." },
  { icon: FileText, title: "Análise de documentos", desc: "Envie petições, contratos e decisões e obtenha resumos e pontos de atenção." },
  { icon: Search, title: "Pesquisa semântica", desc: "Encontre conceitos e relações por significado, não só por palavras-chave (GraphRAG)." },
  { icon: Sparkles, title: "Respostas com citações", desc: "Nos planos pagos, respostas com referências a dispositivos legais (CF, códigos e leis)." },
  { icon: ShieldCheck, title: "Privado e seguro", desc: "Suas conversas ficam isoladas por conta (RLS), em conformidade com a LGPD." },
  { icon: Scale, title: "Foco no Brasil", desc: "Especializado no contexto jurídico brasileiro — do consumidor ao processo civil." },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a12] text-slate-200">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a12]/85 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold">
            <img src="/brand-logo.png" alt="JusChat" className="size-8 rounded-lg object-contain" />
            JusChat
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-400">
            <a href="#recursos" className="hover:text-white transition">Recursos</a>
            <a href="#planos" className="hover:text-white transition">Planos</a>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex md:items-center md:gap-3">
              <NavAuth />
            </div>
            <MobileMenu />
          </div>
        </div>
      </header>

      <section className="relative flex flex-col items-center overflow-hidden px-6 pt-24 pb-28">
        <GradientBars />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0a14]/40 via-[#0a0a14]/70 to-[#0a0a14]" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-brand-light backdrop-blur-sm">
            <Scale className="size-3.5" /> Assistente jurídico com inteligência artificial
          </span>
          <h1 className="mt-8 leading-tight tracking-tight text-white">
            <span className="block text-[clamp(1.75rem,6vw,3.75rem)] font-semibold">Tire dúvidas jurídicas</span>
            <span className="block font-serif text-[clamp(1.75rem,6vw,3.75rem)] italic text-brand-light">com IA, em segundos.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            O JusChat ajuda você a pesquisar, entender e analisar questões do direito brasileiro com respostas fundamentadas — e seu histórico sempre à mão.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/login?mode=signup" className="flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand-dark">Começar grátis <ArrowRight className="size-4" /></Link>
            <a href="#planos" className="rounded-lg border border-white/15 px-6 py-3 font-medium text-white transition hover:bg-white/5">Ver planos</a>
          </div>
          <p className="mt-4 text-xs text-slate-500">7 dias grátis no nível Pro · Sem cartão · Cancele quando quiser</p>
          <p className="mx-auto mt-6 max-w-xl text-[11px] text-slate-500">⚖️ O JusChat é uma ferramenta de apoio à pesquisa e não substitui a orientação de um advogado.</p>
        </div>
      </section>

      <section id="recursos" className="px-6 py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-light">Recursos</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">Tudo para agilizar seu trabalho jurídico</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="h-11 w-11 rounded-xl bg-brand/10 grid place-items-center text-brand-light mb-4"><f.icon className="size-6" /></div>
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomePricing />

      <section className="px-6 py-24 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Pronto para pesquisar com IA?</h2>
          <p className="mt-4 text-slate-400">Crie sua conta e comece com 7 dias grátis no nível Pro.</p>
          <Link href="/login?mode=signup" className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-brand hover:bg-brand-dark text-white font-medium">Criar conta grátis <ArrowRight className="size-4" /></Link>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            {["Sem cartão de crédito", "Reembolso de 7 dias", "Em conformidade com a LGPD"].map((x) => (<li key={x} className="flex items-center gap-1.5"><Check className="size-4 text-brand-light" /> {x}</li>))}
          </ul>
        </div>
      </section>

      <SiteFooter />
      <FeedbackWidget />
    </main>
  )
}
