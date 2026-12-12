import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-opcoes',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './opcoes.html',
  styleUrl: './opcoes.scss',
})
export class Opcoes {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  sairDaConta(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}