
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { PostService, Post } from '../../services/postService';
import { LikeService } from '../../services/likeService';

@Component({
  selector: 'app-ver-post',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ver-post.html',
  styleUrl: './ver-post.scss'
})
export class VerPost implements OnInit {

  post: Post | null = null;
  carregando = true;
  erro = '';

  totalCurtidas = 0;
  curtidoPorMim = false;
  processandoCurtida = false;

  constructor(
    private route: ActivatedRoute,
    private postService: PostService,
    private likeService: LikeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      this.erro = 'Publicação inválida.';
      this.carregando = false;
      return;
    }

    this.postService.getPostById(id).subscribe({
      next: (resposta) => {
        this.post = resposta.post;
        this.carregando = false;

        this.carregarCurtidas(id);
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar publicação:', erro);
        this.erro = 'Não foi possível carregar a publicação.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  carregarCurtidas(postId: number): void {
    this.likeService.getPostLikes(postId).subscribe({
      next: (resposta) => {
        this.totalCurtidas = resposta.total;
        this.curtidoPorMim = resposta.likedByMe;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar curtidas:', erro);
      }
    });
  }

  alternarCurtida(): void {
    if (!this.post || this.processandoCurtida) return;

    this.processandoCurtida = true;

    const acao = this.curtidoPorMim
      ? this.likeService.unlikePost(this.post.id)
      : this.likeService.likePost(this.post.id);

    acao.subscribe({
      next: () => {
        this.curtidoPorMim = !this.curtidoPorMim;

        this.totalCurtidas += this.curtidoPorMim ? 1 : -1;

        this.processandoCurtida = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao atualizar curtida:', erro);
        this.processandoCurtida = false;
        this.cdr.detectChanges();
      }
    });
  }

  get dataFormatada(): string {
    if (!this.post?.createdAt) return '';

    return new Date(this.post.createdAt).toLocaleDateString('pt-BR');
  }
}
