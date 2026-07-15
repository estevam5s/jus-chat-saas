import type { Metadata, Viewport } from "next"
import ChatWidgetMount from "@/components/ChatWidgetMount";
import { ScrollFX } from "@/components/scroll-fx";
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"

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
  openGraph: { type: "website", locale: "pt_BR", url: siteUrl, siteName: "JusChat", title: "JusChat — Assistente Jurídico com IA", description: "Tire dúvidas e analise documentos jurídicos com IA. 7 dias grátis." },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}><ScrollFX />
        <AuthProvider>{children}</AuthProvider>
      <ChatWidgetMount appName="JusChat" accent="#eab308" /></body>
    </html>
  )
}
