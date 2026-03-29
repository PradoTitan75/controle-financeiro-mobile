import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.page.html',
  styleUrls: ['./pagar.page.scss'],
  standalone: false
})
export class PagarPage {
  conta = { fornecedor: '', vencimento: '', pagamento: '', valor: null };
  contas: any[] = [];

  constructor(private router: Router) { }

  voltarMenu() {
    this.router.navigate(['/menu']);
  }
  
  adicionarConta() {
    const { fornecedor, vencimento, pagamento, valor } = this.conta;
    if(fornecedor && vencimento && pagamento && valor != null) {
      this.contas.unshift({ fornecedor, vencimento, pagamento, valor });
      this.limparFormulario();
    }
  }

  excluirConta(index: number) {
    this.contas.splice(index, 1);
  }

  limparFormulario() {
    this.conta = { fornecedor: '', vencimento: '', pagamento: '', valor: null };
  }
}