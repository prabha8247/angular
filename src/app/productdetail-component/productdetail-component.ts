import { HttpClient, httpResource } from '@angular/common/http';
import { Component, effect, input, OnInit } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop'
import { IProduct } from '../model/IProduct';
import { Observable, shareReplay } from 'rxjs';

@Component({
  selector: 'app-productdetail-component',
  imports: [],
  templateUrl: './productdetail-component.html',
  styleUrl: './productdetail-component.css',
})
export class ProductdetailComponent implements OnInit{
    id = input.required<number>();
    data$ = new Observable<any>();

    constructor(private http: HttpClient) {
      effect(() => {
        console.log('id ',this.id());
        console.log(this.productDetail.value);
      });
    }

    // productDetail = rxResource<IProduct,undefined>({
    //   request: this.id,
    //   loader: (params: number) => this.http.get(`https://dummyjson.com/products/${params}`)
    // });


productDetail = rxResource<IProduct, number>({
  params: this.id, // 👈 for signal inputs like input.required()
  stream: ({ params }) =>  this.http.get<IProduct>(`https://dummyjson.com/products/${params}`)
});




    ngOnInit(): void {
      // console.log(this.id())
      // this.data$ = this.http.get<IProduct>(`https://dummyjson.com/products/${this.id()}`).pipe(shareReplay(1))
      // console.log(this.data$);
    }

    onClickEvent() {
      // console.log(this.data$);
      // let dd = this.data$.subscribe();
      // console.log(dd);
    }

}
