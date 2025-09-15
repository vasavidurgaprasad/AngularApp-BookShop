import { Component, inject, OnDestroy, OnInit, Signal, signal } from '@angular/core';
import { BookDetailsComponent } from "../book-details/book-details.component";
//import  allBooks from '../books.json'
import { BooksService } from '../services/books.service';
import { IBook } from '../models/book.model';
import { catchError, EMPTY, Observable, Subscription, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { BooksSignalService } from '../services/books-signal.service';

@Component({
  selector: 'bsp-catalog',
  imports: [AsyncPipe, BookDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})

//Declarative Approach1 - Using Observables and Async pipe
export class CatalogComponent { //implements OnInit, OnDestroy 
  books: IBook[] = [];
  errorMessage = '';
  private booksService = inject(BooksService);
  readonly books$ = this.booksService.books$
    .pipe(
      tap(() => console.log('In component pipeline')),
      catchError(err => {
        this.errorMessage = err;
        return EMPTY;
      })
    )

  
}

//Approach2 - Using Observables and Async pipe
/*
export class CatalogComponent  {//implements OnDestroy
  //books = allBooks;
  //books!: IBook[];
  //books: IBook[] = [];
  private booksService = inject(BooksService);

  books: Observable<IBook[]> = this.booksService.getInMemoryBooks()

}
*/

//using singlas
/*
export class CatalogComponent implements OnInit {
  //books = allBooks;
  books!: Signal<IBook[]>;

  private booksSignalService = inject(BooksSignalService);

  ngOnInit(): void {
    this.books = this.booksSignalService.getBooks();
  } 

}
*/



//Using obserbables and without async pipe, the subscribe code is not working so used a signal variable
/*
export class CatalogComponent implements OnInit, OnDestroy {
  books: IBook[] = [];
  // books = signal<IBook[]>([]);
  errorMessage = '';
  sub!: Subscription

  //use inject function instead of constructor for dependency injection
  //constructor(private booksService: BooksService){}
  private booksService = inject(BooksService);

  ngOnInit(): void{
    //this.books = this.booksService.getBooks();
    this.sub = this.booksService.getInMemoryBooks()
    .pipe(
      tap(() => console.log('In component pipeline')),
      catchError(err => {
        this.errorMessage = err;
        return EMPTY;
      })
    )
    .subscribe(bs => {
      this.books = bs
      //this.books.set(bs);
      console.log(this.books);
    });/*
    .subscribe({
      next: bs => {
      this.books = bs
      //this.books.set(bs);
      console.log(this.books);
      },
      error: err => this.errorMessage = err
    });
    console.log('NgOnInit() completed');
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
*/
