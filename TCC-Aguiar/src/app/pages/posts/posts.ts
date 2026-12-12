
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { RouterLink } from '@angular/router';
import { PostService, Post } from '../../services/postService';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [Sidebar, FaixaInferior, RouterLink],
  templateUrl: './posts.html',
  styleUrl: './posts.scss',
})
export class Posts implements OnInit {

  posts: Post[] = [];
  carregando = true;
  mensagemErro = '';

  constructor(
    private postService: PostService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarPosts();
  }

  carregarPosts(): void {
    this.postService.listPosts().subscribe({
      next: (resposta) => {
        this.posts = resposta.posts ?? [];
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar publicações:', erro);
        this.mensagemErro = 'Não foi possível carregar as publicações.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

}
