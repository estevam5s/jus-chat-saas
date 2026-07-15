<div align="center">

<img src="public/brand-logo.png" alt="JusChat" width="130" />

# JusChat — Assistente Jurídico com IA em Chat

**Converse com um assistente jurídico com IA: tire dúvidas, analise documentos e pesquise o direito brasileiro com respostas rápidas — num chat simples, com planos.**

O **JusChat** é um **assistente jurídico em formato de chat**: pergunte sobre o direito brasileiro, analise documentos e obtenha respostas objetivas com IA. Foco na simplicidade — conversar e resolver — com autenticação, histórico de conversas e cobrança recorrente.

🔗 **Produção:** [jus-chat-saas.vercel.app](https://jus-chat-saas.vercel.app)

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![IA](https://img.shields.io/badge/IA-8A2BE2?style=for-the-badge&logo=openai&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![Deploy_Vercel](https://img.shields.io/badge/Deploy_Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 🎯 O que é o JusChat

Um **chat jurídico com IA**: em vez de navegar por menus, você conversa — pergunta, envia documento, recebe análise e orientação sobre o direito brasileiro.

## 👥 Para quem serve

- **Advogados e estudantes** que querem respostas jurídicas rápidas.
- **Cidadãos** com dúvidas sobre direitos.
- Quem prefere **chat** a ferramentas complexas.

## ✨ Funcionalidades

- **Chat com IA** — perguntas e respostas jurídicas (`/app`, `/api/chat`)
- **Conversas** — histórico (`/api/conversations`)
- **Admin** — gestão da plataforma (`/app/admin`)
- **Billing** — planos e assinatura (`/app/billing`)
- **Legal** — termos/privacidade (`/legal/[doc]`)

## 💳 Billing (Stripe)

`/api/checkout` → `/api/webhook` (assinado) → `/api/portal`. Limite de mensagens por plano.

## 🧰 Stack tecnológica

- **Next.js** (App Router) · **React** · **TypeScript**
- **Tailwind CSS** + **lucide-react**
- **Supabase** (Postgres, Auth, RLS)
- **IA** (`/api/chat`) · **Stripe** · **Vercel**

## 🧭 Rotas principais

- **Público**: `/`, `/login`, `/2fa`, `/legal/[doc]`
- **App**: `/app`, `/app/admin`, `/app/billing`
- **API**: `/api/chat`, `/api/conversations`, `/api/plans`, `/api/checkout`, `/api/subscription`, `/api/portal`, `/api/webhook`, `/api/admin`

## 🔐 Variáveis de ambiente

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
AI_API_KEY=...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## ▶️ Como rodar localmente

```bash
npm install\ncp .env.example .env.local   # preencha as variáveis\nnpm run dev
```

## 📜 Scripts

| Script | Ação |\n|---|---|\n| `npm run dev` | desenvolvimento |\n| `npm run build` | build de produção |\n| `npm run start` | sobe o build |\n| `npm run lint` | lint |

## 🛡️ Segurança

- Autenticação e isolamento de dados por conta (RLS no Supabase).\n- Webhooks de pagamento assinados; chave `service_role` restrita ao servidor.\n- 2FA quando disponível e boas práticas de headers/CSP.

## 🗺️ Roadmap

- Upload e análise de PDF no chat
- Citação de artigos/jurisprudência
- Modelos de resposta por área
- Histórico pesquisável

## 📄 Licença

Projeto proprietário. Todos os direitos reservados ao autor.

---

<div align="center">
Feito com ❤ · <a href="https://jus-chat-saas.vercel.app">jus-chat-saas.vercel.app</a>
</div>
