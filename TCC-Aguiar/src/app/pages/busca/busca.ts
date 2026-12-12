
import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-busca',
  standalone: true,
  imports: [Sidebar, FaixaInferior, FormsModule],
  templateUrl: './busca.html',
  styleUrl: './busca.scss',
})
export class Busca {

  termoBusca = '';

  constructor(private router: Router) {}

pesquisar(): void {
  const query = this.termoBusca.trim();

  if (!query) {
    return;
  }

  this.router.navigate(['/resultados-busca'], {
    queryParams: { q: query }
  });
}


}
