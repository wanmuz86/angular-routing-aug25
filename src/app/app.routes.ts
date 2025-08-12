import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { ProductList } from './product-list/product-list';
import { PageNotFound } from './page-not-found/page-not-found';
import { Cart } from './cart/cart';

export const routes: Routes = [

    {
        path:"about-us",
        component:AboutUs
    },
    {
        path:"contact",
        component:Contact
    },
    {
        path:"products/:id",
        component:Product
    },
    {
        path:"cart",
        component:Cart
    },
    {
        path:"",
        component:ProductList
    },
    {
        path:"**",
        component:PageNotFound
    }
];
