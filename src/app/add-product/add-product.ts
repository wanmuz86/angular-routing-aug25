import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../services/product';
@Component({
  selector: 'app-add-product',
  imports: [FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {
  // You can also create it as an object {'name', 'description','price', 'quantity'}

  name:string = ''
  description:string = ''
  price:number = 0
  quantity:number = 0;

  constructor(private productService:Product){

  }

  addProductPressed(){
    this.productService.addProduct(this.name,this.description, this.price, this.quantity)
    .subscribe({
      next: (data)=> alert(`Product  ${data.id} succesfully added`),
      error: (err)=> console.log(err)
    })
  }

}
