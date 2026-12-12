
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil implements OnInit {

  usuario: any = null;
  mensagemErro = '';

  modoEdicao = false;
  bioEditada = '';
  neurodivergenteEditado = false;

  fotoSelecionada: File | null = null;
  previewFoto: string | null = null;
  removerFoto = false;
  mensagemEdicao = '';

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarPerfil();
  }

  carregarPerfil(): void {
    this.userService.getMe().subscribe({
      next: (resposta) => {
        this.usuario = resposta;
        this.cdr.detectChanges();

        console.log('Dados do perfil:', this.usuario);
      },
      error: (erro) => {
        console.error('Erro ao carregar perfil:', erro);
        this.mensagemErro = 'Não foi possível carregar o perfil.';
      }
    });
  }

  abrirEdicao(): void {
    this.bioEditada = this.usuario?.bio || '';
    this.neurodivergenteEditado = !!this.usuario?.neurodivergent;

    this.fotoSelecionada = null;
    this.previewFoto = null;
    this.removerFoto = false;
    this.mensagemEdicao = '';
    this.modoEdicao = true;
  }

  fecharEdicao(): void {
    this.modoEdicao = false;
    this.fotoSelecionada = null;
    this.previewFoto = null;
    this.removerFoto = false;
  }

  removerFotoPerfil(): void {
    this.removerFoto = true;
    this.fotoSelecionada = null;
    this.previewFoto = null;
  }

  selecionarFoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    const arquivo = input.files?.[0];

    if (!arquivo) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(arquivo.type)) {
      this.mensagemEdicao = 'Escolha uma imagem JPG, PNG ou WEBP.';
      input.value = '';
      return;
    }

    if (arquivo.size > 5 * 1024 * 1024) {
      this.mensagemEdicao = 'A imagem deve ter no máximo 5 MB.';
      input.value = '';
      return;
    }

    this.fotoSelecionada = arquivo;
    this.removerFoto = false;

    const leitor = new FileReader();

    leitor.onload = () => {
      this.previewFoto = leitor.result as string;
    };

    leitor.readAsDataURL(arquivo);
  }

  salvarEdicao(): void {
    this.mensagemEdicao = '';

    this.userService.updateMe({
      bio: this.bioEditada,
      neurodivergent: this.neurodivergenteEditado
    }).subscribe({
      next: () => {

        if (this.fotoSelecionada) {
          this.userService.uploadProfilePhoto(this.fotoSelecionada).subscribe({
            next: () => this.atualizarPerfil(),
            error: () => {
              this.mensagemEdicao = 'Erro ao enviar a foto.';
            }
          });

        } else if (this.removerFoto) {
          this.userService.deleteProfilePhoto().subscribe({
            next: () => this.atualizarPerfil(),
            error: () => {
              this.mensagemEdicao = 'Erro ao remover a foto.';
            }
          });

        } else {
          this.atualizarPerfil();
        }
      },
      error: () => {
        this.mensagemEdicao = 'Erro ao salvar as alterações.';
      }
    });
  }

  atualizarPerfil(): void {
    this.userService.getMe().subscribe({
      next: (resposta) => {
        this.usuario = resposta;
        this.modoEdicao = false;
        this.fotoSelecionada = null;
        this.previewFoto = null;
        this.removerFoto = false;
        this.mensagemEdicao = '';

        this.cdr.detectChanges();
      },
      error: () => {
        this.mensagemEdicao =
          'Alterações salvas, mas não foi possível atualizar a tela.';
      }
    });
  }

}
