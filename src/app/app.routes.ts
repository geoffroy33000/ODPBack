import { Routes } from '@angular/router';
import {HomeComponent} from './pages/home/home';
import {BoutiqueComponent} from './components/boutique/boutique';
import {ProductDetailsComponent} from './components/product-details/product-details';
import {AdminComponent} from './pages/admin/admin';
import {AdminProductComponent} from './components/admin-product/admin-product';
import {AdminCategoryComponent} from './components/admin-category/admin-category';
import {AdminProductDetailsComponent} from './components/admin-product-details/admin-product-details';
import { CartComponent } from './components/cart/cart';
import { AuthComponent } from './connect/auth/auth';
import { InscriptionComponent } from './connect/inscription/inscription';
import { authGuard } from './connect/auth/auth-guard';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'boutique', component: BoutiqueComponent, canActivate: [authGuard]},
  {path: 'product/:id', component: ProductDetailsComponent, canActivate: [authGuard]},
  {path: 'admin',component:AdminComponent, children: [
      { path: '', redirectTo: 'produits', pathMatch: 'full' }, // <- redirection ajoutée
      {path: 'produits', component: AdminProductComponent},
      {path: 'produit/:id', component: AdminProductDetailsComponent},
      {path: 'category', component: AdminCategoryComponent},
    ], canActivate: [authGuard]},
  { path: 'panier', component: CartComponent, canActivate: [authGuard] },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'connexion', component: AuthComponent },
];
