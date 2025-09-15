import { Component, OnInit, Signal } from '@angular/core';
import { CartItemComponent } from "../cart-item/cart-item.component";
import { IBook } from '../../../models/book.model';
import  allBooks from '../../../books.json'
import { CartService } from '../../../services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'bsp-cart',
  imports: [CurrencyPipe, CartItemComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  cartItems!:Signal<IBook[]>;// =[allBooks[2], allBooks[3]]
  //cartItems = signal<IBook[]>([]);

  constructor(private cartService: CartService){
    
  }

  ngOnInit(): void {
    this.cartItems = this.cartService.cart();
  }
  
  get cartTotal(){
    return this.cartService.cartTotal();
  }
    
}
