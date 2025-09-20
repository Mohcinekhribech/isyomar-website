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
    this.loadFeaturedProducts();
    this.loadServices();
    this.loadApplications();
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
}
