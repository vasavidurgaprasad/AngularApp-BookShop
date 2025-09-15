import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CatalogComponent } from './catalog/catalog.component';
import { SiteHeaderComponent } from "./core/components/site-header/site-header.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CatalogComponent, SiteHeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
})
export class App {
  protected title = 'book-shop';
}
