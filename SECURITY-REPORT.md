# Relatório de Segurança — JusChat (JusChat)

**Data:** 2026-07-03 · **Escopo:** app Next.js 15 + Supabase (uso autorizado, defensivo, não-destrutivo)
**Alvo:** https://jus-chat-saas.vercel.app · Supabase `zfdaobdutxxhllockinb`

## Sumário executivo

Postura **boa**. RLS efetivo (0 tabelas com leitura anônima), webhook Stripe valida assinatura (400),
sem segredos no histórico git. Corrigidos headers de segurança ausentes, postcss transitivo e
reforçado o `.gitignore`. Retest confirmado.

| Antes | Depois |
|---|---|
| 6 findings de headers + 1 dep moderate + cache não-ignorado | 2 findings LOW residuais, 0 deps vulns |

## Findings & correções

### ✅ Corrigido — Headers de segurança ausentes (MÉDIO · A05)
- Faltavam CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS.
- **Correção:** `next.config.mjs` → `headers()` (CSP allowlist Supabase/Stripe, XFO, nosniff, Referrer/
  Permissions, HSTS) + `poweredByHeader:false`. Retest: 6 → 2.

### ✅ Corrigido — postcss <8.5.10 (MÉDIO · A06)
- `overrides.postcss: $postcss` + devDep `^8.5.10`. `npm audit` → **0 vulnerabilidades**.

### ✅ Endurecido — cache uv não-ignorado (higiene)
- O scanner acusou um "AWS key CRÍTICO" em `legacy-backend/.uv-cache/…/botocore/…/examples-1.json` —
  é a **documentação de exemplo da lib botocore** (falso-positivo) e o diretório **não está rastreado no
  git** (0 arquivos). Ainda assim adicionei `.uv-cache/` ao `.gitignore` para evitar versionamento futuro
  e ruído de scanners.

### ✅ OK — RLS / PostgREST (A01) · Webhook Stripe (A08) · Segredos
- Nenhuma tabela legível anonimamente; webhook sem assinatura → 400; nenhum `sk_live`/`service_role`
  em arquivos rastreados ou no histórico git.

## Residual (aceito · LOW)
- CSP `unsafe-inline` (runtime Next sem nonce); CORS `*` em assets estáticos (sem credenciais).

## Mapa OWASP 2021
A01 ✅ · A02 ✅ (HSTS) · A03 (CSP) · A05 ✅ · A06 ✅ · A08 ✅
