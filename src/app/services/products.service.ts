import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductsResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
    private http = inject(HttpClient);

    getProducts() {
        return this.http.get<ProductsResponse>('https://dummyjson.com/products');
    }
}
