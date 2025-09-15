import { httpResource, HttpResourceRef } from '@angular/common/http';
import { computed, Injectable } from '@angular/core';
import { IBook } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BooksSignalService {

  // constructor() { }
  private resource: HttpResourceRef<IBook[] | undefined> = httpResource(() => '/api/books');

  getBooks(){
    return computed(() => this.resource.value() ?? [])
  }
}
