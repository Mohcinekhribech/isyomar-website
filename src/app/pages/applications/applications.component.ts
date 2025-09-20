import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationsService } from '../../services/applications.service';
import { Application } from '../../models/application.model';
import { ApplicationCardComponent } from '../../components/application-card/application-card.component';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, ApplicationCardComponent, SectionTitleComponent],
  template: `
    <!-- Hero Section -->
    <section class="bg-primary-black text-primary-white section-padding">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Applications
          </h1>
          <p class="text-xl text-gray-300 mb-8">
            Découvrez les nombreux secteurs d'application de nos produits de qualité.
          </p>
        </div>
      </div>
    </section>

    <!-- Applications Grid -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <app-application-card *ngFor="let application of applications" [application]="application"></app-application-card>
        </div>
      </div>
    </section>

    <!-- Industries Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Secteurs d'activité"
          subtitle="Nos produits servent de nombreux secteurs industriels"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-white rounded-lg p-8 shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Industrie du Verre</h3>
            <p class="text-neutral-gray mb-4">
              Production de verre plat, verre creux et fibres de verre avec nos sables de silice haute pureté.
            </p>
            <ul class="text-sm text-neutral-gray space-y-2">
              <li>• Verre plat architectural</li>
              <li>• Verre creux (bouteilles, flacons)</li>
              <li>• Fibres de verre</li>
              <li>• Verre technique</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg p-8 shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Fonderie & Métallurgie</h3>
            <p class="text-neutral-gray mb-4">
              Moulage de pièces métalliques avec nos sables réfractaires de haute qualité.
            </p>
            <ul class="text-sm text-neutral-gray space-y-2">
              <li>• Moulage en sable</li>
              <li>• Coulée de métaux</li>
              <li>• Pièces automobiles</li>
              <li>• Équipements industriels</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg p-8 shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Construction & BTP</h3>
            <p class="text-neutral-gray mb-4">
              Matériaux de construction, bétons et mortiers avec nos produits calibrés.
            </p>
            <ul class="text-sm text-neutral-gray space-y-2">
              <li>• Bétons haute performance</li>
              <li>• Mortiers et enduits</li>
              <li>• Revêtements décoratifs</li>
              <li>• Matériaux de finition</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg p-8 shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Filtration & Environnement</h3>
            <p class="text-neutral-gray mb-4">
              Traitement des eaux et applications environnementales avec nos sables filtrants.
            </p>
            <ul class="text-sm text-neutral-gray space-y-2">
              <li>• Filtres à sable</li>
              <li>• Traitement des eaux</li>
              <li>• Épuration industrielle</li>
              <li>• Applications environnementales</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg p-8 shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Peinture & Plastique</h3>
            <p class="text-neutral-gray mb-4">
              Charges minérales pour peintures, plastiques et composites avec notre poudre de marbre.
            </p>
            <ul class="text-sm text-neutral-gray space-y-2">
              <li>• Peintures décoratives</li>
              <li>• Plastiques techniques</li>
              <li>• Composites</li>
              <li>• Revêtements industriels</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg p-8 shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Paysagisme & Décoration</h3>
            <p class="text-neutral-gray mb-4">
              Pierres décoratives naturelles pour aménagement paysager et décoration.
            </p>
            <ul class="text-sm text-neutral-gray space-y-2">
              <li>• Aménagement paysager</li>
              <li>• Décoration intérieure</li>
              <li>• Aquariophilie</li>
              <li>• Jardins zen</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-primary-black text-primary-white section-padding">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold mb-4">
          Votre application n'est pas listée ?
        </h2>
        <p class="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          Notre équipe technique peut vous conseiller sur l'utilisation de nos produits pour votre application spécifique.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" class="btn-primary">
            Demander un conseil technique
          </a>
          <a href="https://wa.me/212XXXXXXXXX?text=Bonjour%20ISYOMAR,%20je%20souhaite%20obtenir%20des%20conseils%20techniques" 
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
export class ApplicationsComponent implements OnInit {
  applications: Application[] = [];

  constructor(private applicationsService: ApplicationsService) {}

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.applicationsService.getApplications().subscribe(applications => {
      this.applications = applications;
    });
  }
}
