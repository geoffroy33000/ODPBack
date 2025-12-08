import { Component, inject } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  username: string = "";
  password: string = "";
  user: User = {username: this.username, password: this.password}
  message: string = ""
  router = inject(Router)
  seConnecter(){
    if(this.username && this.password){
      localStorage.setItem("user", JSON.stringify(this.user))
      this.router.navigateByUrl('/');
    } else {
      this.message = "Vous n'êtes pas connu de nos services, inscrivez-vous!"
    }
  }
}
