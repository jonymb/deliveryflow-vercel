# DeliveryFlow — Guia de testes e deploy

## 1. Instalar dependências

```powershell
npm install
```

## 2. Rodar localmente

```powershell
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## 3. Teste manual

1. Cadastre uma conta como Loja/Operador.
2. Faça login como Loja.
3. Crie uma entrega.
4. Cadastre uma conta como Motorista.
5. Faça login como Motorista.
6. Aceite a entrega.
7. Marque como coletada.
8. Marque como em rota.
9. Marque como entregue.
10. Volte para a loja e confira o status.

## 4. TDD

```powershell
npm test
```

Resultado esperado:

```text
4 passed
```

## 5. BDD

```powershell
npm run bdd
```

Resultado esperado:

```text
1 scenario passed
6 steps passed
```

## 6. TypeScript

```powershell
npm run typecheck
```

## 7. Build

```powershell
npm run build
```

## 8. Produção local

```powershell
npm run start
```

Se a porta 3000 estiver ocupada:

```powershell
npx next start -p 3001
```

## 9. Docker

```powershell
docker compose up --build
```

## 10. GitHub

```powershell
git init
git add .
git commit -m "DeliveryFlow completo"
git branch -M main
git remote add origin LINK_DO_REPOSITORIO
git push -u origin main
```

## 11. Vercel

1. Add New Project.
2. Importar o GitHub.
3. Framework: Next.js ou Auto-detect.
4. Install Command: npm install.
5. Build Command: npm run build.
6. Deploy.

## 12. Evidências

Tire prints de:

- tela inicial;
- cadastro;
- login;
- painel da loja;
- painel do motorista;
- entrega criada;
- entrega aceita;
- entrega entregue;
- npm test;
- npm run bdd;
- npm run build;
- Docker rodando;
- link da Vercel;
- repositório GitHub.
