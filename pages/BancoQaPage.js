export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.botaoAcessar = page.getByTestId('module-btn-banking');
    this.campoValor = page.getByLabel('Valor do depósito');
    this.botaoEnviar = page.getByRole('button', { name: 'Adicionar saldo' });
  }

  async acessar() {
    await this.botaoAcessar.click();
  }

  async fazerDeposito(valor) {
    await this.campoValor.fill(String(valor));
    await this.botaoEnviar.click();
  }
}
