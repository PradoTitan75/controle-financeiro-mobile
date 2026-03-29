import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: false
})
export class ReceberPage {
  conta = { cliente: '', vencimento: '', pagamento: '', valor: null };
  contas: any[] = [];

  constructor(private router: Router) { }

  voltarMenu() {
    this.router.navigate(['/menu']);
  }

  adicionarConta() {
    const { cliente, vencimento, pagamento, valor } = this.conta;
    if(cliente && vencimento && pagamento && valor != null) {
      this.contas.unshift({ cliente, vencimento, pagamento, valor });
      this.limparFormulario();
    }
  }

  excluirConta(index: number) {
    this.contas.splice(index, 1);
  }

  limparFormulario() {
    this.conta = { cliente: '', vencimento: '', pagamento: '', valor: null };
  }
}