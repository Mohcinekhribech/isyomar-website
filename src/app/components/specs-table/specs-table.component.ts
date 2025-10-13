import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductSpecs } from '../../models/product.model';

@Component({
  selector: 'app-specs-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-2xl shadow-xl overflow-hidden max-w-5xl mx-auto border border-gray-100">
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary-black to-gray-800 text-primary-white px-8 py-6">
        <h3 class="text-2xl font-bold text-center">Spécifications techniques</h3>
        <p class="text-center text-gray-300 mt-2">Données techniques et propriétés du produit</p>
      </div>
      
      <!-- Content -->
      <div class="p-8">
        <!-- Chemical Analysis Section -->
        <div *ngIf="specs.sio2" class="mb-12">
          <div class="text-center mb-8">
            <h4 class="text-xl font-bold text-primary-black mb-2">Analyse chimique</h4>
            <div class="w-16 h-1 bg-accent-gold mx-auto rounded-full"></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngIf="specs.sio2" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.sio2 }}</div>
              <div class="text-sm text-neutral-gray font-medium">SiO₂</div>
            </div>
            <div *ngIf="specs.fe2o3" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.fe2o3 }}</div>
              <div class="text-sm text-neutral-gray font-medium">Fe₂O₃</div>
            </div>
            <div *ngIf="specs.al2o3" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.al2o3 }}</div>
              <div class="text-sm text-neutral-gray font-medium">Al₂O₃</div>
            </div>
            <div *ngIf="specs.na2o" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.na2o }}</div>
              <div class="text-sm text-neutral-gray font-medium">Na₂O</div>
            </div>
            <div *ngIf="specs.k2o" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.k2o }}</div>
              <div class="text-sm text-neutral-gray font-medium">K₂O</div>
            </div>
            <div *ngIf="specs.cao" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.cao }}</div>
              <div class="text-sm text-neutral-gray font-medium">CaO</div>
            </div>
            <div *ngIf="specs.tio2" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.tio2 }}</div>
              <div class="text-sm text-neutral-gray font-medium">TiO₂</div>
            </div>
            <div *ngIf="specs.caco3" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-3xl font-bold text-accent-gold mb-2">{{ specs.caco3 }}</div>
              <div class="text-sm text-neutral-gray font-medium">CaCO₃</div>
            </div>
          </div>
        </div>
        
        <!-- Physical Properties Section -->
        <div>
          <div class="text-center mb-8">
            <h4 class="text-xl font-bold text-primary-black mb-2">Propriétés physiques</h4>
            <div class="w-16 h-1 bg-accent-gold mx-auto rounded-full"></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2" [innerHTML]="getGranulometrieWithBreaks()"></div>
              <div class="text-sm text-neutral-gray font-medium">Granulométrie</div>
            </div>
            <div class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.humidite }}</div>
              <div class="text-sm text-neutral-gray font-medium">Humidité</div>
            </div>
            <div *ngIf="specs.couleur" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.couleur }}</div>
              <div class="text-sm text-neutral-gray font-medium">Couleur</div>
            </div>
            <div class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.densite }}</div>
              <div class="text-sm text-neutral-gray font-medium">Densité</div>
            </div>
            <div *ngIf="specs.pointFusion" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.pointFusion }}</div>
              <div class="text-sm text-neutral-gray font-medium">Point de fusion</div>
            </div>
            <div *ngIf="specs.blancheur" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.blancheur }}</div>
              <div class="text-sm text-neutral-gray font-medium">Blancheur</div>
            </div>
            <div *ngIf="specs.ph" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.ph }}</div>
              <div class="text-sm text-neutral-gray font-medium">pH</div>
            </div>
            <div *ngIf="specs.resistance" class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-2xl font-bold text-primary-black mb-2">{{ specs.resistance }}</div>
              <div class="text-sm text-neutral-gray font-medium">Résistance</div>
            </div>
            <div class="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
              <div class="text-lg font-bold text-primary-black mb-2">{{ specs.packaging }}</div>
              <div class="text-sm text-neutral-gray font-medium">Packaging</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class SpecsTableComponent {
  @Input() specs!: ProductSpecs;

  getGranulometrieWithBreaks(): string {
    if (!this.specs.granulometrie) return '';
    return this.specs.granulometrie.replace(/\n/g, '<br>');
  }
}
