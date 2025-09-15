import { computed, Injectable, signal} from '@angular/core';
import { IBook } from '../models/book.model';
import { ICartItem } from '../models/CartItem.model';

@Injectable({
  providedIn: 'root'
})

export class CartService {
  private cartItems = signal<IBook[]>([]);

  // constructor() { }

  get cart(){
    return this.cartItems.asReadonly;
  }

  add(book: IBook){
    //this.cart = [...this.cart, book]
    //this.cartItems.update(currentCart => [...currentCart, book])

    let cartItem = this.findCartItem(book);
    if(cartItem !== undefined){
      console.log('Already '+book.title+' added to cart.');
    }
    else{
      this.cartItems.update(currentCart => [...currentCart, book])
    }
  }

  findCartItem(book: IBook){
    return this.cartItems().find((item) => item.id === book.id);
  }

  remove(book: IBook){
    //this.cart = this.cart.filter(p => p.id != book.id);
    this.cartItems.update(currentCart => currentCart.filter(p => p.id != book.id))
  }

  
  get cartTotal() {
    return computed(() => this.cartItems().reduce((prev, cur) => {
      let discount = cur.discount && cur.discount > 0 ? 1-cur.discount : 1
      return prev + cur.price*discount;
    },0));
  }
}


/*
export class CartService {
  private cartItems = signal<ICartItem[]>([]);

  // constructor() { }

  get cart(){
    return this.cartItems.asReadonly;
  }

  add(bookToCart: IBook){
    //this.cart = [...this.cart, book]
    //this.cartItems.update(currentCart => [...currentCart, bookToCart])

    let cartItem = this.findCartItem(bookToCart);
    if(cartItem !== undefined){
      cartItem.quantity++;
    } else{
      cartItem = {book: bookToCart, quantity:1}
      this.cartItems.update(currentCart => [...currentCart, cartItem])
    }
  }
  
  findCartItem(book: IBook){
    return this.cartItems().find((item) => item.book.id === book.id);
  }

  remove(book: IBook){
    //this.cart = this.cart.filter(p => p.id != book.id);
    this.cartItems.update(currentCart => currentCart.filter(p => p.book.id != book.id))
  }

  
  get cartTotal() {
    return computed(() => Math.round(
        this.cartItems().reduce(
            (prev, cur) => {
              let discount = cur.book.discount && cur.book.discount > 0 ? 1-cur.book.discount : 1
              return prev + cur.quantity*(cur.book.price*discount);
        },0)*100
      )/100
    );
  }
}
*/
