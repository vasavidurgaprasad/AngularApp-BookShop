import { Routes, RouterModule } from '@angular/router';
import { CatalogComponent } from './catalog/catalog.component';
import { CartComponent } from './core/components/cart/cart.component';
import { SignInComponent } from './user/sign-in/sign-in.component';
import { CustomerEditComponent } from './customers/customer-edit/customer-edit.component';
import { CustomerListComponent } from './customers/customer-list/customer-list.component';

export const routes: Routes = [
    {path: '', redirectTo: '/catalog', pathMatch: 'full'},
    {path: 'catalog', component: CatalogComponent},
    {path: 'cart',  loadComponent: () => import('./core/components/cart/cart.component').then(c => c.CartComponent)},
    {path: 'sign-in', component: SignInComponent},
    {
    path: 'customers',
    component: CustomerListComponent,
    title: 'Customers'
  },
  {
    path: 'customers/edit/:id',
    component: CustomerEditComponent,
    title: 'Customers - Edit'
  },
  {
    path: 'customers/edit',
    component: CustomerEditComponent,
    title: 'Customers - Edit'
  },
];
