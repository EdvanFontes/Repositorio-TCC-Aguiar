
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  identifier = '';
  password = '';
  mensagemErro = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  fazerLogin(): void {
    this.mensagemErro = '';

    this.authService.login(this.identifier, this.password).subscribe({
      next: (resposta) => {
        localStorage.setItem('token', resposta.token);
        this.router.navigate(['/home']);
      },
      error: (erro) => {
        this.mensagemErro = erro.error?.message || 'Não foi possível realizar o login.';
      }
    });
  }
}
