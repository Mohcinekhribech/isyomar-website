import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product.model';
import { SpecsTableComponent } from '../../components/specs-table/specs-table.component';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, SpecsTableComponent, SectionTitleComponent],
  template: `
    <div *ngIf="product; else notFound">
      <!-- Hero Section -->
      <section class="bg-primary-black text-primary-white section-padding">
        <div class="container-custom">
          <div class="max-w-4xl mx-auto text-center">
            <div class="mb-4">
              <span class="badge-category">{{ product.category }}</span>
            </div>
            <h1 class="text-4xl md:text-5xl font-bold mb-6">
              {{ product.name }}
            </h1>
            <p class="text-xl text-gray-300 mb-8">
              {{ product.description }}
            </p>
          </div>
        </div>
      </section>

      <!-- Product Image Gallery -->
      <section class="bg-white py-16">
        <div class="container-custom">
          <div class="max-w-6xl mx-auto">
            <!-- Main Image Display -->
            <div class="relative mb-8">
              <img 
                [src]="currentImage" 
                [alt]="product.name"
                class="w-full h-96 md:h-[500px] object-cover rounded-2xl shadow-2xl transition-all duration-300"
                loading="lazy"
              >
              
              <!-- Navigation Arrows (if multiple images) -->
              <div *ngIf="hasMultipleImages" class="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4">
                <button 
                  (click)="selectImage(selectedImageIndex > 0 ? selectedImageIndex - 1 : (product.images?.length || 1) - 1)"
                  class="w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                  aria-label="Image precedente"
                >
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </button>
                <button 
                  (click)="selectImage(selectedImageIndex < (product.images?.length || 1) - 1 ? selectedImageIndex + 1 : 0)"
                  class="w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                  aria-label="Image suivante"
                >
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>

              <!-- Image Counter -->
              <div *ngIf="hasMultipleImages" class="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {{ selectedImageIndex + 1 }} / {{ product.images?.length }}
              </div>
            </div>

            <!-- Thumbnail Gallery -->
            <div *ngIf="hasMultipleImages" class="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4">
              <button 
                *ngFor="let image of product.images; let i = index"
                (click)="selectImage(i)"
                [class]="'relative overflow-hidden rounded-lg transition-all duration-200 hover:scale-105 ' + 
                         (selectedImageIndex === i ? 'ring-4 ring-accent-gold scale-105' : 'hover:shadow-lg')"
                class="aspect-square"
                  [attr.aria-label]="'Voir image ' + (i + 1)"
              >
                <img 
                  [src]="image" 
                  [alt]="product.name + ' - Image ' + (i + 1)"
                  class="w-full h-full object-cover"
                  loading="lazy"
                >
                <!-- Active indicator -->
                <div *ngIf="selectedImageIndex === i" 
                     class="absolute inset-0 bg-accent-gold/20 flex items-center justify-center">
                  <svg class="w-6 h-6 text-accent-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                </div>
              </button>
            </div>

            <!-- Single Image Fallback -->
            <div *ngIf="!hasMultipleImages" class="text-center text-neutral-gray">
              <p class="text-sm">Image principale du produit</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Specifications -->
      <section class="section-padding bg-neutral-light">
        <div class="container-custom">
          <app-specs-table [specs]="product.specs"></app-specs-table>
        </div>
      </section>

      <!-- Features -->
      <section class="section-padding bg-white">
        <div class="container-custom">
          <app-section-title
            title="Caractéristiques principales"
            subtitle="Les points forts de ce produit"
          ></app-section-title>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div *ngFor="let feature of product.features" class="flex items-start">
              <svg class="w-6 h-6 text-accent-gold mt-1 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
              <span class="text-neutral-gray">{{ feature }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Applications -->
      <section class="section-padding bg-neutral-light">
        <div class="container-custom">
          <app-section-title
            title="Applications recommandées"
            subtitle="Secteurs d'utilisation de ce produit"
          ></app-section-title>
          
          <div class="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
            <span 
              *ngFor="let application of product.applications" 
              class="px-6 py-3 bg-accent-gold text-primary-black rounded-full font-medium hover:bg-accent-purple hover:text-primary-white transition-colors duration-200 cursor-pointer"
            >
              {{ application }}
            </span>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="bg-primary-black text-primary-white section-padding">
        <div class="container-custom text-center">
          <h2 class="text-3xl font-bold mb-4">
            Intéressé par ce produit ?
          </h2>
          <p class="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour obtenir un devis personnalisé ou des échantillons gratuits.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a routerLink="/contact" class="btn-primary">
              Demander un devis
            </a>
            <a 
              href="https://wa.me/2120638043946?text=Bonjour%20ISYOMAR,%20je%20m'intéresse%20au%20produit%20{{ product.name }}"
              target="_blank" 
              rel="noopener noreferrer"
              class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>

    <ng-template #notFound>
      <section class="section-padding bg-white">
        <div class="container-custom text-center">
          <h1 class="text-4xl font-bold text-primary-black mb-4">Produit non trouvé</h1>
          <p class="text-neutral-gray mb-8">Le produit que vous recherchez n'existe pas ou a été supprimé.</p>
          <a routerLink="/produits" class="btn-primary">
            Voir tous nos produits
          </a>
        </div>
      </section>
    </ng-template>
  `,
  styles: []
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  selectedImageIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productsService: ProductsService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string) {
    this.productsService.getProductBySlug(slug).subscribe(product => {
      this.product = product;
    });
  }


  selectImage(index: number) {
    this.selectedImageIndex = index;
  }

  get currentImage() {
    if (!this.product) return '';
    if (this.product.images && this.product.images.length > 0) {
      return this.product.images[this.selectedImageIndex];
    }
    return this.product.image;
  }

  get hasMultipleImages() {
    return this.product?.images && this.product.images.length > 1;
  }
}
