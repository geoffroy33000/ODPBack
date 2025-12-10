import { Component, inject, signal } from '@angular/core';
import { User } from '../../models/user';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../user-service';
import { LoginLogoutService } from '../../services/login-logout';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  user: User = { pseudo: '', password: '' };
  message=signal<string>("");
  router = inject(Router);
  userService = inject(UserService);
  logService = inject(LoginLogoutService);
  seConnecter() {
    this.userService.findByPseudoAndPassword(this.user).subscribe({
      next: (token) => {
        localStorage.setItem('user', JSON.stringify(this.user));
        localStorage.setItem('token', JSON.stringify(token));
        this.logService.isConnected(true);
        this.router.navigateByUrl('/');
      },
      error: (error) => {
        console.log(error);
        this.message.set("Vous n'êtes pas connu de nos services, inscrivez-vous!");
      },
    });
  }
}
