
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
      const username = params.get('username');

      if (!username?.trim()) {
        this.usuarios = [];
        return;
      }

      this.carregando = true;
      this.erro = '';

      this.userService.searchUsers(username).subscribe({
          next: (resposta) => {
  console.log('RESPOSTA RECEBIDA:', resposta);
  console.log('USUÁRIOS:', resposta.users);

  this.usuarios = resposta.users ?? [];
  this.carregando = false;
  this.cdr.detectChanges();

  console.log('CARREGANDO:', this.carregando);
  console.log('LISTA:', this.usuarios);
},
        error: (erro) => {
          console.error('Erro ao pesquisar usuários:', erro);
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
}
