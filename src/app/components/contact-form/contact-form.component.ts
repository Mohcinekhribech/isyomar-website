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
        class="w-full btn-contact disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <span *ngIf="!isSubmitting">Envoyer via WhatsApp</span>
        <span *ngIf="isSubmitting">Préparation...</span>
        <svg *ngIf="!isSubmitting" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      </button>
    </form>
  `,
  styles: []
})
export class ContactFormComponent {
  contactForm: FormGroup;
  isSubmitting = false;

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
      
      // Préparer le message WhatsApp avec les données du formulaire
      const formData = this.contactForm.value;
      const whatsappMessage = this.formatWhatsAppMessage(formData);
      
      // Rediriger vers WhatsApp avec le message formaté
      const whatsappUrl = `https://wa.me/2120638043946?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');
      
      // Réinitialiser le formulaire après un court délai
      setTimeout(() => {
        this.isSubmitting = false;
        this.contactForm.reset();
      }, 1000);
    }
  }

  private formatWhatsAppMessage(formData: any): string {
    const countryNames: { [key: string]: string } = {
      'MA': 'Maroc',
      'DZ': 'Algérie', 
      'TN': 'Tunisie',
      'EG': 'Égypte',
      'SA': 'Arabie Saoudite',
      'AE': 'Émirats Arabes Unis',
      'FR': 'France',
      'ES': 'Espagne',
      'IT': 'Italie',
      'DE': 'Allemagne',
      'other': 'Autre'
    };

    const subjectNames: { [key: string]: string } = {
      'devis': 'Demande de devis',
      'info': 'Demande d\'information',
      'echantillon': 'Demande d\'échantillon',
      'partenariat': 'Partenariat commercial',
      'autre': 'Autre'
    };

    let message = `🟢 *NOUVELLE DEMANDE DE CONTACT ISYOMAR*\n\n`;
    message += `👤 *Nom:* ${formData.name}\n`;
    message += `📧 *Email:* ${formData.email}\n`;
    message += `📞 *Téléphone:* ${formData.phone}\n`;
    
    if (formData.country) {
      message += `🌍 *Pays:* ${countryNames[formData.country] || formData.country}\n`;
    }
    
    message += `📋 *Sujet:* ${subjectNames[formData.subject] || formData.subject}\n\n`;
    message += `💬 *Message:*\n${formData.message}\n\n`;
    message += `_Message envoyé depuis le site web ISYOMAR_`;

    return message;
  }
}
