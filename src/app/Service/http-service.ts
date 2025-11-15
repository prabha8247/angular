import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, startWith } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
    private baseUrl = 'http://localhost:4200/';//environment.apiBaseUrl;

  
  constructor(private http: HttpClient) {}

  public get<T>(endPoint: string, params: HttpParams[]) : Observable<T> {
    let headers = new HttpHeaders();
    // we need to token , session data
     this.attachToken(headers);
    return this.http.get<T>(`${this.baseUrl}/${endPoint}`, { ...params, headers });
  }

    private attachToken(headers?: HttpHeaders): HttpHeaders {
    if (!headers) headers = new HttpHeaders();
    const token = localStorage.getItem('authToken');
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  public post<T>(endPoint: string, data: any) : Observable<T>{
    let headers = new HttpHeaders();
    // we need to token , session data
     this.attachToken(headers);
     return this.http.post<T>(`${this.baseUrl}/${endPoint}`, JSON.stringify(data), {headers: headers}).pipe(map((res) => {
      return res;
     }),
     catchError((err) => {
      console.error("error from post : -", err);
      return of() ;
     })
    );
  }
}
