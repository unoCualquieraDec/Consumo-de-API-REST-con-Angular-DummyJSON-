import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../shared/cards/product-card/product-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products.html',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  private productsService = inject(ProductsService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.productsService.getProducts().subscribe((res) => {
      this.products = res.products.slice(0, 12);
      this.cdr.detectChanges();
    });
  }
}
