import { Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { Component } from '@angular/core';
import { ProductList } from './product-list/product-list';
import { ProductdetailComponent } from './productdetail-component/productdetail-component';

export const routes: Routes = [
    {
        path:'', component: LoginComponent
    },
    {
        path:'login', component: LoginComponent
    },
    {
        path: 'productList', component: ProductList,
    },
     {
        path: 'productList/:id', component: ProductdetailComponent,
    }
];
