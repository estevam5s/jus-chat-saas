import type { Metadata, Viewport } from "next"
import ChatWidgetMount from "@/components/ChatWidgetMount";
import { ScrollFX } from "@/components/scroll-fx";
import { CookieConsent } from "@/components/cookie-consent";
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { createAdminClient } from "@/lib/supabase"

const inter = Inter({ subsets: ["latin"] })
const siteUrl = "https://jus-chat-saas.vercel.app"

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#4f46e5" }

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "JusChat — Assistente Jurídico com IA", template: "%s | JusChat" },
  description:
    "JusChat é o assistente jurídico com inteligência artificial para o direito brasileiro: tire dúvidas, analise documentos e pesquise com respostas fundamentadas. 7 dias grátis.",
  keywords: ["assistente jurídico", "IA jurídica", "direito brasileiro", "chat jurídico", "legaltech", "JusChat", "inteligência artificial jurídica"],
  authors: [{ name: "Estevam Souza" }],
  manifest: "/manifest.webmanifest",
  openGraph: { type: "website", locale: "pt_BR", url: siteUrl, siteName: "JusChat", title: "JusChat — Assistente Jurídico com IA", description: "Tire dúvidas e analise documentos jurídicos com IA. 7 dias grátis.", images: [{ url: `${siteUrl}/icon.png`, width: 1200, height: 630, alt: "JusChat" }] },
  twitter: { card: "summary_large_image", title: "JusChat — Assistente Jurídico com IA", description: "Tire dúvidas e analise documentos jurídicos com IA.", images: [`${siteUrl}/icon.png`] },
  robots: { index: true, follow: true },
}

async function brandCss(): Promise<string> {
  try {
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return ""
    const { data } = await createAdminClient().from("brand_settings").select("*").eq("id", 1).maybeSingle()
    if (!data) return ""
    const v: string[] = []
    const map: Record<string, string> = { logo_site_px: "--logo-site", logo_login_px: "--logo-login", logo_dashboard_px: "--logo-dashboard", logo_admin_px: "--logo-admin", favicon_px: "--favicon-size" }
    for (const [col, cssvar] of Object.entries(map)) if ((data as any)[col]) v.push(`${cssvar}:${(data as any)[col]}px`)
    return v.length ? `:root{${v.join(";")}}` : ""
  } catch { return "" }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const css = await brandCss()
  return (
    <html lang="pt-BR">
      {css && <head><style dangerouslySetInnerHTML={{ __html: css }} /></head>}
      <body className={inter.className}><ScrollFX />
        <AuthProvider>{children}</AuthProvider>
      <ChatWidgetMount appName="JusChat" accent="#4f46e5" /><CookieConsent /></body>
    </html>
  )
}
