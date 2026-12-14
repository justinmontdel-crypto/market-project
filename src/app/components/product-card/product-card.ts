import { Component, input, output } from '@angular/core';
import { Product } from '../../interfaces/product.interface';

@Component({
  selector: 'product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {

  product = input.required<Product>()
  addToCart = output<Product>();

  onAddToCart(): void {
    this.addToCart.emit(this.product());
  }

}
