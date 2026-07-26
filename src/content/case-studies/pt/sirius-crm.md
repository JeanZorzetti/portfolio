---
title: "Sirius CRM"
role: "Founder & Lead Full-Stack Developer"
category: "saas"
stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL"]
liveUrl: "https://siriuscrm.com.br"
repoUrl: "https://github.com/JeanZorzetti/sirius"
order: 1
cover: "../../../assets/work/sirius-crm.png"
coverAlt: "Pipeline de vendas do Sirius CRM: um kanban com as etapas Lead, Prospecção, Qualificação, Proposta e Fechamento, e os acessos de Modo IA e Chat WhatsApp na barra lateral. Os dados de contato estão borrados."
summary: "Um CRM B2B multi-tenant para PMEs brasileiras, com pipeline visual, automações e analytics — e uma arquitetura reutilizável o suficiente pra virar um novo nicho em dias."
---

O Sirius CRM é um CRM B2B multi-tenant construído para pequenas e médias
empresas brasileiras: pipeline visual de vendas, automações de workflow e
analytics pensados pra mudar como o time de vendas trabalha, não só pra
gerar relatório.

Arquitetei e construí o stack completo de ponta a ponta — isolamento de
tenant, motor de pipeline e automação, e a camada de analytics — em
Next.js, Prisma e PostgreSQL.

**O teste de reuso.** A prova mais forte da arquitetura não é o CRM em si,
é o que aconteceu depois: fiz o fork do mesmo core multi-tenant pro
**Estetia**, uma versão feita sob medida pra clínicas de estética, em dias
em vez de meses. Isolamento de tenant, motor de pipeline e camada de
automação não precisaram mudar — só o modelo de dados e a UI específicos
do nicho. É a diferença entre um CRM que funciona por acaso e um que foi
desenhado pra ser plataforma.
