import { Component, inject, input, signal } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from './service';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  user: User = { pseudo: '', password: '' };
  message: string = '';
  isConnected: boolean = false;
  router = inject(Router);
  authService = inject(AuthService);
  seConnecter() {
    this.authService.findByPseudoAndPassword(this.user).subscribe({
      next: (value) => {
        this.isConnected = true;
        localStorage.setItem('user', JSON.stringify(this.user));
        localStorage.setItem('token', JSON.stringify(value));
        this.router.navigateByUrl('/');
      },
      error: (error) => {
        console.log(error);
        this.message = "Vous n'êtes pas connu de nos services, inscrivez-vous!";
      },
    });
  }
}
