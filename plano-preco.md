# 💸 JusChat — Planos, Preços e Funcionalidades

> Documento de produto e pricing do **JusChat** — o assistente jurídico com IA para consulta e
> análise de documentos e dúvidas jurídicas do direito brasileiro (GraphRAG).
> Moeda: **BRL (R$)**. Ciclos: **mensal** e **anual (−20%)**.
> Última atualização: 2026-06.

---

## 1) O que é o JusChat

JusChat é um SaaS de **assistente jurídico com inteligência artificial**. O usuário conversa em
linguagem natural para pesquisar conceitos, analisar documentos e obter respostas fundamentadas
no contexto jurídico brasileiro, usando uma arquitetura de IA com recuperação aumentada (GraphRAG).

Funcionalidades já existentes (backend Python / GraphRAG):
- **Chat jurídico conversacional** (perguntas e respostas)
- **Upload e análise de documentos** (PDF, TXT, MD)
- **Extração de entidades e relações** jurídicas
- **Busca semântica** e raciocínio em grafo de conhecimento
- **Respostas fundamentadas** no contexto jurídico brasileiro

Novas funcionalidades adicionadas ao virar SaaS comercial (ver seção 7).

> ⚠️ **Aviso legal:** o JusChat é uma ferramenta de **apoio à pesquisa jurídica** e **não substitui
> a orientação de um advogado** nem constitui aconselhamento jurídico. As respostas devem ser
> revisadas por um profissional habilitado.

---

## 2) Análise de mercado (resumo)

### 2.1 Categoria e concorrência
JusChat está no mercado de **IA jurídica (LegalTech)**, em forte expansão. Referências de preço:

| Produto (referência) | Faixa mensal | Observação |
|---|---|---|
| Jusbrasil (planos pro) | ~R$ 50–200/mês | pesquisa + peças |
| Justto / Looplex | sob consulta | automação jurídica |
| CoCounsel / Harvey (EUA) | US$ 100–500+/usuário | IA para escritórios |
| Lexml / ferramentas IA BR | R$ 0–300/mês | entrada/freemium |

### 2.2 Posicionamento do JusChat
- **Assistente jurídico em português**, focado no direito brasileiro, simples e acessível.
- Plano de entrada **gratuito** (freemium) para estudantes e autônomos.
- **Pro** como âncora (mensagens ilimitadas, mais documentos, modelos melhores).
- **Enterprise** para escritórios (equipe, base de conhecimento dedicada, API, auditoria, SSO).
- **Cobrança por uso/recursos** (mensagens, documentos, conversas, membros) — **nunca por GB**.

### 2.3 Conformidade (uso regular)
JusChat é uma **ferramenta de apoio à pesquisa**, não um serviço de advocacia (não viola o
Estatuto da OAB). Todas as telas exibem o aviso de que **não substitui advogado** e de que as
respostas são informativas e devem ser revisadas. Dados isolados por conta (RLS) e em conformidade
com a **LGPD**. Sem promessa de resultado ou prática enganosa — o valor é **agilizar a pesquisa
e a análise**, com responsabilidade do profissional sobre as decisões.

---

## 3) Os 4 planos

| | **Inicial** | **Starter** | **Pro** ⭐ | **Enterprise** |
|---|---|---|---|---|
| **Preço mensal** | **R$ 0** | **R$ 39/mês** | **R$ 89/mês** | **R$ 249/mês** |
| **Preço anual (−20%)** | R$ 0 | R$ 374/ano (R$ 31,17/mês) | R$ 854/ano (R$ 71,17/mês) | R$ 2.390/ano (R$ 199,17/mês) |
| **Para quem** | Estudante / testar | Autônomo | Advogado(a) ativo | Escritório / equipe |
| **Mensagens por mês** | 30 | 500 | Ilimitadas | Ilimitadas |
| **Conversas salvas** | 5 | Ilimitadas | Ilimitadas | Ilimitadas |
| **Documentos analisados / mês** | 3 | 50 | Ilimitados | Ilimitados |
| **Modelo de IA** | Básico | Avançado | Avançado+ | Avançado+ |
| **Histórico de conversas** | 7 dias | Completo | Completo | Completo |
| **Citações e fontes** | — | ✅ | ✅ | ✅ |
| **Exportar conversa (PDF)** | — | ✅ | ✅ | ✅ |
| **Modelos de petição / prompts** | — | 10 | Ilimitados | Ilimitados |
| **Usuários da equipe** | 1 | 1 | 3 | Ilimitados |
| **Base de conhecimento dedicada** | — | — | ✅ | ✅ |
| **API e integrações** | — | — | ✅ | ✅ |
| **SSO / auditoria completa** | — | — | — | ✅ |
| **Suporte** | Comunidade | E-mail | Prioritário | Dedicado (SLA) |

