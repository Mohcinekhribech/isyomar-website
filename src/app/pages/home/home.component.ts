import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { ServicesService } from '../../services/services.service';
import { ApplicationsService } from '../../services/applications.service';
import { Product } from '../../models/product.model';
import { Service } from '../../models/service.model';
import { Application } from '../../models/application.model';

// Import components
import { HeroComponent } from '../../components/hero/hero.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ApplicationCardComponent } from '../../components/application-card/application-card.component';
import { ServiceCardComponent } from '../../components/service-card/service-card.component';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';
import { LogoCloudComponent } from '../../components/logo-cloud/logo-cloud.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule,
    HeroComponent,
    ProductCardComponent,
    ApplicationCardComponent,
    ServiceCardComponent,
    SectionTitleComponent,
    LogoCloudComponent
  ],
  template: `
    <!-- Hero Section -->
    <app-hero
      title="ISYOMAR – Premier distributeur de silice au Maroc depuis 2008"
      subtitle="Qualité, fiabilité et expertise au service de l'industrie et du BTP."
      [ctas]="heroCtas"
    ></app-hero>

    <!-- Main Product Section -->
    <section *ngIf="mainProduct" class="section-padding bg-gradient-to-br from-accent-gold/10 to-accent-gold/5">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Product Image Gallery -->
          <div class="order-2 lg:order-1">
            <div class="relative">
              <img 
                [src]="currentMainProductImage" 
                [alt]="mainProduct.name"
                class="w-full h-96 object-cover rounded-2xl shadow-2xl transition-all duration-300"
              >
              
              <!-- Navigation Arrows (if multiple images) -->
              <div *ngIf="hasMultipleMainProductImages" class="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4">
                <button 
                  (click)="selectMainProductImage(mainProductImageIndex > 0 ? mainProductImageIndex - 1 : (mainProduct.images?.length || 1) - 1)"
                  class="w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                  aria-label="Image precedente"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </button>
                <button 
                  (click)="selectMainProductImage(mainProductImageIndex < (mainProduct.images?.length || 1) - 1 ? mainProductImageIndex + 1 : 0)"
                  class="w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                  aria-label="Image suivante"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>

              <!-- Image Counter -->
              <div *ngIf="hasMultipleMainProductImages" class="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {{ mainProductImageIndex + 1 }} / {{ mainProduct.images?.length }}
              </div>

              <!-- Thumbnail Navigation -->
              <div *ngIf="hasMultipleMainProductImages" class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                <button 
                  *ngFor="let img of mainProduct.images?.slice(0, 5); let i = index"
                  (click)="selectMainProductImage(i)"
                  [class]="'w-3 h-3 rounded-full transition-all duration-200 cursor-pointer ' + 
                           (mainProductImageIndex === i ? 'bg-accent-gold scale-125' : 'bg-white/80 hover:bg-white')"
                  [attr.aria-label]="'Voir image ' + (i + 1)"
                >
                </button>
                <span *ngIf="(mainProduct.images?.length || 0) > 5" class="text-white/80 text-xs ml-2">
                  +{{ (mainProduct.images?.length || 0) - 5 }}
                </span>
              </div>
            </div>
          </div>

          <!-- Product Information -->
          <div class="order-1 lg:order-2">
            <div class="inline-flex items-center px-4 py-2 bg-accent-gold text-primary-black rounded-full text-sm font-semibold mb-6">
              ⭐ Produit Phare
            </div>
            
            <h2 class="text-3xl md:text-4xl font-bold text-primary-black mb-6">
              {{ mainProduct.name }}
            </h2>
            
            <p class="text-lg text-neutral-gray mb-8 leading-relaxed">
              {{ mainProduct.description }}
            </p>

            <!-- Key Specifications -->
            <div class="grid grid-cols-2 gap-4 mb-8">
              <div class="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center">
                <div class="text-2xl font-bold text-accent-gold mb-1">{{ mainProduct.specs.sio2 }}</div>
                <div class="text-sm text-neutral-gray">SiO2</div>
              </div>
              <div class="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center">
                <div class="text-2xl font-bold text-accent-gold mb-1">{{ mainProduct.specs.granulometrie }}</div>
                <div class="text-sm text-neutral-gray">Granulométrie</div>
              </div>
            </div>

            <!-- Applications -->
            <div class="mb-8">
              <h3 class="text-lg font-semibold text-primary-black mb-4">Applications principales</h3>
              <div class="flex flex-wrap gap-2">
                <span *ngFor="let app of mainProduct.applications.slice(0, 6)" 
                      class="px-3 py-1 bg-white/80 text-primary-black rounded-full text-sm font-medium">
                  {{ app }}
                </span>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <a [routerLink]="['/produits', mainProduct.slug]" class="btn-primary flex-1 text-center">
                Voir les détails
              </a>
              <a href="/contact" class="btn-ghost flex-1 text-center">
                Demander un devis
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <app-section-title
          title="Nos Produits"
          subtitle="Découvrez notre gamme complète de matières premières de qualité supérieure"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <app-product-card *ngFor="let product of featuredProducts" [product]="product"></app-product-card>
        </div>
        
        <div class="text-center mt-12">
          <a routerLink="/produits" class="btn-primary">
            Voir tous nos produits
          </a>
        </div>
      </div>
    </section>

    <!-- Applications Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Applications"
          subtitle="Nos produits trouvent leur application dans de nombreux secteurs industriels"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <app-application-card *ngFor="let application of applications" [application]="application"></app-application-card>
        </div>
        
        <div class="text-center mt-12">
          <a routerLink="/applications" class="btn-ghost">
            Découvrir toutes les applications
          </a>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <app-section-title
          title="Pourquoi nous choisir"
          subtitle="17 années d'expérience au service de l'excellence"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-accent-gold rounded-full flex items-center justify-center">
              <svg class="w-10 h-10 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Qualité Garantie</h3>
            <p class="text-neutral-gray">
              Contrôle qualité rigoureux et certifications internationales pour des produits conformes aux standards les plus exigeants.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-accent-gold rounded-full flex items-center justify-center">
              <svg class="w-10 h-10 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Fiabilité</h3>
            <p class="text-neutral-gray">
              Approvisionnement régulier et livraisons ponctuelles pour assurer la continuité de vos activités industrielles.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 mx-auto mb-6 bg-accent-gold rounded-full flex items-center justify-center">
              <svg class="w-10 h-10 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Sécurité & Environnement</h3>
            <p class="text-neutral-gray">
              Engagement fort pour la sécurité de nos équipes et la protection de l'environnement dans toutes nos activités.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Nos Services"
          subtitle="Des solutions complètes pour répondre à tous vos besoins"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <app-service-card *ngFor="let service of services" [service]="service"></app-service-card>
        </div>
        
        <div class="text-center mt-12">
          <a routerLink="/services" class="btn-ghost">
            Découvrir tous nos services
          </a>
        </div>
      </div>
    </section>

    <!-- Logo Cloud -->
    <app-logo-cloud></app-logo-cloud>
  `,
  styles: []
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  mainProduct: Product | null = null;
  mainProductImageIndex = 0;
  services: Service[] = [];
  applications: Application[] = [];
  
  heroCtas = [
    { text: 'Demander un devis', href: '/contact', primary: true },
    { text: 'Découvrir nos produits', href: '/produits', primary: false }
  ];

  constructor(
    private productsService: ProductsService,
    private servicesService: ServicesService,
    private applicationsService: ApplicationsService
  ) {}

  ngOnInit() {
    this.loadMainProduct();
    this.loadFeaturedProducts();
    this.loadServices();
    this.loadApplications();
  }

  loadMainProduct() {
    this.productsService.getProducts().subscribe(products => {
      this.mainProduct = products.find(p => p.isMainProduct) || products[0];
    });
  }

  loadFeaturedProducts() {
    this.productsService.getProducts().subscribe(products => {
      this.featuredProducts = products.slice(0, 3);
    });
  }

  loadServices() {
    this.servicesService.getServices().subscribe(services => {
      this.services = services;
    });
  }

  loadApplications() {
    this.applicationsService.getApplications().subscribe(applications => {
      this.applications = applications;
    });
  }

  selectMainProductImage(index: number) {
    this.mainProductImageIndex = index;
  }

  get currentMainProductImage() {
    if (!this.mainProduct) return '';
    if (this.mainProduct.images && this.mainProduct.images.length > 0) {
      return this.mainProduct.images[this.mainProductImageIndex];
    }
    return this.mainProduct.image;
  }

  get hasMultipleMainProductImages() {
    return this.mainProduct?.images && this.mainProduct.images.length > 1;
  }
}
