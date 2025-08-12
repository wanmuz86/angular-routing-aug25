import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  products = [
    {
      id:1,
      name:'IPhone 16',
      price:2999
    },
     {
      id:2,
      name:'IPhone 16 Pro',
      price:3999
    },
     {
      id:3,
      name:'Macbook Pro',
      price:6999
    }
  ]

  constructor(private activatedRoute:ActivatedRoute){

  }

  ngOnInit(): void {
    const sortOrder = this.activatedRoute.snapshot.queryParamMap.get('sortOrder');
    const limit = this.activatedRoute.snapshot.queryParamMap.get('limit');
    console.log(sortOrder);
    console.log(limit)
  }
}
