import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { LoginService } from '../../services/login';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent implements OnInit {
  isModalOpen = false;
  isLoginMode = true;

  user = { email: '', password: '' };
  newUser = { nome: '', email: '', password: '' };

  constructor(
    private loginService: LoginService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {}

  get isLoggedIn(): boolean {
    return this.loginService.isLoggedIn();
  }

  get userName(): string {
    return this.loginService.getUserName();
  }

  toggleModal() {
    this.isModalOpen = !this.isModalOpen;
    this.user = { email: '', password: '' };
    this.newUser = { nome: '', email: '', password: '' };
    this.cdr.detectChanges();
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.cdr.detectChanges();
  }

  login() {
    if (!this.user.email || !this.user.password) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    this.loginService.login(this.user.email, this.user.password).subscribe((usuarios: any[]) => {
      if (usuarios.length > 0) {
        this.isModalOpen = false; 
        this.cdr.detectChanges(); 
        
        setTimeout(() => {
          alert('Login efetuado com sucesso!');
          this.router.navigate(['/home']);
        }, 100);
      } else {
        alert('Usuário ou senha incorretos!');
      }
    });
  }

  cadastrar() {
    if (!this.newUser.nome || !this.newUser.email || !this.newUser.password) {
      alert('Por favor, preencha todos os campos do cadastro!');
      return;
    }

    this.loginService.cadastrar(this.newUser).subscribe(() => {
      alert('Conta criada com sucesso! Faça login para acessar.');
      this.isLoginMode = true; 
      this.user.email = this.newUser.email; 
      this.newUser = { nome: '', email: '', password: '' }; 
      this.cdr.detectChanges();
    });
  }

  logout() {
    this.loginService.logout();
    this.router.navigate(['/home']);
    this.cdr.detectChanges();
  }
}