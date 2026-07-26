---
title: "Polaris IA"
role: "Founder & Lead Full-Stack Developer"
category: "ai"
stack: ["Next.js 16", "TypeScript", "PostgreSQL", "pgvector"]
liveUrl: "https://polarisia.com.br"
repoUrl: "https://github.com/JeanZorzetti/sofia-ia"
order: 2
cover: "../../../assets/work/polaris-ia.png"
coverAlt: "Tela de time do Polaris IA: o time Code Factory com os agentes Arquiteto Polaris, Engenheiro Next.js e Revisor de Código, além dos outputs de webhook, agendamentos e a caixa de missão com custo e tokens do run."
summary: "Uma plataforma open-source (MIT) de orquestração multi-agente: um editor visual de pipeline pra montar times de agentes de IA que colaboram, rejeitam e refazem o trabalho um do outro."
---

O Polaris IA é uma plataforma open-source (licença MIT) pra orquestrar
múltiplos agentes de IA numa mesma tarefa, através de um editor visual de
pipeline onde cada etapa é um agente com papel e prompt próprios.

Suporta três estratégias de execução — pipeline sequencial, fan-out
paralelo e consenso (votação) — mais um **protocolo de rejeição**: um
agente mais à frente pode rejeitar a saída de um agente anterior e disparar
um retry, em vez de propagar silenciosamente um resultado intermediário
ruim. A execução transmite em tempo real via SSE, com eventos de progresso
por agente e replay/re-execução completos a partir de qualquer etapa. Uma
base de conhecimento em PostgreSQL + pgvector alimenta contexto via RAG
pros agentes.

O objetivo era algo mais poderoso que um wrapper de agente único como o
CrewAI, mas mais simples de entender que um framework totalmente geral como
o AutoGen — uma ferramenta construída a partir da experiência real de rodar
pipelines multi-agente em produção, não da leitura sobre o padrão.
