import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="name" class="block text-sm font-medium text-primary-black mb-2">
            Nom complet *
          </label>
          <input
            type="text"
            id="name"
            formControlName="name"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-colors"
            [class.border-red-500]="contactForm.get('name')?.invalid && contactForm.get('name')?.touched"
          >
          <div *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched" class="text-red-500 text-sm mt-1">
            Le nom est requis
          </div>
        </div>
        
        <div>
          <label for="email" class="block text-sm font-medium text-primary-black mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            formControlName="email"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-colors"
            [class.border-red-500]="contactForm.get('email')?.invalid && contactForm.get('email')?.touched"
          >
          <div *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched" class="text-red-500 text-sm mt-1">
            <span *ngIf="contactForm.get('email')?.errors?.['required']">L'email est requis</span>
            <span *ngIf="contactForm.get('email')?.errors?.['email']">Format d'email invalide</span>
          </div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="phone" class="block text-sm font-medium text-primary-black mb-2">
            Téléphone *
          </label>
          <input
            type="tel"
            id="phone"
            formControlName="phone"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-colors"
            [class.border-red-500]="contactForm.get('phone')?.invalid && contactForm.get('phone')?.touched"
          >
          <div *ngIf="contactForm.get('phone')?.invalid && contactForm.get('phone')?.touched" class="text-red-500 text-sm mt-1">
            Le téléphone est requis
          </div>
        </div>
        
        <div>
          <label for="country" class="block text-sm font-medium text-primary-black mb-2">
            Pays
          </label>
          <select
            id="country"
            formControlName="country"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-colors"
          >
            <option value="">Sélectionner un pays</option>
            <option value="MA">Maroc</option>
            <option value="DZ">Algérie</option>
            <option value="TN">Tunisie</option>
            <option value="EG">Égypte</option>
            <option value="SA">Arabie Saoudite</option>
            <option value="AE">Émirats Arabes Unis</option>
            <option value="FR">France</option>
            <option value="ES">Espagne</option>
            <option value="IT">Italie</option>
            <option value="DE">Allemagne</option>
            <option value="other">Autre</option>
          </select>
        </div>
      </div>
      
      <div>
        <label for="subject" class="block text-sm font-medium text-primary-black mb-2">
          Sujet *
        </label>
        <select
          id="subject"
          formControlName="subject"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-colors"
          [class.border-red-500]="contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched"
        >
          <option value="">Sélectionner un sujet</option>
          <option value="devis">Demande de devis</option>
          <option value="info">Demande d'information</option>
          <option value="echantillon">Demande d'échantillon</option>
          <option value="partenariat">Partenariat commercial</option>
          <option value="autre">Autre</option>
        </select>
        <div *ngIf="contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched" class="text-red-500 text-sm mt-1">
          Le sujet est requis
        </div>
      </div>
      
      <div>
        <label for="message" class="block text-sm font-medium text-primary-black mb-2">
          Message *
        </label>
        <textarea
          id="message"
          formControlName="message"
          rows="5"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-colors resize-none"
          [class.border-red-500]="contactForm.get('message')?.invalid && contactForm.get('message')?.touched"
          placeholder="Décrivez votre projet ou vos besoins..."
        ></textarea>
        <div *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched" class="text-red-500 text-sm mt-1">
          Le message est requis
        </div>
      </div>
      
      <div class="flex items-center">
        <input
          type="checkbox"
          id="consent"
          formControlName="consent"
          class="h-4 w-4 text-accent-gold focus:ring-accent-gold border-gray-300 rounded"
        >
        <label for="consent" class="ml-2 block text-sm text-neutral-gray">
          J'accepte que mes données soient utilisées pour répondre à ma demande *
        </label>
      </div>
      <div *ngIf="contactForm.get('consent')?.invalid && contactForm.get('consent')?.touched" class="text-red-500 text-sm">
        Vous devez accepter l'utilisation de vos données
      </div>
      
      <button
        type="submit"
        [disabled]="contactForm.invalid || isSubmitting"
        class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span *ngIf="!isSubmitting">Envoyer le message</span>
        <span *ngIf="isSubmitting">Envoi en cours...</span>
      </button>
      
      <div *ngIf="showSuccess" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
        <div class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
          Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.
        </div>
      </div>
    </form>
  `,
  styles: []
})
export class ContactFormComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  showSuccess = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      country: [''],
      subject: ['', Validators.required],
      message: ['', Validators.required],
      consent: [false, Validators.requiredTrue]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      
      // Simuler l'envoi du formulaire
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccess = true;
        this.contactForm.reset();
        
        // Masquer le message de succès après 5 secondes
        setTimeout(() => {
          this.showSuccess = false;
        }, 5000);
      }, 2000);
    }
  }
}
