import { Component, signal } from '@angular/core';
import { ICustomer } from '../../user/user.model';
import { CustomersService } from '../customers.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'bsp-customer-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css',
  standalone: true,
})
export class CustomerListComponent {
  //customers: ICustomer[] = [];
  customers = signal<ICustomer[]>([]);
  constructor(private customersService: CustomersService) { }

  ngOnInit() {
    this.customersService.getAllCustomers().subscribe(customers => this.customers.set(customers));
  }

  get favoriteContacts(): ICustomer[] {
    return this.customers()
      .filter(c => c.favoritesRanking && c.favoritesRanking > 0)
      .sort(this.sortByFavoriteRanking);
  }

  sortByFavoriteRanking(a: ICustomer, b: ICustomer): number {
    if (!a.favoritesRanking)
      return -1;
    if (!b.favoritesRanking)
      return 1;
    if (a.favoritesRanking < b.favoritesRanking)
      return -1;
    else if (a.favoritesRanking > b.favoritesRanking)
      return 1;

    return 0;
  }
}
