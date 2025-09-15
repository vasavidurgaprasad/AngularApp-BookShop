import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { IUser, IUserCredentials } from '../user/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private user: BehaviorSubject<IUser | null>;

  constructor(private http: HttpClient) {
    this.user = new BehaviorSubject<IUser | null>(null);
  }

  getUser(): Observable<IUser | null> {
    return this.user;
  }

  signIn(credentials: IUserCredentials): Observable<IUser> {
    return this.http
      //.post<IUser>('/api/sign-in', credentials)
      .get<IUser>('/api/users/12345')
      .pipe(map((user: IUser) => {
        console.log(user);
        this.user.next(user);
        return user;
      }));
  }

  signOut() {
    this.user.next(null);
  }

}
