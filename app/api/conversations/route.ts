import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase"
import { getUserFromRequest } from "@/lib/saas"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const db = createAdminClient()
  const url = new URL(req.url)
  const conversationId = url.searchParams.get("id")
  if (conversationId) {
    const { data: messages } = await db.from("messages").select("*").eq("conversation_id", conversationId).eq("user_id", user.id).order("created_at")
    return NextResponse.json({ messages: messages || [] })
  }
  const { data } = await db.from("conversations").select("*").eq("user_id", user.id).order("updated_at", { ascending: false }).limit(200)
  return NextResponse.json({ conversations: data || [] })
}

export async function DELETE(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const id = new URL(req.url).searchParams.get("id")
  if (!id) return NextResponse.json({ error: "id obrigatório" }, { status: 400 })
  await createAdminClient().from("conversations").delete().eq("id", id).eq("user_id", user.id)
  return NextResponse.json({ ok: true })
}
