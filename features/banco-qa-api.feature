# language: pt
@desafio
Funcionalidade: Depósito no Banco QA via API
  Como QA
  Quero testar a API sem abrir o navegador
  Para validar as regras de forma rápida

  Contexto:
    Dado que faço login pela API com o meu usuário do arquivo .env

  Cenário: Depósito com sucesso pela API
    Quando deposito 100 via API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."
