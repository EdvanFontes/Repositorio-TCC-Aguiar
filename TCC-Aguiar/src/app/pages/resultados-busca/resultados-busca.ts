
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-resultados-busca',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './resultados-busca.html',
  styleUrl: './resultados-busca.scss'
})
export class ResultadosBusca implements OnInit {

  usuarios: any[] = [];
  posts: any[] = [];
  carregando = false;
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const query = params.get('q');

      if (!query?.trim()) {
        this.usuarios = [];
        this.posts = [];
        return;
      }

      this.carregando = true;
      this.erro = '';

      this.userService.searchAll(query).subscribe({
        next: (resposta) => {
          this.usuarios = resposta.users ?? [];
          this.posts = resposta.posts ?? [];
          this.carregando = false;
          this.cdr.detectChanges();
        },
        error: (erro) => {
          console.error('Erro ao realizar pesquisa:', erro);
          this.erro = 'Não foi possível carregar os resultados.';
          this.carregando = false;
          this.cdr.detectChanges();
        }
      });
    });
  }

  abrirPerfil(id: number): void {
    this.router.navigate(['/perfil-alheio', id]);
  }
abrirPost(id: number): void {
  this.router.navigate(['/ver-post', id]);
}
}
