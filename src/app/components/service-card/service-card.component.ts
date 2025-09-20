import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../../models/service.model';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 group text-center">
      <div class="w-16 h-16 mx-auto mb-6 bg-accent-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <svg class="w-8 h-8 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <ng-container [ngSwitch]="service.icon">
            <path *ngSwitchCase="'truck'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
            <path *ngSwitchCase="'globe'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
            <path *ngSwitchCase="'package'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            <path *ngSwitchCase="'support'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z"></path>
          </ng-container>
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-primary-black mb-4 group-hover:text-accent-gold transition-colors">
        {{ service.title }}
      </h3>
      <p class="text-neutral-gray mb-6">
        {{ service.description }}
      </p>
      <ul class="text-left space-y-2">
        <li *ngFor="let feature of service.features" class="flex items-start">
          <svg class="w-4 h-4 text-accent-gold mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
          </svg>
          <span class="text-sm text-neutral-gray">{{ feature }}</span>
        </li>
      </ul>
    </div>
  `,
  styles: []
})
export class ServiceCardComponent {
  @Input() service!: Service;
}
