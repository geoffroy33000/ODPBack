import { Routes } from '@angular/router';
import { AuthComponent } from './connect/auth/auth';
import { InscriptionComponent } from './connect/inscription/inscription';

export const routes: Routes = [
  { path: 'connexion', component: AuthComponent },
  { path: 'inscription', component: InscriptionComponent },
];
