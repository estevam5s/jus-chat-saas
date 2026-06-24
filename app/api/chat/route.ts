import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase"
import { getUserFromRequest, getAccessForUser } from "@/lib/saas"

export const dynamic = "force-dynamic"

const DISCLAIMER =
  "\n\n---\n*⚖️ O JusChat é uma ferramenta de apoio à pesquisa e **não substitui a orientação de um advogado**. Revise as informações com um profissional habilitado.*"

const SYSTEM = `Você é o JusChat, um assistente jurídico especializado no direito brasileiro. Responda de forma clara, objetiva e fundamentada, em português. Quando citar leis, mencione o dispositivo (ex.: "art. 5º da CF/88"). Sempre lembre que a resposta é informativa e não substitui um advogado. Não invente jurisprudência nem números de processo.`

async function callLLM(history: { role: string; content: string }[]): Promise<string | null> {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return null
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1024,
        system: SYSTEM,
        messages: history.map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content })),
      }),
    })
    const json = await res.json()
    const text = json?.content?.[0]?.text
    return typeof text === "string" ? text : null
  } catch {
    return null
  }
}

function fallbackAnswer(question: string): string {
  return (
    `Recebi sua pergunta sobre **"${question.slice(0, 120)}"**.\n\n` +
    "No momento, a IA jurídica completa do JusChat está disponível nos planos pagos. Em geral, para questões jurídicas no Brasil, é importante considerar:\n\n" +
    "- A **legislação aplicável** (Constituição, códigos e leis específicas)\n" +
    "- A **jurisprudência** dos tribunais competentes\n" +
    "- O **contexto e os fatos** concretos do caso\n\n" +
    "Para uma análise fundamentada e personalizada, assine um plano e converse com a IA, ou consulte um advogado(a)."
  )
}

export async function POST(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const acc = await getAccessForUser(user.id, user.email)
  if (!acc.hasAccess) return NextResponse.json({ error: "Assine um plano ou ative o teste para usar o chat.", code: "NO_ACCESS" }, { status: 402 })

  const db = createAdminClient()
  const { message, conversationId } = await req.json().catch(() => ({}))
  if (!message || typeof message !== "string") return NextResponse.json({ error: "Mensagem obrigatória" }, { status: 400 })

  // gating: mensagens no mês
  const limits: any = acc.limits
  if (limits.messages_month !== -1) {
    const start = new Date(); start.setDate(1); start.setHours(0, 0, 0, 0)
    const { count } = await db.from("messages").select("id", { count: "exact", head: true })
      .eq("user_id", user.id).eq("role", "user").gte("created_at", start.toISOString())
    if ((count || 0) >= (limits.messages_month ?? 30)) {
      return NextResponse.json({ error: `Limite de mensagens do plano atingido (${limits.messages_month}/mês). Faça upgrade.`, code: "LIMIT" }, { status: 402 })
    }
  }

  // conversa
  let convId = conversationId as string | undefined
  if (!convId) {
    const { data: conv } = await db.from("conversations").insert({ user_id: user.id, title: message.slice(0, 60) }).select().single()
    convId = conv?.id
  } else {
    await db.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", convId).eq("user_id", user.id)
  }

  // salva mensagem do usuário
  await db.from("messages").insert({ user_id: user.id, conversation_id: convId, role: "user", content: message })

  // histórico recente p/ contexto
  const { data: hist } = await db.from("messages").select("role,content").eq("conversation_id", convId).eq("user_id", user.id).order("created_at").limit(20)
  let reply = await callLLM((hist || []) as any)
  if (!reply) reply = fallbackAnswer(message)
  reply = reply + DISCLAIMER

  // salva resposta
  const { data: saved } = await db.from("messages").insert({ user_id: user.id, conversation_id: convId, role: "assistant", content: reply }).select().single()

  return NextResponse.json({ conversationId: convId, reply, message: saved })
}
