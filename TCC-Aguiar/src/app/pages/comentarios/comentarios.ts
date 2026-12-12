
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommentService, Comment } from '../../services/commentService';

@Component({
  selector: 'app-comentarios',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './comentarios.html',
  styleUrl: './comentarios.scss'
})
export class Comentarios implements OnInit {

  comentarios: Comment[] = [];
  carregando = true;
  erro = '';

  postId = 0;

  constructor(
    private route: ActivatedRoute,
    private commentService: CommentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.postId = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isSafeInteger(this.postId) || this.postId <= 0) {
      this.erro = 'Publicação inválida.';
      this.carregando = false;
      return;
    }

    this.carregarComentarios();
  }

  carregarComentarios(): void {
    this.commentService.getPostComments(this.postId).subscribe({
      next: (resposta) => {
        this.comentarios = resposta.comments;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar comentários:', erro);
        this.erro = 'Não foi possível carregar os comentários.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
