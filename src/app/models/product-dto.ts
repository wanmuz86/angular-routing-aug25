export interface ProductDTO {

    id:number;
    name:string;
    description:string;
    price:number;
    quantity:number;
    tags:any[]; // Do another DTO for tag - Homework for best practice
}
