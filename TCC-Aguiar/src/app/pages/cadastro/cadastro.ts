
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, CommonModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro {

  nome = '';
  usuario = '';
  email = '';
  senha = '';
  mensagemErro = '';

  constructor(private http: HttpClient) {}

  fazerCadastro(): void {
    this.mensagemErro = '';

    const nomes = this.nome.trim().split(/\s+/);

    if (nomes.length < 2) {
      this.mensagemErro = 'Informe seu nome e sobrenome.';
      return;
    }

    this.http.post('http://localhost:3000/api/auth/register', {
      firstName: nomes[0],
      lastName: nomes.slice(1).join(' '),
      username: this.usuario,
      email: this.email,
      password: this.senha
    }).subscribe({
      next: (resposta) => {
        console.log('Cadastro realizado:', resposta);
      },
      error: (erro) => {
        this.mensagemErro = erro.error?.message || 'Não foi possível realizar o cadastro.';
      }
    });
  }
}
