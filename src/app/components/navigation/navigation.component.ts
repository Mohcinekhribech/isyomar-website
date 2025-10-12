import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="bg-primary-white shadow-lg sticky top-0 z-40">
      <div class="container-custom">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <a routerLink="/" class="flex items-center">
              <img src="assets/logo.png" alt="ISYOMAR Logo" class="w-auto h-16 mr-3 object-contain">
            </a>
          </div>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:block">
            <div class="ml-10 flex items-baseline space-x-8">
              <a 
                *ngFor="let item of menuItems" 
                [routerLink]="item.link"
                routerLinkActive="text-accent-gold"
                [routerLinkActiveOptions]="{exact: item.exact}"
                class="text-primary-black hover:text-accent-gold px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                {{ item.label }}
              </a>
            </div>
          </div>
          
          <!-- CTA Button -->
          <div class="hidden md:block">
            <a routerLink="/contact" class="btn-contact">
              Contact
            </a>
          </div>
          
          <!-- Mobile menu button -->
          <div class="md:hidden">
            <button 
              (click)="toggleMobileMenu()"
              class="text-primary-black hover:text-accent-gold focus:outline-none focus:text-accent-gold"
              aria-label="Menu"
            >
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path *ngIf="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                <path *ngIf="isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <!-- Mobile Navigation -->
      <div *ngIf="isMobileMenuOpen" class="md:hidden bg-primary-white border-t border-gray-200">
        <div class="px-2 pt-2 pb-3 space-y-1">
          <a 
            *ngFor="let item of menuItems" 
            [routerLink]="item.link"
            routerLinkActive="text-accent-gold bg-gray-50"
            [routerLinkActiveOptions]="{exact: item.exact}"
            (click)="closeMobileMenu()"
            class="text-primary-black hover:text-accent-gold block px-3 py-2 text-base font-medium transition-colors duration-200"
          >
            {{ item.label }}
          </a>
          <a 
            routerLink="/contact" 
            (click)="closeMobileMenu()"
            class="btn-contact block text-center mx-3 mt-4"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: []
})
export class NavigationComponent {
  isMobileMenuOpen = false;
  
  menuItems = [
    { label: 'Accueil', link: '/', exact: true },
    { label: 'Produits', link: '/produits', exact: false },
    { label: 'Services', link: '/services', exact: false },
    { label: 'Applications', link: '/applications', exact: false },
    { label: 'Qualité & HSE', link: '/qualite-hse', exact: false },
    { label: 'À propos', link: '/a-propos', exact: false }
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
}
