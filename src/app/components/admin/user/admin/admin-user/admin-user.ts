import {Component, inject, OnInit, signal} from '@angular/core';
import {User} from '../../../../../models/user';
import {UserAdminService} from '../../../../../services/user-admin-service';
import {AdminUserDetailsFormComponent} from '../admin-user-details-form/admin-user-details-form';
import {RouterLink} from '@angular/router';
import {UserService} from '../../../../../connect/user-service';

@Component({
  selector: 'app-admin-user',
  imports: [
    AdminUserDetailsFormComponent,
    RouterLink
  ],
  templateUrl: './admin-user.html',
  styleUrl: './admin-user.css',
})
export class AdminUserComponent implements OnInit {

  isCreating: boolean = false;

  users = signal<User[]>([])
  user = signal<User>({
    pseudo: '',
    password: '',
    lastName: '',
    firstName: '',
    email: '',
    adressDetails: '',
    city: '',
    postalCode: '',
  });

  erreur = signal<string | null>(null);

  us = inject(UserAdminService)
  usAuth = inject(UserService)

  ngOnInit() {
    this.us.findAll().subscribe({
      next: res => {
        this.users.set(res)

      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors du chargement des utilisateurs ");
      }
    })
  }

  create() {
    this.isCreating = true;
  }

  save(user: User) {
    this.usAuth.save(user).subscribe({
      next: u => {
        this.users.set([...this.users(), u])
        this.isCreating = false;
      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors de la sauvegarde de l'utilisateur ");
      }
    })
  }

  cancel() {
    this.isCreating = false;
  }

  delete(id: number | undefined = 0) {
    this.us.remove(id).subscribe({
      next: () => {
        this.users.set(this.users().filter(u => u.id !== id))
      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors de la suppression de l'utilisateur ");
      }
    })
  }

}
