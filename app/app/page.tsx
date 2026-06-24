"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { useAuth, authFetch } from "@/contexts/auth-context"
import { Scale, Send, Plus, Trash2, Loader2, MessageSquare, Sparkles, AlertTriangle } from "lucide-react"

type Conversation = { id: string; title: string; updated_at: string }
type Message = { id?: string; role: "user" | "assistant"; content: string }

const SUGGESTIONS = [
  "Quais são os prazos para reclamar de um produto com defeito?",
  "O que é usucapião e quais os requisitos?",
  "Como funciona a rescisão indireta no trabalho?",
  "Quais direitos tenho em caso de voo cancelado?",
]

export default function ChatPage() {
  const { hasAccess, sub } = useAuth()
  const [convs, setConvs] = useState<Conversation[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const endRef = useRef<HTMLDivElement>(null)

  const loadConvs = useCallback(async () => {
    const r = await authFetch("/api/conversations")
    if (r.ok) setConvs((await r.json()).conversations || [])
  }, [])

  useEffect(() => { loadConvs() }, [loadConvs])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }) }, [messages, sending])

  async function openConv(id: string) {
    setActiveId(id); setError(null)
    const r = await authFetch(`/api/conversations?id=${id}`)
    if (r.ok) setMessages((await r.json()).messages || [])
  }

  function newConv() { setActiveId(null); setMessages([]); setError(null); setInput("") }

  async function deleteConv(id: string, e: React.MouseEvent) {
    e.stopPropagation()
    await authFetch(`/api/conversations?id=${id}`, { method: "DELETE" })
    if (activeId === id) newConv()
    loadConvs()
  }

  async function send(text?: string) {
    const msg = (text ?? input).trim()
    if (!msg || sending) return
    setError(null); setInput(""); setSending(true)
    setMessages((m) => [...m, { role: "user", content: msg }])
    try {
      const r = await authFetch("/api/chat", { method: "POST", body: JSON.stringify({ message: msg, conversationId: activeId }) })
      const data = await r.json()
      if (!r.ok) { setError(data.error || "Erro ao enviar."); setMessages((m) => m.slice(0, -1)); setInput(msg); return }
      setMessages((m) => [...m, { role: "assistant", content: data.reply }])
      if (!activeId && data.conversationId) { setActiveId(data.conversationId); loadConvs() }
      else loadConvs()
    } catch {
      setError("Falha de conexão."); setMessages((m) => m.slice(0, -1)); setInput(msg)
    } finally { setSending(false) }
  }

  const limits = sub?.limits || {}
  const msgLimit = limits.messages_month

  return (
    <div className="h-[calc(100vh-0px)] lg:h-screen flex">
      {/* conversas */}
      <div className="hidden md:flex w-64 flex-col border-r border-white/5 bg-[#0b0b14]">
        <div className="p-3">
          <button onClick={newConv} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium transition">
            <Plus className="size-4" /> Nova conversa
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
          {convs.length === 0 && <p className="text-xs text-slate-600 px-3 py-4">Nenhuma conversa ainda.</p>}
          {convs.map((c) => (
            <button key={c.id} onClick={() => openConv(c.id)}
              className={`group w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition ${activeId === c.id ? "bg-white/8 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
              <MessageSquare className="size-4 shrink-0 opacity-70" />
              <span className="flex-1 truncate">{c.title || "Conversa"}</span>
              <Trash2 onClick={(e) => deleteConv(c.id, e)} className="size-3.5 opacity-0 group-hover:opacity-60 hover:!opacity-100 hover:text-red-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {!hasAccess && (
          <div className="m-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex items-start gap-3">
            <AlertTriangle className="size-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-amber-200 font-medium">Seu teste gratuito terminou</p>
              <p className="text-amber-200/70">Assine um plano para continuar usando o chat jurídico. <Link href="/app/billing" className="underline font-medium">Ver planos</Link></p>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-6">
            {messages.length === 0 ? (
              <div className="mt-10 text-center">
                <div className="size-14 rounded-2xl bg-brand/15 grid place-items-center mx-auto"><Scale className="size-7 text-brand-light" /></div>
                <h1 className="mt-5 text-2xl font-bold text-white">Como posso ajudar hoje?</h1>
                <p className="mt-2 text-sm text-slate-500">Faça uma pergunta sobre direito brasileiro. Respostas informativas — não substituem um advogado.</p>
                <div className="mt-8 grid sm:grid-cols-2 gap-3 text-left">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => send(s)} disabled={!hasAccess || sending}
                      className="rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.05] px-4 py-3 text-sm text-slate-300 transition disabled:opacity-50 flex items-start gap-2">
                      <Sparkles className="size-4 text-brand-light shrink-0 mt-0.5" /> {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((m, i) => (
                  <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                    {m.role === "assistant" && <div className="size-8 rounded-lg bg-brand/15 grid place-items-center shrink-0"><Scale className="size-4.5 text-brand-light" /></div>}
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "bg-brand text-white" : "bg-white/[0.04] border border-white/8 text-slate-200"}`}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {sending && (
                  <div className="flex gap-3">
                    <div className="size-8 rounded-lg bg-brand/15 grid place-items-center shrink-0"><Scale className="size-4.5 text-brand-light" /></div>
                    <div className="rounded-2xl px-4 py-3 bg-white/[0.04] border border-white/8"><Loader2 className="size-4 animate-spin text-slate-400" /></div>
                  </div>
                )}
                <div ref={endRef} />
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/5 px-4 py-4">
          <div className="max-w-3xl mx-auto">
            {error && <p className="mb-2 text-xs text-red-400">{error}</p>}
            <form onSubmit={(e) => { e.preventDefault(); send() }} className="flex items-end gap-2">
              <textarea value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send() } }}
                placeholder={hasAccess ? "Digite sua dúvida jurídica…" : "Assine um plano para usar o chat"}
                disabled={!hasAccess || sending} rows={1}
                className="flex-1 resize-none max-h-40 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-brand/50 disabled:opacity-50" />
              <button type="submit" disabled={!hasAccess || sending || !input.trim()}
                className="h-12 w-12 grid place-items-center rounded-xl bg-brand hover:bg-brand-dark text-white transition disabled:opacity-40 shrink-0">
                {sending ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
              </button>
            </form>
            <p className="mt-2 text-center text-[11px] text-slate-600">
              ⚖️ Respostas informativas — não substituem um advogado. {typeof msgLimit === "number" && msgLimit !== -1 && `Plano com ${msgLimit} mensagens/mês.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
