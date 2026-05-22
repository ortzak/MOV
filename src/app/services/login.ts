import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService { 

  private readonly API = 'http://localhost:3000/usuarios';

  constructor(private http: HttpClient) { }

  isLoggedIn(): boolean {
    return localStorage.getItem('user_logged') !== null;
  }

  getUserName(): string {
    return localStorage.getItem('user_name') || '';
  }

  login(email: string, password: string): Observable<any[]> {
    const emailLimpo = email.trim().toLowerCase();
    const senhaLimpa = password.trim();
    
    return this.http.get<any[]>(this.API).pipe(
      tap(usuarios => {
        const usuarioEncontrado = usuarios.find(u => 
          u.email.trim().toLowerCase() === emailLimpo && 
          String(u.password).trim() === senhaLimpa
        );

        if (usuarioEncontrado) {
          localStorage.setItem('user_logged', 'true');
          localStorage.setItem('user_name', usuarioEncontrado.nome);
          
          usuarios.length = 0;
          usuarios.push(usuarioEncontrado);
        } else {
          usuarios.length = 0;
        }
      })
    );
  }

  cadastrar(usuario: any): Observable<any> {
    return this.http.post<any>(this.API, usuario);
  }

  logout(): void {
    localStorage.removeItem('user_logged');
    localStorage.removeItem('user_name');
  }
}