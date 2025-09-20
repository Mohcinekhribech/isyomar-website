import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logo-cloud',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-neutral-light section-padding">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-primary-black mb-4">
            Certifications & Partenaires
          </h2>
          <p class="text-neutral-gray max-w-2xl mx-auto">
            Nos certifications et partenaires témoignent de notre engagement qualité et de notre expertise reconnue.
          </p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          <div *ngFor="let logo of logos" class="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
            <div class="text-center">
              <div class="w-16 h-16 mx-auto mb-2 bg-accent-gold rounded-full flex items-center justify-center">
                <span class="text-primary-black font-bold text-lg">{{ logo.initials }}</span>
              </div>
              <p class="text-xs text-neutral-gray font-medium">{{ logo.name }}</p>
            </div>
          </div>
        </div>
        
        <div class="text-center mt-12">
          <p class="text-sm text-neutral-gray">
            Certifications ISO 9001, ISO 14001 • Partenaire officiel des leaders industriels
          </p>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class LogoCloudComponent {
  logos = [
    { name: 'ISO 9001', initials: 'ISO' },
    { name: 'ISO 14001', initials: 'ENV' },
    { name: 'OHSAS 18001', initials: 'OHS' },
    { name: 'Ministère', initials: 'MIN' },
    { name: 'ONEE', initials: 'ONE' },
    { name: 'OCP Group', initials: 'OCP' }
  ];
}
