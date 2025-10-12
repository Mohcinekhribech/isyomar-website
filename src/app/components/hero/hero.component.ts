import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="relative text-primary-white section-padding min-h-screen flex items-center" 
             [style.background-image]="'url(https://image.runwayaleph.ai/uploads/1f7c2d7c-ee23-4a1e-8e79-ba40e1fa684a.png)'"
             style="background-size: cover; background-position: center; background-repeat: no-repeat;">
      <!-- Overlay sombre pour améliorer la lisibilité -->
      <div class="absolute inset-0 bg-primary-black/70"></div>
      
      <div class="container-custom relative z-10">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {{ title }}
          </h1>
          <p class="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            {{ subtitle }}
          </p>
          <div class="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              *ngFor="let cta of ctas" 
              [routerLink]="cta.routerLink"
              [class]="cta.primary ? 'btn-primary text-lg px-8 py-4 font-semibold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300' : 'text-lg px-8 py-4 font-semibold border-2 border-white bg-white/20 hover:bg-white/30 hover:border-white backdrop-blur-sm transform hover:scale-105 transition-all duration-300 text-white rounded-lg'"
              class="inline-flex items-center justify-center min-w-[200px]"
            >
              {{ cta.text }}
            </a>
          </div>
        </div>
      </div>
      
      <!-- Gradient supplémentaire pour un effet plus professionnel -->
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-black/30"></div>
    </section>
  `,
  styles: []
})
export class HeroComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() ctas: Array<{text: string, routerLink: string, primary: boolean}> = [];
}
