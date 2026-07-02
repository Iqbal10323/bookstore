import { Component } from '@angular/core';
import { BookListComponent } from '../../components/book-list/book-list';
import { Cart } from '../../components/cart/cart';

@Component({
  selector: 'app-home',
  standalone : true,
  imports: [
    BookListComponent,
    Cart
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}
