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
    // arr = [1, 1, 1, 1, 2, 3, 4, 5, 4, 3, 2, 1];


  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get('https://dummyjson.com/products').pipe(catchError((err) => {
      return of(`I caught: ${err}`);
    },
  ),
  map((data: any) => data.products)
).subscribe((res: any) => {console.log(res),this.mProductList.set(res)});

// this.findDuplicateValues();
  }

  moveDetailPage(data:IProduct) {
    console.log(data);
    this.router.navigate(['/productList',data.id])
  }

  // findDuplicateValues() {
  //   let mapData = new Map();
  //   for (let i = 0; i < this.arr.length; i++) {
  //     // console.log(
  //     //   mapData.get(this.arr[i]),
  //     //   i,
  //     //   mapData.get(this.arr[i]) == undefined,
  //     //   mapData.get(this.arr[i])
  //     // );
  //     if (
  //       ![...mapData].find(([k, v]) => k == this.arr[i])
  //     ) {
  //       let count = 0;
  //       for (let j = i; j < this.arr.length; j++) {
  //         if (this.arr[i] == this.arr[j]) {
  //           count++;
  //           console.log('jj ', this.arr[i], this.arr[j], count);
  //         }
  //       }
  //       mapData.set(this.arr[i], count);
  //     }
  //   }
  //   // console.log(mapData);
  // }

}
