import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { IUserCredentials } from '../user.model';

@Component({
  selector: 'bsp-sign-in',
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css'
})
export class SignInComponent {

  credentials: IUserCredentials = {email: '', password: ''};
  private userService = inject(UserService);
  private router = inject(Router);
  singInError: boolean = false;

  singIn() {
    this.userService.signIn(this.credentials).subscribe({
      next: () => this.router.navigate(['/catalog']),
      error: () => (this.singInError = true)
    });
  }

}
