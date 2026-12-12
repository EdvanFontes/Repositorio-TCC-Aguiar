
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from './postService';

export interface PostLikes {
  total: number;
  likes: {
    id: number;
    firstName: string;
    lastName: string;
    username: string;
    profilePhoto: string | null;
  }[];
  likedByMe: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LikeService {

  private readonly apiUrl = 'http://localhost:3000/api/likes';

  constructor(private http: HttpClient) {}

  // Consultar curtidas de uma publicação.
  getPostLikes(postId: number): Observable<PostLikes> {
    return this.http.get<PostLikes>(`${this.apiUrl}/${postId}`);
  }

  // Curtir uma publicação.
  likePost(postId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${postId}`, {});
  }

  // Remover a própria curtida.
  unlikePost(postId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${postId}`);
  }

  // Listar publicações curtidas pelo usuário autenticado.
  getMyLikedPosts(): Observable<{ posts: Post[] }> {
    return this.http.get<{ posts: Post[] }>(`${this.apiUrl}/me`);
  }

}
