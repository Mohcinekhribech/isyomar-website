import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactFormComponent } from '../../components/contact-form/contact-form.component';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ContactFormComponent, SectionTitleComponent],
  template: `
    <!-- Hero Section -->
    <section class="bg-primary-black text-primary-white section-padding">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Contactez-nous
          </h1>
          <p class="text-xl text-gray-300 mb-8">
            Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos projets.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Form & Info Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div>
            <h2 class="text-2xl font-bold text-primary-black mb-6">Envoyez-nous un message</h2>
            <app-contact-form></app-contact-form>
          </div>
          
          <!-- Contact Information -->
          <div class="space-y-8">
            <div>
              <h2 class="text-2xl font-bold text-primary-black mb-6">Informations de contact</h2>
              
              <div class="space-y-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-primary-black mb-2">Adresse</h3>
                    <p class="text-neutral-gray">
                      IMM EL KHIATI<br>
                      ETAGE N°03 APP N°05<br>
                      AV HASSAN II MHAITA<br>
                      TAROUDANT
                    </p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-primary-black mb-2">Téléphone</h3>
                    <div class="space-y-2">
                      <p class="text-neutral-gray">
                        <span class="font-medium">Responsable commercial:</span><br>
                        <a href="tel:+212662776576" class="hover:text-accent-gold transition-colors">
                          +212 662 776 576
                        </a>
                      </p>
                      <p class="text-neutral-gray">
                        <span class="font-medium">Responsable technique:</span><br>
                        <a href="tel:+212668206491" class="hover:text-accent-gold transition-colors">
                          +212 6 68 20 64 91
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-primary-black mb-2">Email</h3>
                    <p class="text-neutral-gray">
                      <a href="mailto:contact@isyomar.ma" class="hover:text-accent-gold transition-colors">
                        contact@isyomar.ma
                      </a>
                    </p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-primary-black mb-2">Horaires</h3>
                    <p class="text-neutral-gray">
                      Lundi - Vendredi: 8h00 - 18h00<br>
                      Samedi: 8h00 - 12h00
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- WhatsApp CTA -->
            <div class="bg-green-50 border border-green-200 rounded-lg p-6">
              <div class="flex items-center mb-4">
                <svg class="w-8 h-8 text-green-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                <h3 class="text-lg font-semibold text-green-800">WhatsApp Business</h3>
              </div>
              <p class="text-green-700 mb-4">
                Pour une réponse rapide, contactez-nous directement sur WhatsApp.
              </p>
              <a 
                href="https://wa.me/212662776576?text=Bonjour%20ISYOMAR,%20je%20souhaite%20obtenir%20des%20informations"
                target="_blank" 
                rel="noopener noreferrer"
                class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 inline-flex items-center gap-2"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Ouvrir WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="section-padding bg-neutral-light">
      <div class="container-custom">
        <app-section-title
          title="Notre Localisation"
          subtitle="Trouvez-nous facilement"
        ></app-section-title>
        
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
          <div class="h-96 bg-gray-200 flex items-center justify-center">
            <div class="text-center">
              <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <p class="text-gray-500">Carte Google Maps</p>
              <p class="text-sm text-gray-400">IMM EL KHIATI, AV HASSAN II MHAITA, TAROUDANT</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <app-section-title
          title="Questions Fréquentes"
          subtitle="Réponses aux questions les plus courantes"
        ></app-section-title>
        
        <div class="max-w-4xl mx-auto space-y-6">
          <div class="bg-neutral-light rounded-lg p-6">
            <h3 class="text-lg font-semibold text-primary-black mb-3">Quels sont vos délais de livraison ?</h3>
            <p class="text-neutral-gray">
              Nos délais de livraison varient selon la destination et les quantités. Pour le Maroc, comptez 2-5 jours ouvrés. 
              Pour l'export, les délais sont de 7-15 jours selon la destination.
            </p>
          </div>
          
          <div class="bg-neutral-light rounded-lg p-6">
            <h3 class="text-lg font-semibold text-primary-black mb-3">Proposez-vous des échantillons gratuits ?</h3>
            <p class="text-neutral-gray">
              Oui, nous proposons des échantillons gratuits pour validation de la qualité. Les frais de port restent à votre charge 
              pour les échantillons destinés à l'export.
            </p>
          </div>
          
          <div class="bg-neutral-light rounded-lg p-6">
            <h3 class="text-lg font-semibold text-primary-black mb-3">Quelles sont vos conditions de paiement ?</h3>
            <p class="text-neutral-gray">
              Nous acceptons les paiements par virement bancaire, chèque et pour certains clients, nous proposons des conditions 
              de paiement différé selon votre profil commercial.
            </p>
          </div>
          
          <div class="bg-neutral-light rounded-lg p-6">
            <h3 class="text-lg font-semibold text-primary-black mb-3">Livrez-vous à l'international ?</h3>
            <p class="text-neutral-gray">
              Oui, nous exportons vers l'Afrique, le Moyen-Orient et l'Europe. Nous proposons les incoterms FOB et CIF selon 
              vos besoins et votre localisation.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ContactComponent {
}
