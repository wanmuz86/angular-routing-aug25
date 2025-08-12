import { Component, OnInit } from '@angular/core';
// We retrive the parameter from ActivatedRoute Service
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product implements OnInit{
  id:number = 0;

  constructor(private activatedRoute:ActivatedRoute){

  }

  ngOnInit(): void {
    // this.activatedRoute.snapshot.paramMap.get('id') - Retrieve the path variable id
    // parseInt transform String to Number
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get('id') || "0") 
  }
}
