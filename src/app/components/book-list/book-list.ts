import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-book-list',
standalone:true,
imports:[
CommonModule
],
templateUrl:'./book-list.html',
styleUrls:['./book-list.css']
})

export class BookListComponent{

books=[

{
title:'The Complete Reference of HTML',
author:'Thomas A Powell',
price:1068,
category:'Web development',
available:true
},

{
title:'CSS Basic Fundamentals Guide for Beginners',
author:'M G Martin',
price:1258,
category:'Web Development',
available:true
},

{
title:'HTML and CSS Book: HTML & CSS Beginner’s to Advance Complete Guide',
author:'Kailash chandra Upadhyay',
price:1899,
category:'Frontend Development',
available:true
},
{
title:'JavaScript All-in-One',
author:'Chris Minnick',
price:899,
category:'Frontend Development',
available:true
}

];

cart:any[]=[];

addToCart(book:any){
this.cart.push(book);

alert(
book.title+
' Added To Cart'
);
}

}