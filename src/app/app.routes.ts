import { Routes } from '@angular/router';
import {HomeComponent} from './pages/home/home';
import {BoutiqueComponent} from './components/boutique/boutique';
import {ProductDetailsComponent} from './components/product-details/product-details';
import { CartComponent } from './components/cart/cart';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'boutique', component: BoutiqueComponent},
  {path: 'product/:id', component: ProductDetailsComponent},
  { path: 'panier', component: CartComponent },
];
