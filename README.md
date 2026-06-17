# DeliveryFlow — Sistema Profissional de Gestão de Entregas

O **DeliveryFlow** é uma aplicação completa, pronta para Vercel, criada para demonstrar Clean Code, SOLID, Design Patterns, TDD, BDD, Arquitetura Limpa, Docker e Deploy.

## Problema escolhido

Pequenas lojas e operações de entrega geralmente controlam pedidos por WhatsApp, planilhas ou anotações. Isso dificulta o controle de status, a distribuição para motoristas e o acompanhamento das entregas.

## Solução

O DeliveryFlow permite:

- cadastro de lojas/operadores;
- cadastro de motoristas;
- criação de entregas;
- aceite por motoristas;
- atualização de status;
- acompanhamento pela loja.

## Tecnologias

- Next.js
- TypeScript
- React
- Vitest
- Cucumber
- Docker
- Vercel

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## Testes TDD

```bash
npm test
```

## Testes BDD

```bash
npm run bdd
```

## TypeScript

```bash
npm run typecheck
```

## Build

```bash
npm run build
```

## Docker

```bash
docker compose up --build
```

## Deploy na Vercel

1. Suba o projeto no GitHub.
2. Entre na Vercel.
3. Add New Project.
4. Selecione o repositório.
5. Framework: Next.js ou Auto-detect.
6. Build Command: `npm run build`.
7. Install Command: `npm install`.
8. Deploy.

## Arquitetura

```text
core/
  domain/
  application/
  infrastructure/
app/
components/
tests/
features/
docs/
```

## Design Patterns

- Repository Pattern.
- Strategy Pattern.
- Factory Pattern.
- DTO Pattern.

## Serviços lógicos

- Auth Service: cadastro e login.
- Delivery Service: criação, aceite e status das entregas.
- Notification Service: mensagens internas.
- Frontend: experiência visual da plataforma.

A versão Vercel utiliza rotas serverless e módulos lógicos para manter o conceito de microsserviços dentro de uma arquitetura publicável em Vercel.
# deliveryflow-vercel
