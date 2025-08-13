import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { ProductList } from './product-list/product-list';
import { PageNotFound } from './page-not-found/page-not-found';
import { Cart } from './cart/cart';
import { AddProduct } from './add-product/add-product';
import { authGuard } from './auth-guard';
import { checkoutGuard } from './checkout-guard';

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
        component:Cart,
        canDeactivate:[checkoutGuard]
    },
    {
        path:"add-product",
        component:AddProduct,
        canActivate:[authGuard]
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
