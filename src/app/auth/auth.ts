import { Component, inject, input, signal } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';
import { FormsModule  } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  user: User = {pseudo: '', password: ''}
  message: string = ""
  router = inject(Router)
  seConnecter(){
    if(this.user){
      localStorage.setItem("user", JSON.stringify(this.user))
      this.router.navigateByUrl('/');
    } else {
      this.message = "Vous n'êtes pas connu de nos services, inscrivez-vous!"
    }
  }
}
