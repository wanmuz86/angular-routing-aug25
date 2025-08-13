import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ProductDTO } from '../models/product-dto';
// Dependency Injection on the service
import { Product } from '../services/product';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  products : ProductDTO[] = [

  ]

  constructor(private activatedRoute:ActivatedRoute, private productService:Product){

  }

  ngOnInit(): void {
    const sortOrder = this.activatedRoute.snapshot.queryParamMap.get('sortOrder');
    const limit = this.activatedRoute.snapshot.queryParamMap.get('limit');
    console.log(sortOrder);
    console.log(limit)

    this.productService.getAllProducts().subscribe(
      {
        next: (data)=> this.products = data, // If everything is successful, add the data to the variable this.products
        error: (err)=> console.log(err) // if there is an error, show the error in console
      }
    )
  }
}
