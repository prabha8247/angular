import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { IProduct, ViewMode } from '../model/IProduct';
import { DataViewModule } from 'primeng/dataview';
import { SelectButton } from 'primeng/selectbutton';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [DataViewModule, SelectButton, CommonModule, FormsModule, ButtonModule, InputNumberModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit{

  mProductList = signal<IProduct[]>([]);
  mLayout = signal<ViewMode>('list');
  mViewMode = ['list','grid'];
  mProductCount: number = 0;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get('https://dummyjson.com/products').pipe(catchError((err) => {
      return of(`I caught: ${err}`);
    },
  ),
  map((data: any) => data.products)
).subscribe((res: any) => {console.log(res),this.mProductList.set(res)});
  }

  moveDetailPage(data:IProduct) {
    console.log(data);
    this.router.navigate(['/productList',data.id])
  }

}
