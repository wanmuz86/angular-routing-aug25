import { Injectable } from '@angular/core';
// Import HttpClient service
import { HttpClient } from '@angular/common/http';
import { ProductDTO } from '../models/product-dto';

@Injectable({
  providedIn: 'root'
})
export class Product {

  constructor(private httpClient:HttpClient){

  }

  getAllProducts(){
    // inside <> is the data type received from the server
    return this.httpClient.get<ProductDTO[]>("https://ecommerce-api-demo-tvuj.onrender.com/api/products");
  }

  getProductById(id:number){
    // Homework for practice your API creation - create this API and deploy
    
    // git add . 
    // git commit -m "add GET by ID"
    // git push origin master

 //   return this.httpClient.get<ProductDTO>(`https://ecommerce-api-demo-tvuj.onrender.com/api/products/${id}`);
 
  // Temporary API before we do the get by ID
  return this.httpClient.get<any>(`https://fakestoreapi.com/products/${id}`);
  
}

  addProduct(name:string, description:string, price:number, quantity:number){
    const data = {
      "name":name,
      "description":description,
      "price":price,
      "quantity":quantity
    }
 
    return this.httpClient.post<ProductDTO>(
      'https://ecommerce-api-demo-tvuj.onrender.com/api/products?categoryId=1&tagIds=1,2', 
      data,
      {
        headers: 
        {"Content-Type":"application/json"}
    }
     
    )

  }

  
}
