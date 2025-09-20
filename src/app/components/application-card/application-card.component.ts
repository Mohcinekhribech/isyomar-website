import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Application } from '../../models/application.model';

@Component({
  selector: 'app-application-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div class="aspect-w-16 aspect-h-9 overflow-hidden">
        <img 
          [src]="application.image" 
          [alt]="application.title"
          class="w-full h-48 object-cover image-desaturated group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        >
      </div>
      <div class="p-6">
        <h3 class="text-xl font-semibold text-primary-black mb-3 group-hover:text-accent-gold transition-colors">
          {{ application.title }}
        </h3>
        <p class="text-neutral-gray mb-4">
          {{ application.description }}
        </p>
        <div class="space-y-2">
          <h4 class="font-medium text-primary-black">Produits adaptés :</h4>
          <div class="flex flex-wrap gap-2">
            <span 
              *ngFor="let product of application.products" 
              class="px-2 py-1 bg-accent-gold text-primary-black text-sm rounded font-medium"
            >
              {{ product }}
            </span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ApplicationCardComponent {
  @Input() application!: Application;
}
