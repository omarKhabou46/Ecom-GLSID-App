import {Component, inject, OnInit, signal} from '@angular/core';
import {ProductModel} from '../models/product-model';
import {ProductService} from '../services/product-service';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {

  readonly products = signal<ProductModel[]>([]);
  private readonly productService = inject(ProductService);

    ngOnInit(): void {
        this.productService.getAllProducts().subscribe({
          next: result => {
            this.products.set(result);
          },
          error: err => {
            console.log("error");
          }
        })
    }



}
