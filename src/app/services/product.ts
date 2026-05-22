import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sapato } from '../models/tipos';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly API = 'http://localhost:3000/sapatos';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Sapato[]> {
    return this.http.get<Sapato[]>(this.API);
  }

  getProductById(id: string): Observable<Sapato> {
    return this.http.get<Sapato>(`${this.API}/${id}`);
  }

  saveProduct(product: Sapato): Observable<Sapato> {
    return this.http.post<Sapato>(this.API, product);
  }

  updateProduct(product: Sapato): Observable<Sapato> {
    return this.http.put<Sapato>(`${this.API}/${product.id}`, product);
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}