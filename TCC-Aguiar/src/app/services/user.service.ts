
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly apiUrl = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) {}

  // Busca os dados do usuário autenticado.
  getMe(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/me`);
  }

  // Pesquisa usuários pelo username.
searchUsers(username: string): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/search`, {
    params: { username }
  });
}


  // Pesquisa usuários e publicações pelo mesmo termo.
  searchAll(query: string): Observable<any> {
    return this.http.get<any>('http://localhost:3000/api/search', {
      params: { q: query }
    });
  }


  // Busca o perfil de outro usuário pelo ID.
  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }


  // Atualiza os dados do próprio perfil.
  updateMe(dados: {
    username?: string;
    bio?: string;
    neurodivergent?: boolean;
  }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/me`, dados);
  }

  // Envia ou substitui a foto de perfil.
  uploadProfilePhoto(foto: File): Observable<any> {
    const formData = new FormData();
    formData.append('photo', foto);

    return this.http.post<any>(`${this.apiUrl}/me/photo`, formData);
  }

  // Remove a foto de perfil.
  deleteProfilePhoto(): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/me/photo`);
  }

}
