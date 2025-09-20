import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div class="aspect-w-16 aspect-h-9 overflow-hidden">
        <img 
          [src]="product.image" 
          [alt]="product.name"
          class="w-full h-48 object-cover image-desaturated group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        >
      </div>
      <div class="p-6">
        <div class="flex items-center justify-between mb-3">
          <span class="badge-accent">{{ product.category }}</span>
        </div>
        <h3 class="text-xl font-semibold text-primary-black mb-3 group-hover:text-accent-gold transition-colors">
          {{ product.name }}
        </h3>
        <p class="text-neutral-gray mb-4 line-clamp-3">
          {{ product.description }}
        </p>
        <div class="flex flex-wrap gap-2 mb-4">
          <span 
            *ngFor="let app of product.applications.slice(0, 3)" 
            class="px-2 py-1 bg-neutral-light text-neutral-gray text-sm rounded"
          >
            {{ app }}
          </span>
        </div>
        <a 
          [routerLink]="['/produits', product.slug]"
          class="btn-primary w-full text-center"
        >
          Voir les détails
        </a>
      </div>
    </div>
  `,
  styles: [`
    .line-clamp-3 {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;
}
