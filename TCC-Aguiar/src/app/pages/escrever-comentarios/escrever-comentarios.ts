
import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommentService } from '../../services/commentService';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-escrever-comentarios',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './escrever-comentarios.html',
  styleUrl: './escrever-comentarios.scss'
})
export class EscreverComentarios {

  postId = 0;
  conteudo = '';
  enviando = false;
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private commentService: CommentService,
    private cdr: ChangeDetectorRef
  ) {
    this.postId = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isSafeInteger(this.postId) || this.postId <= 0) {
      this.erro = 'Publicação inválida.';
    }
  }

  publicarComentario(): void {
    const texto = this.conteudo.trim();

    if (!texto || this.enviando || this.postId <= 0) {
      return;
    }

    if (texto.length > 300) {
      this.erro = 'O comentário deve ter no máximo 300 caracteres.';
      return;
    }

    this.enviando = true;
    this.erro = '';

    this.commentService.createComment(this.postId, texto).subscribe({
      next: () => {
        this.router.navigate(['/comentarios', this.postId]);
      },
      error: (erro) => {
        console.error('Erro ao publicar comentário:', erro);
        this.erro = 'Não foi possível publicar seu comentário.';
        this.enviando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
