---
title: "ROI Labs Growth Partner"
role: "Founder & Lead Full-Stack Developer"
category: "saas"
stack: ["Astro", "Next.js", "Prisma", "PostgreSQL"]
repoUrl: "https://github.com/JeanZorzetti/roilabs"
order: 3
cover: "../../../assets/work/roi-labs.png"
coverAlt: "Landing page da ROI Labs: o título \"Construímos sua venda online. Você paga quando vende\" ao lado de um card de especificação com o nicho, o status, o custo fixo zero e a exclusividade de um parceiro por nicho."
summary: "Um monorepo de marketplace de venture — site institucional, e-commerce e painel admin — arquitetado desde o início pra escalar até 30+ nichos, um operador por nicho por polo."
---

O ROI Labs Growth Partner é um modelo de marketplace de venture: um sócio
operador por nicho por polo, no espírito de uma cadeira de BNI, mas
construído como software desde o primeiro dia em vez de remendado depois.

O monorepo cobre o stack completo desse modelo: um site institucional em
Astro, uma loja de e-commerce ao vivo pro primeiro polo (Goiânia,
porcelanato), e um painel admin em Next.js + Prisma pros operadores. A
camada de e-commerce inclui um feed pro Google Merchant Center —
normalizando dado de produto pro schema de um marketplace externo, o mesmo
formato de integração que boa parte das ferramentas de DTC/marketplace
precisa.

A arquitetura foi deliberadamente sobre-construída pra um único nicho: o
objetivo desde o início era uma estrutura que escala pra 30+ nichos sem
reescrita, a mesma disciplina de núcleo reutilizável por trás do fork
Sirius → Estetia. Status: em produção, pré-receita — a fase atual é
captação de fornecedores e operadores, ainda sem clientes pagantes, e isso
é dito aqui de forma direta em vez de insinuado de outro jeito.
