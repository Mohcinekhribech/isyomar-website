import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-primary-black mb-4">
        {{ title }}
      </h2>
      <p *ngIf="subtitle" class="text-lg text-neutral-gray max-w-3xl mx-auto">
        {{ subtitle }}
      </p>
      <div class="w-24 h-1 bg-accent-gold mx-auto mt-6"></div>
    </div>
  `,
  styles: []
})
export class SectionTitleComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
}
