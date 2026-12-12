
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Comment {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  username: string;
  profilePhoto: string | null;
  content: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class CommentService {

  private readonly apiUrl = 'http://localhost:3000/api/comments';

  constructor(private http: HttpClient) {}

  getPostComments(postId: number): Observable<{ comments: Comment[] }> {
    return this.http.get<{ comments: Comment[] }>(
      `${this.apiUrl}/${postId}`
    );
  }

  createComment(postId: number, content: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/${postId}`,
      { content }
    );
  }
}
