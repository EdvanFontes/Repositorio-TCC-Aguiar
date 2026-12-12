
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { LikeService } from '../../services/likeService';
import { Post } from '../../services/postService';

@Component({
  selector: 'app-curtidas',
  standalone: true,
  imports: [Sidebar, FaixaInferior, RouterLink],
  templateUrl: './curtidas.html',
  styleUrl: './curtidas.scss'
})
export class Curtidas implements OnInit {

  posts: Post[] = [];
  carregando = true;
  erro = '';

  constructor(
    private likeService: LikeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.likeService.getMyLikedPosts().subscribe({
      next: (resposta) => {
        this.posts = resposta.posts;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar publicações curtidas:', erro);
        this.erro = 'Não foi possível carregar suas publicações curtidas.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
