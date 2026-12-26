import { When } from '../support/bdd.js';
import { BancoQaPage } from '../pages/BancoQaPage.js';


When('entro no Banco QA', async ({ page }) => {
  const bancoQaPage = new BancoQaPage(page)
  await bancoQaPage.acessar()
});

When('deposito {int}', async ({ page}, valor) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.fazerDeposito(valor);
});