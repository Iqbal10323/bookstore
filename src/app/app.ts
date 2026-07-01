import { Component } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { BookListComponent } from './components/book-list/book-list';
import { Cart } from './components/cart/cart';

@Component({
selector: 'app-root',

imports: [
Navbar,
BookListComponent,
Cart
],

templateUrl: './app.html',

styleUrl: './app.css'
})

export class App {
}