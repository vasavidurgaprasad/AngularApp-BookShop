import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ICustomer } from '../../user/user.model';
import { FormsModule } from '@angular/forms';
import { CustomersService } from '../customers.service';
import { CommonModule } from '@angular/common';
import { catchError, EMPTY, Observable, tap } from 'rxjs';
import { phoneTypeValues, addressTypeValues } from '../../user/user.model';
import {RestrictedWordsValidatorDirective} from '../../validators/restricted-words-validator.directive';
import { DateValueAccessorDirective } from '../../date-value-accessor/date-value-accessor.directive';

@Component({
  selector: 'bsp-customer-edit',
  imports: [CommonModule, FormsModule, RestrictedWordsValidatorDirective, DateValueAccessorDirective],
  standalone: true,
  templateUrl: './customer-edit.component.html',
  styleUrl: './customer-edit.component.css'
})


//using  RxJS subscriber and Async pipe
// Note: This is the recommended approach for better performance and change detection
export class CustomerEditComponent implements OnInit {
  constructor(private route: ActivatedRoute) { }
  private customerService = inject(CustomersService);
  private router = inject(Router);
  
  //customer$: Observable<ICustomer> | undefined;
  customer = signal<ICustomer>({
    id: '',
    firstName: '',
    lastName: '',
    dateOfBirth: null,
    favoritesRanking: 0,
    phone: { 
      phoneNumber: '', 
      phoneType: '' 
    },
    address: {
      streetAddress: '',
      city: '',
      state: '',
      postalCode: '',
      addressType: ''
    },
    email: "",
    password: "",
    notes: ''
  });

  errorMessage = '';
  phoneTypes = phoneTypeValues;
  addressTypes = addressTypeValues;

  ngOnInit() {
    console.log('Start - ngOnInit() method');
    const customerId = this.route.snapshot.params['id'];
    console.log(customerId);
    if (!customerId) {
      return
    }
    this.customerService.getCustomer(this.route.snapshot.params['id'])
      .pipe(
        tap(() => console.log('In component ngOnInit pipe -tap')),
        catchError(err => {
          this.errorMessage = err;
          return EMPTY;
        })
      )
      .subscribe({
        next: (c) => {
          console.log('in ngOnInit() subscriber');
          console.log(c);
          if (c) {
            this.customer.set(c);
          }          
        },
        error: (err) => {
          this.errorMessage = err;
        }
      });
    console.log('End - ngOnInit() method');
  }

  saveCustomer() {
    console.log(this.customer());
    this.customerService.saveCustomer(this.customer())
      .pipe(
        tap(() => console.log('In component saveCustomer pipe -tap')),
        catchError(err => {
          this.errorMessage = err;
          return EMPTY;
        })
      )
      .subscribe({
        next: (c) => {
          console.log('Customer saved successfully');
          console.log(c);
          this.router.navigate(['/customers']);
        },
        error: (err) => {
          this.errorMessage = err;
        }
      });
  }
}



//using only RxJS subscriber
//update angular.json with zone.js refrerence also remvoe the provideZonelessChangeDetection in app.config.ts 
/* 
export class CustomerEditComponent implements OnInit {
  constructor(private route: ActivatedRoute, private cdRef: ChangeDetectorRef) { }
  private customerService = inject(CustomersService)
  customer: ICustomer = {
    id: '',
    firstName: '',
    lastName: '',
    dateOfBirth: null,
    favoritesRanking: 0,
    phone: { 
      phoneNumber: '', 
      phoneType: '' 
    },
    address: {
      streetAddress: '',
      city: '',
      state: '',
      postalCode: '',
      addressType: ''
    },
    email: "",
    password: ""
  }
  ngOnInit() {
    console.log('Start - ngOnInit() method');
    const customerId = this.route.snapshot.params['id'];
    console.log(customerId);
    if (!customerId) {
      return
    }
    this.customerService.getCustomer(customerId).subscribe((c) => {
      console.log('in ngOnInit() subcriber');
      console.log(c);
      if (c) {
        Object.assign(this.customer, c);
        this.cdRef.detectChanges();
      }
    })
    console.log('End - ngOnInit() method');
  }

  saveCustomer() {
    console.log(this.customer);
  }
}
*/
