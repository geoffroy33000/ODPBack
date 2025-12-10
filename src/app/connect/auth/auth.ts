import { Component, inject } from '@angular/core';
import { User } from '../../models/user';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../user-service';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  user: User = { pseudo: '', password: '' };
  message: string = '';
  isConnected: boolean = false;
  router = inject(Router);
  userService = inject(UserService);
  seConnecter() {
    this.userService.findByPseudoAndPassword(this.user).subscribe({
      next: (token) => {
        localStorage.setItem('user', JSON.stringify(this.user));
        localStorage.setItem('token', JSON.stringify(token));
        this.isConnected = true;
        this.router.navigateByUrl('/');
      },
      error: (error) => {
        console.log(error);
        this.message = "Vous n'êtes pas connu de nos services, inscrivez-vous!";
      },
    });
  }
}
