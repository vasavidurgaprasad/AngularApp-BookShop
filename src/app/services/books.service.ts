import { inject, Injectable } from '@angular/core';
import { IBook } from '../models/book.model';
import  allBooks from '../books.json'
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, Subject, tap, throwError } from 'rxjs';
import { HttpErrorService } from '../utilities/http-error.service';

@Injectable({
  providedIn: 'root'
})
//using Declarative approach
export class BooksService {

  //use inject function instead of constructor for httpClinet dependency
  private httpClient = inject(HttpClient);
  private errorService = inject(HttpErrorService);

  private booksUrl = 'api/books'
  //private books: Subject<IBook[]> = new Subject();

  readonly books$ = this.httpClient.get<IBook[]>(this.booksUrl)
      .pipe(
        tap(() => console.log('In http.get pipleine')),
        catchError(err => this.handleError(err))
      );

  getInMemoryBookById(id: number):Observable<IBook> {
    const bookUrl = this.booksUrl + '/' +id;
    return this.httpClient.get<IBook>(bookUrl)
      .pipe(
        tap(() => console.log('In http.get by id pipeline'))
      );
  }

  addBook(book: IBook){
    this.httpClient.post('api/book', book).subscribe(() =>{
      console.log
    })
  }

  private handleError(err:HttpErrorResponse) : Observable<never> {
    const formattedMessage = this.errorService.formatError(err);
    //return throwError(() => formattedMessage);
    throw formattedMessage;
  }
}
/*
export class BooksService {

  constructor() { }
  //use inject function instead of constructor for httpClinet dependency
  private httpClient = inject(HttpClient);
  private errorService = inject(HttpErrorService);

  private booksUrl = 'api/books'
  //private books: Subject<IBook[]> = new Subject();


  getBooks() : IBook[]{
    return allBooks;
  }
  
  getInMemoryBooks(): Observable<IBook[]>{
    return this.httpClient.get<IBook[]>(this.booksUrl)
      .pipe(
        tap(() => console.log('In http.get pipleine')),
        catchError(err => this.handleError(err))
      );

  }

  getInMemoryBookById(id: number):Observable<IBook> {
    const bookUrl = this.booksUrl + '/' +id;
    return this.httpClient.get<IBook>(bookUrl)
      .pipe(
        tap(() => console.log('In http.get by id pipeline'))
      );
  }

  addBook(book: IBook){
    this.httpClient.post('api/book', book).subscribe(() =>{
      console.log
    })
  }

  private handleError(err:HttpErrorResponse) : Observable<never> {
    const formattedMessage = this.errorService.formatError(err);
    //return throwError(() => formattedMessage);
    throw formattedMessage;
  }
}
*/