
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/postService';

@Component({
  selector: 'app-criar-post',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './criar-post.html',
  styleUrl: './criar-post.scss'
})
export class CriarPost {

  imagemSelecionada: File | null = null;
  urlImagem: string | null = null;

  legenda = '';
  enviando = false;
  mensagemErro = '';

  constructor(
    private postService: PostService,
    private router: Router
  ) {}

  selecionarImagem(event: Event): void {
    const input = event.target as HTMLInputElement;
    const arquivo = input.files?.[0];

    if (!arquivo) return;

    this.imagemSelecionada = arquivo;
    this.urlImagem = URL.createObjectURL(arquivo);
    this.mensagemErro = '';
  }

  publicar(): void {
    if (!this.imagemSelecionada) {
      this.mensagemErro = 'Selecione uma imagem.';
      return;
    }

    if (!this.legenda.trim()) {
      this.mensagemErro = 'Escreva uma legenda.';
      return;
    }

    if (this.legenda.length > 40) {
      this.mensagemErro = 'A legenda deve ter até 40 caracteres.';
      return;
    }

    const dados = new FormData();

    dados.append('photo', this.imagemSelecionada);
    dados.append('caption', this.legenda.trim());

    this.enviando = true;
    this.mensagemErro = '';

    this.postService.createPost(dados).subscribe({
      next: () => {
        this.router.navigate(['/posts']);
      },
      error: (erro) => {
        this.mensagemErro =
          erro.error?.message || 'Não foi possível criar a publicação.';

        this.enviando = false;
      }
    });
  }

}