⭐ **Pro é o plano em destaque.**

---

## 4) Detalhe por plano

### 🆓 Inicial (Grátis) — R$ 0
- 30 mensagens por mês
- 5 conversas salvas
- 3 documentos/mês
- Modelo de IA básico
- Histórico de 7 dias
- Suporte da comunidade

### 🚀 Starter — R$ 39/mês (R$ 374/ano)
- 500 mensagens/mês
- Conversas ilimitadas
- 50 documentos/mês
- Modelo de IA avançado
- Citações e fontes
- Exportar conversa em PDF
- 10 modelos de prompt/petição
- Suporte por e-mail

### ⭐ Pro — R$ 89/mês (R$ 854/ano) — DESTAQUE
- Mensagens **ilimitadas**
- Documentos **ilimitados**
- Modelo de IA avançado+
- Base de conhecimento dedicada
- Modelos de prompt ilimitados
- 3 usuários
- **API e integrações**
- Suporte prioritário

### 🏢 Enterprise — R$ 249/mês (R$ 2.390/ano)
- Tudo do **Pro**
- Usuários **ilimitados**
- **SSO** e **auditoria completa**
- Base de conhecimento privada da equipe
- Integrações personalizadas
- Suporte **dedicado com SLA**

---

## 5) Trial, downgrade e reembolso

- **7 dias grátis**: toda conta nova começa com **acesso completo nível Pro** por 7 dias, sem cartão.
- **Após o trial**: sem plano pago, a conta passa para **Inicial** e os recursos/rotas são
  **reduzidos** (gating por plano).
- **Reembolso de 7 dias**: em qualquer plano pago, há **7 dias** após a 1ª cobrança para
  reembolso integral (`refund_eligible_until`).
- **Cancelamento**: a qualquer momento pelo portal Stripe; acesso mantido até o fim do período pago.

---

## 6) Ciclo anual

| Plano | Mensal × 12 | Anual (−20%) | Economia |
|---|---|---|---|
| Starter | R$ 468 | **R$ 374** | R$ 94 |
| Pro | R$ 1.068 | **R$ 854** | R$ 214 |
| Enterprise | R$ 2.988 | **R$ 2.390** | R$ 598 |

---

## 7) Novas funcionalidades ao virar SaaS comercial

- **Site institucional** (landing em PT) com planos e proposta de valor.
- **Contas de usuário** (Supabase Auth) com perfil, plano e trial de 7 dias.
- **Assinaturas Stripe** (checkout, portal, webhook, reembolso 7d).
- **Gating por plano** (mensagens/mês, documentos, conversas, membros, API).
- **Chat web** com histórico de conversas persistido — antes só havia API/backend.
- **Painel administrativo** (usuários, assinaturas, uso).
- **Avisos de conformidade** (não substitui advogado) em todas as telas.

---

## 8) Resumo de preços (cola rápida)

```
Inicial     R$ 0
Starter     R$ 39/mês    ·  R$ 374/ano
Pro ⭐      R$ 89/mês    ·  R$ 854/ano   (destaque)
Enterprise  R$ 249/mês   ·  R$ 2.390/ano

Trial: 7 dias (nível Pro)  ·  Reembolso: 7 dias  ·  Sem cobrança por GB.
```
