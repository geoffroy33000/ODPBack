import { Component, inject } from '@angular/core';
import { email } from '@angular/forms/signals';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inscription',
  imports: [FormsModule],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class InscriptionComponent {
  user: User = {
    pseudo: '',
    password: '',
    lastName: '',
    firstName: '',
    email: '',
    adressDetails: '',
  };
  userService = inject(UserService);
  router = inject(Router);
  inscrire() {
    this.userService.save(this.user).subscribe({
      complete: () => this.router.navigateByUrl('/connexion'),
      error: (error) => console.log(error),
    });
  }
}
