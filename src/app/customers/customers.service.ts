import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, tap } from 'rxjs';
import { ICustomer } from '../user/user.model';
import { nanoid } from 'nanoid'
import { HttpErrorService } from '../utilities/http-error.service';

@Injectable({
  providedIn: 'root'
})
export class CustomersService {
   private customer: BehaviorSubject<ICustomer | null>;
  constructor(private http: HttpClient) {
     this.customer = new BehaviorSubject<ICustomer | null>(null);
   }
  private httpClient = inject(HttpClient); 
  private errorService = inject(HttpErrorService);
  
  getCustomer(id: string):Observable<ICustomer> {
    const bookUrl = `api/customers/${id}`;
    return this.http.get<ICustomer>(bookUrl)
      .pipe(
        tap(() => console.log('In http.get by id pipeline')),
        map(c => {
          // Convert dateOfBirth to Date object if it exists
          const dob = c.dateOfBirth ? new Date(c.dateOfBirth) : null;
          return { ...c, dateOfBirth: dob };
        }),
        catchError(err => this.handleError(err))
      );
  }

  getAllCustomers(): Observable<ICustomer[]> {
    return this.http.get<ICustomer[]>('api/customers');
  }

  saveCustomer(customer: ICustomer): Observable<ICustomer> {
    const headers = { headers: { 'Content-Type': 'application/json' } };

    if (!customer.id || customer.id === '') {
      let newCustomer: ICustomer = { ...customer, id: nanoid(5) };// Generate a new random ID with 5 characters
      return this.http.post<ICustomer>('api/customers/', newCustomer, headers)
    }
    else
      return this.http.put<ICustomer>('api/customers/', customer, headers)
  }

  private handleError(err:HttpErrorResponse) : Observable<never> {
    const formattedMessage = this.errorService.formatError(err);
    //return throwError(() => formattedMessage);
    throw formattedMessage;
  }
}
/*
export class CustomersService {
   private customer: BehaviorSubject<ICustomer | null>;
  constructor(private http: HttpClient) {
     this.customer = new BehaviorSubject<ICustomer | null>(null);
   }

  getCustomer(id: string): Observable<ICustomer | undefined> {
    return this.http.get<ICustomer>(`api/customers/${id}`)
      .pipe(map(c => { 
        console.log('In getCustomer - service method');
        console.log(c);
        const dob = c.dateOfBirth ? new Date(c.dateOfBirth) : null;
        this.customer.next({ ...c, dateOfBirth: dob });
        return { ...c, dateOfBirth: dob }
      }));
  }

  private errorService = inject(HttpErrorService);
  
  getInMemoryBookById(id: string):Observable<ICustomer> {
    const bookUrl = `api/customers/${id}`;
    return this.http.get<ICustomer>(bookUrl)
      .pipe(
        tap(() => console.log('In http.get by id pipeline')),
        map(c => {
          // Convert dateOfBirth to Date object if it exists
          const dob = c.dateOfBirth ? new Date(c.dateOfBirth) : null;
          return { ...c, dateOfBirth: dob };
        })
      );
  }

  getAllCustomers(): Observable<ICustomer[]> {
    return this.http.get<ICustomer[]>('api/customers');
  }

  saveCustomer(customer: ICustomer): Observable<ICustomer> {
    const headers = { headers: { 'Content-Type': 'application/json' } };

    if (!customer.id || customer.id === '') {
      let newCustomer: ICustomer = { ...customer, id: nanoid(5) };
      return this.http.post<ICustomer>('api/customers/', newCustomer, headers)
    }
    else
      return this.http.put<ICustomer>('api/customers/', customer, headers)
  }

  private handleError(err:HttpErrorResponse) : Observable<never> {
    const formattedMessage = this.errorService.formatError(err);
    //return throwError(() => formattedMessage);
    throw formattedMessage;
  }
}
*/
