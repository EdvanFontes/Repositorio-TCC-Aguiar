
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Post {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  username: string;
  profilePhoto: string | null;
  image: string;
  caption: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private readonly apiUrl = 'http://localhost:3000/api/posts';

  constructor(private http: HttpClient) {}

  createPost(data: FormData): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  listPosts(): Observable<{ posts: Post[] }> {
    return this.http.get<{ posts: Post[] }>(this.apiUrl);
  }

  getPostById(id: number): Observable<{ post: Post }> {
    return this.http.get<{ post: Post }>(`${this.apiUrl}/${id}`);
  }

}
