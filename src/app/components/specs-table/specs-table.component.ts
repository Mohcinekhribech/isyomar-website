import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductSpecs } from '../../models/product.model';

@Component({
  selector: 'app-specs-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-lg overflow-hidden">
      <div class="bg-primary-black text-primary-white px-6 py-4">
        <h3 class="text-xl font-semibold">Spécifications techniques</h3>
      </div>
      <div class="p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div *ngIf="specs.sio2" class="space-y-4">
            <h4 class="font-semibold text-primary-black mb-4">Analyse chimique</h4>
            <div class="space-y-3">
              <div *ngIf="specs.sio2" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">SiO₂</span>
                <span class="font-medium text-primary-black">{{ specs.sio2 }}</span>
              </div>
              <div *ngIf="specs.fe2o3" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Fe₂O₃</span>
                <span class="font-medium text-primary-black">{{ specs.fe2o3 }}</span>
              </div>
              <div *ngIf="specs.al2o3" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Al₂O₃</span>
                <span class="font-medium text-primary-black">{{ specs.al2o3 }}</span>
              </div>
              <div *ngIf="specs.na2o" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Na₂O</span>
                <span class="font-medium text-primary-black">{{ specs.na2o }}</span>
              </div>
              <div *ngIf="specs.k2o" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">K₂O</span>
                <span class="font-medium text-primary-black">{{ specs.k2o }}</span>
              </div>
              <div *ngIf="specs.cao" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">CaO</span>
                <span class="font-medium text-primary-black">{{ specs.cao }}</span>
              </div>
              <div *ngIf="specs.tio2" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">TiO₂</span>
                <span class="font-medium text-primary-black">{{ specs.tio2 }}</span>
              </div>
              <div *ngIf="specs.caco3" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">CaCO₃</span>
                <span class="font-medium text-primary-black">{{ specs.caco3 }}</span>
              </div>
            </div>
          </div>
          
          <div class="space-y-4">
            <h4 class="font-semibold text-primary-black mb-4">Propriétés physiques</h4>
            <div class="space-y-3">
              <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Granulométrie</span>
                <span class="font-medium text-primary-black">{{ specs.granulometrie }}</span>
              </div>
              <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Humidité</span>
                <span class="font-medium text-primary-black">{{ specs.humidite }}</span>
              </div>
              <div *ngIf="specs.couleur" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Couleur</span>
                <span class="font-medium text-primary-black">{{ specs.couleur }}</span>
              </div>
              <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Densité</span>
                <span class="font-medium text-primary-black">{{ specs.densite }}</span>
              </div>
              <div *ngIf="specs.pointFusion" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Point de fusion</span>
                <span class="font-medium text-primary-black">{{ specs.pointFusion }}</span>
              </div>
              <div *ngIf="specs.blancheur" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Blancheur</span>
                <span class="font-medium text-primary-black">{{ specs.blancheur }}</span>
              </div>
              <div *ngIf="specs.ph" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">pH</span>
                <span class="font-medium text-primary-black">{{ specs.ph }}</span>
              </div>
              <div *ngIf="specs.types" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Types</span>
                <span class="font-medium text-primary-black">{{ specs.types }}</span>
              </div>
              <div *ngIf="specs.couleurs" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Couleurs</span>
                <span class="font-medium text-primary-black">{{ specs.couleurs }}</span>
              </div>
              <div *ngIf="specs.resistance" class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Résistance</span>
                <span class="font-medium text-primary-black">{{ specs.resistance }}</span>
              </div>
              <div class="flex justify-between items-center py-2 border-b border-gray-100">
                <span class="text-neutral-gray">Packaging</span>
                <span class="font-medium text-primary-black">{{ specs.packaging }}</span>
              </div>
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
}
