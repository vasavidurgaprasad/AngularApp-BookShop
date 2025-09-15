import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../services/user.service';
import { IUser } from '../../../user/user.model';

@Component({
  selector: 'bsp-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css'
})
export class SiteHeaderComponent implements OnInit{

  user: IUser | null = null;
  private userService = inject(UserService);
  showSingOutMenu: boolean = false;

  ngOnInit() {
    this.userService.getUser().subscribe({
      next: (user) => {this.user = user}
    })
  }

  toggleSignOutMenu() {
    this.showSingOutMenu = !this.showSingOutMenu;
  }

  signOut() {
    this.userService.signOut();
    this.showSingOutMenu = false;
  }
}
