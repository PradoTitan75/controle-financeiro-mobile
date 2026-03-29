import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Usuario {
  nome: string;
  tipo: string;
  endereco: string;
}

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false
})
export class CadastroPage implements OnInit {

  usuario: Usuario = { nome: '', tipo: '', endereco: '' };
  usuariosCadastrados: Usuario[] = [];

   constructor(private router: Router) { }

  voltarMenu() {
    this.router.navigate(['/menu']);
  }
  
  ngOnInit() { }

  cadastrarUsuario() {
    const { nome, tipo, endereco } = this.usuario;

    if (nome.trim() && tipo && endereco.trim()) {
      this.usuariosCadastrados.unshift({ nome: nome.trim(), tipo, endereco: endereco.trim() });
      this.limparFormulario();
    } else {
      alert('Preencha todos os campos antes de cadastrar!');
    }
  }

  excluirUsuario(index: number) {
    this.usuariosCadastrados.splice(index, 1);
  }

  limparFormulario() {
    this.usuario = { nome: '', tipo: '', endereco: '' };
  }
}