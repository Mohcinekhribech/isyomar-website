import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule, SectionTitleComponent],
  template: `
    <!-- Hero Section -->
    <section class="bg-primary-black text-primary-white section-padding">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            À propos d'ISYOMAR
          </h1>
          <p class="text-xl text-gray-300 mb-8">
            +15 années d'expérience au service de l'excellence industrielle
          </p>
        </div>
      </div>
    </section>

    <!-- Company Story Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-primary-black mb-6">Notre Histoire</h2>
            <div class="space-y-4 text-neutral-gray">
              <p>
                Depuis 2008, ISYOMAR s'est imposée comme un acteur de référence dans l'extraction et la 
                commercialisation de la silice ainsi que d'autres matières premières (poudre de marbre, pierres décoratives).
              </p>
              <p>
                Forts de +15 années d'expérience, nous proposons des solutions fiables et durables pour l'industrie, 
                le BTP et la décoration. Notre site s'étend sur une superficie de +10K m2.
              </p>
              <p>
                Notre expertise reconnue et notre engagement qualité nous permettent de servir une clientèle 
                diversifiée au Maroc et à l'international.
              </p>
            </div>
          </div>
          
          <div class="bg-neutral-light rounded-lg p-8">
            <img 
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg" 
              alt="Carrière ISYOMAR"
              class="w-full h-64 object-cover rounded-lg"
              loading="lazy"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Nos Valeurs"
          subtitle="Les principes qui guident notre action quotidienne"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="bg-white rounded-lg p-8 text-center shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Excellence</h3>
            <p class="text-neutral-gray">
              Recherche constante de l'excellence dans la qualité de nos produits et services.
            </p>
          </div>
          
          <div class="bg-white rounded-lg p-8 text-center shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Fiabilité</h3>
            <p class="text-neutral-gray">
              Engagement ferme envers la ponctualité et la constance de nos livraisons.
            </p>
          </div>
          
          <div class="bg-white rounded-lg p-8 text-center shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Partenariat</h3>
            <p class="text-neutral-gray">
              Relations durables basées sur la confiance et l'accompagnement personnalisé.
            </p>
          </div>
          
          <div class="bg-white rounded-lg p-8 text-center shadow-lg">
            <div class="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-4">Responsabilité</h3>
            <p class="text-neutral-gray">
              Engagement envers la sécurité, l'environnement et le développement durable.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Capacity Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <app-section-title
          title="Nos Capacités"
          subtitle="Des moyens industriels à la hauteur de vos ambitions"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-primary-black font-bold text-2xl">5K</span>
            </div>
            <h3 class="text-2xl font-bold text-primary-black mb-2">Tonnes/mois</h3>
            <p class="text-neutral-gray">Capacité de production annuelle</p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-primary-black font-bold text-2xl">10+</span>
            </div>
            <h3 class="text-2xl font-bold text-primary-black mb-2">Pays</h3>
            <p class="text-neutral-gray">Zones d'export international</p>
          </div>
          
          <div class="text-center">
            <div class="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="text-primary-black font-bold text-2xl">50+</span>
            </div>
            <h3 class="text-2xl font-bold text-primary-black mb-2">Clients</h3>
            <p class="text-neutral-gray">Entreprises partenaires</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Geographic Coverage Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Zones de Livraison & Export"
          subtitle="Présents partout où vous en avez besoin"
        ></app-section-title>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 class="text-2xl font-semibold text-primary-black mb-6">Livraison Nationale</h3>
            <div class="space-y-4">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Casablanca et région</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Rabat et région</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Marrakech et région</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Agadir et région</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Fès et région</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 class="text-2xl font-semibold text-primary-black mb-6">Export International</h3>
            <div class="space-y-4">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Afrique de l'Ouest</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Afrique du Nord</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Moyen-Orient</span>
              </div>
              <div class="flex items-center">
                <svg class="w-5 h-5 text-accent-gold mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                <span class="text-neutral-gray">Europe (FOB/CIF)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <app-section-title
          title="Notre Équipe"
          subtitle="Des professionnels expérimentés à votre service"
        ></app-section-title>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-24 h-24 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-12 h-12 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-2">Équipe Commerciale</h3>
            <p class="text-neutral-gray">
              Conseillers expérimentés pour vous accompagner dans vos projets.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-24 h-24 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-12 h-12 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-2">Équipe Technique</h3>
            <p class="text-neutral-gray">
              Ingénieurs spécialisés pour l'analyse et le contrôle qualité.
            </p>
          </div>
          
          <div class="text-center">
            <div class="w-24 h-24 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-12 h-12 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-primary-black mb-2">Équipe Logistique</h3>
            <p class="text-neutral-gray">
              Spécialistes de la chaîne d'approvisionnement et des livraisons.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-white text-primary-black section-padding">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold mb-4 text-accent-gold">
          Rejoignez nos partenaires
        </h2>
        <p class="text-lg mb-8 max-w-2xl mx-auto">
          Découvrez comment ISYOMAR peut contribuer au succès de votre entreprise avec des solutions sur mesure.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/contact" class="btn-ghost">
            Devenir partenaire
          </a>
          <a href="https://wa.me/2120638043946?text=Bonjour%20ISYOMAR,%20je%20souhaite%20devenir%20partenaire" 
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
export class AboutComponent {
}
