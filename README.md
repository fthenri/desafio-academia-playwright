# Desafio Playwright - Academia QE 2027

Testes automatizados do Banco QA via tela e API

Plataforma: https://projeto-front-automacao.vercel.app/

## Pré-requisitos

- Node.js - versão 18 ou superior - e npm
- Um usuário já cadastrado manualmente na plataforma

## Como rodar

1 - Instale as dependências:

```
npm install
```

2 - Instale o navegador:

```
npx playwright install chromium
```

3 - Copie o `.env.example` para `.env` e preencha `USUARIO_EMAIL` e `USUARIO_SENHA` com os dados já cadastrados no site

4 - Rode os cenários do desafio:

```
npm test -- --grep "@desafio"
```

5 - Abra o relatório usando o comando:

```
npm run report
```