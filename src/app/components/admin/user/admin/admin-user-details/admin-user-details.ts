import {Component, inject, input, model, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {User} from '../../../../../models/user';
import {UserAdminService} from '../../../../../services/user-admin-service';
import {AdminProductDetailsFormComponent} from '../../../product/admin-product-details-form/admin-product-details-form';
import {AdminUserDetailsFormComponent} from '../admin-user-details-form/admin-user-details-form';

@Component({
  selector: 'app-admin-user-details',
  imports: [
    AdminProductDetailsFormComponent,
    AdminUserDetailsFormComponent
  ],
  templateUrl: './admin-user-details.html',
  styleUrl: './admin-user-details.css',
})
export class AdminUserDetailsComponent implements OnInit {
  user = model.required<User>();
  id = input.required<number>();
  router = inject(Router);

  ps = inject(UserAdminService)

  ngOnInit() {
    console.log("toto")
    this.ps.findById(this.id()).subscribe(user => {
      console.log("Utilisateur chargé :", user);
      this.user.set(user);
    })
  }

  update() {
    this.ps.update(this.user(), this.id()).subscribe({
      next: res => {
        console.log("Utilisateur mis à jour :", res);
        this.router.navigateByUrl('/admin/user');
      },
      error: err => {
        console.error("Erreur lors de la mise à jour de l'utilisateur :", err);
      }
    })
  }

  cancel() {
    this.router.navigateByUrl('/admin/user');
  }
}
