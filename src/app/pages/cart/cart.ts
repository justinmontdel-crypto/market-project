import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'cart-page',
  imports: [RouterLink,],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  private readonly cartService = inject(CartService);


  readonly items = this.cartService.items;
  readonly totalItems = this.cartService.totalItems;
  readonly totalPrice = computed(() =>
    this.items().reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    )
  );

  readonly customerEmail = signal<string>('');

  onRemoveItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  onEmailInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.customerEmail.set(input.value);
  }

  onCheckout(event: Event): void {
    event.preventDefault();
    const email = this.customerEmail().trim();
  }
}