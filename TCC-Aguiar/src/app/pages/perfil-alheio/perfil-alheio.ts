
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-perfil-alheio',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './perfil-alheio.html',
  styleUrl: './perfil-alheio.scss',
})
export class PerfilAlheio implements OnInit {

  usuario: any = null;
  mensagemErro = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      this.mensagemErro = 'Perfil inválido.';
      return;
    }

    this.carregarPerfil(id);
  }

  carregarPerfil(id: number): void {
    this.userService.getUserById(id).subscribe({
      next: (resposta) => {
        this.usuario = resposta;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar perfil:', erro);
        this.mensagemErro = 'Não foi possível carregar este perfil.';
      }
    });
  }
}
