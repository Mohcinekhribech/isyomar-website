import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ServicesService } from '../../services/services.service';
import { Service } from '../../models/service.model';
import { ServiceCardComponent } from '../../components/service-card/service-card.component';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, ServiceCardComponent, SectionTitleComponent],
  template: `
    <!-- Hero Section -->
    <section class="bg-primary-black text-primary-white section-padding">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Nos Services
          </h1>
          <p class="text-xl text-gray-300 mb-8">
            Des solutions complètes pour répondre à tous vos besoins en matières premières industrielles.
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <app-service-card *ngFor="let service of services" [service]="service"></app-service-card>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Notre Processus"
          subtitle="Comment nous travaillons avec vous"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-gold rounded-full flex items-center justify-center">
              <span class="text-primary-black font-bold text-xl">1</span>
            </div>
            <h3 class="text-lg font-semibold text-primary-black mb-2">Analyse</h3>
            <p class="text-neutral-gray text-sm">
              Nous analysons vos besoins spécifiques et vous conseillons sur les produits les plus adaptés.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-gold rounded-full flex items-center justify-center">
              <span class="text-primary-black font-bold text-xl">2</span>
            </div>
            <h3 class="text-lg font-semibold text-primary-black mb-2">Échantillons</h3>
            <p class="text-neutral-gray text-sm">
              Nous vous fournissons des échantillons gratuits pour validation de la qualité.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-gold rounded-full flex items-center justify-center">
              <span class="text-primary-black font-bold text-xl">3</span>
            </div>
            <h3 class="text-lg font-semibold text-primary-black mb-2">Devis</h3>
            <p class="text-neutral-gray text-sm">
              Nous établissons un devis personnalisé selon vos spécifications et volumes.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-gold rounded-full flex items-center justify-center">
              <span class="text-primary-black font-bold text-xl">4</span>
            </div>
            <h3 class="text-lg font-semibold text-primary-black mb-2">Livraison</h3>
            <p class="text-neutral-gray text-sm">
              Nous assurons une livraison ponctuelle et un suivi qualité jusqu'à destination.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-white text-primary-black section-padding">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold mb-4 text-accent-gold">
          Prêt à démarrer votre projet ?
        </h2>
        <p class="text-lg mb-8 max-w-2xl mx-auto">
          Contactez notre équipe commerciale pour discuter de vos besoins et obtenir un devis personnalisé.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/contact" class="btn-ghost">
            Demander un devis
          </a>
          <a href="https://wa.me/2120638043946?text=Bonjour%20ISYOMAR,%20je%20souhaite%20obtenir%20des%20informations%20sur%20vos%20services" 
             target="_blank" 
             rel="noopener noreferrer"
             class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ServicesComponent implements OnInit {
  services: Service[] = [];

  constructor(private servicesService: ServicesService) {}

  ngOnInit() {
    this.loadServices();
  }

  loadServices() {
    this.servicesService.getServices().subscribe(services => {
      this.services = services;
    });
  }
}
