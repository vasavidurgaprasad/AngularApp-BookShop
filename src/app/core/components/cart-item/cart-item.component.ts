import { Component, input } from '@angular/core';
import { IBook } from '../../../models/book.model';
import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'bsp-cart-item',
  imports: [CurrencyPipe, NgClass, NgStyle],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
  bookDetails = input.required<IBook>();

  constructor(private cartService: CartService){}

  removeFromCart(){
    this.cartService.remove(this.bookDetails());
  }

  getImageUrl(book: IBook){
    return '/images/books-covers/'+ book.coverImage;
  }
}
