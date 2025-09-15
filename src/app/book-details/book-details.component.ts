import { Component, signal, input } from '@angular/core';
import { IBook } from '../models/book.model';
import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'bsp-book-details',
  imports: [CurrencyPipe, NgClass, NgStyle],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.css'
})
export class BookDetailsComponent {
  bookDetails = input.required<IBook>();
  
  constructor(private cartService: CartService){}
  availableInventory = signal(3);
  /*constructor(){
    this.book = {
      id:2,
      description:'An intimate portrait of the beloved actor and his remarkable life on and off screen.',
      title:'Jimmy Stewart: A Biography',
      category:'Biographies',
      price:14.55,
      discount:0.2,
      imageName:'JimmyStewart-ABiography.jpg'
    }
  }*/

  getImageUrl(book: IBook){
    return '/images/books-covers/'+ book.coverImage;
  }

  addToCart(event: MouseEvent){
    setTimeout(() => {
      this.availableInventory.update((p) => p-1);
    }, 200);
    //book.title +='(Added to cart)';
    this.cartService.add(this.bookDetails())
    //console.log(event);
  }

  getPriceClasses() {
    return {strikethrough: this.bookDetails().discount > 0}
  }
}
