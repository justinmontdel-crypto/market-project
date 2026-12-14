import { computed, effect, Injectable, signal } from '@angular/core';
import { CartItem } from '../interfaces/cart-item.interface';
import { Product } from '../interfaces/product.interface';

@Injectable({ providedIn: 'root' })
export class CartService {
    private readonly storageKey = 'cart_items';
    private readonly cartItems = signal<CartItem[]>(this.loadCart());

    readonly items = this.cartItems.asReadonly();
    readonly totalItems = computed(() =>
        this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
    );

    constructor() {
        effect(() => {
            localStorage.setItem(this.storageKey, JSON.stringify(this.cartItems()));
        });
    }

    addToCart(product: Product): void {
        this.cartItems.update((items) => {
            const existingItem = items.find((item) => item.product.id === product.id);

            if (existingItem) {
                return items.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...items, { product, quantity: 1 }];
        });
    }

    removeFromCart(productId: number): void {
        this.cartItems.update((items) =>
            items.filter((item) => item.product.id !== productId)
        );
    }

    private loadCart(): CartItem[] {
        try {
            const saved = localStorage.getItem(this.storageKey);
            return saved ? (JSON.parse(saved) as CartItem[]) : [];
        } catch {
            return [];
        }
    }
}
