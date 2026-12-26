# language: pt
@desafio
Funcionalidade: Depósito no Banco QA
  Como aluno da academia
  Quero realizar um depósito na minha conta
  Para ter créditos

  Contexto:
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env

  Cenário: Depósito com sucesso
    Quando entro no Banco QA 
    E deposito 100
    Então vejo a mensagem "Saldo adicionado com sucesso."