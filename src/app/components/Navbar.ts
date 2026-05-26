import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { Lenguage } from './Lenguage';
import { Soporte } from './Soporte';

@Component({
 selector: 'app-navbar',
 standalone: true,
 imports: [RouterLink, TranslateModule, LucideAngularModule, CommonModule, Lenguage, Soporte],
 template: `
 <nav class="nav-glass w-full fixed top-0 z-50">
 <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div class="flex justify-between items-center h-20">
 
 <!-- Logo -->
 <div class="flex-shrink-0 flex items-center">
 <a routerLink="/" class="text-3xl font-logo tracking-widest text-accent-light flex items-center gap-2">
 <lucide-icon name="shopping-cart" class="w-8 h-8"></lucide-icon>
 Pancarta
 </a>
 </div>

 <!-- Desktop Menu -->
 <div class="hidden md:flex items-center space-x-8">
 <a routerLink="/" class="font-bold hover:text-accent-light transition-colors">{{ 'NAVBAR.HOME' | translate }}</a>
 <a routerLink="/catalog" class="font-bold hover:text-accent-light transition-colors">{{ 'NAVBAR.CATALOG' | translate }}</a>
 </div>

 <!-- Right Icons -->
 <div class="hidden md:flex items-center space-x-2">
 <app-soporte></app-soporte>
 <app-lenguage></app-lenguage>
 <a routerLink="/user" class="p-2 rounded-full hover:bg-black/5 transition-colors flex items-center justify-center text-accent-light">
 <lucide-icon name="user" class="w-5 h-5"></lucide-icon>
 </a>
 </div>

 <!-- Mobile menu button -->
 <div class="md:hidden flex items-center">
 <button (click)="isMobileMenuOpen = !isMobileMenuOpen" class="p-2 rounded-md text-gray-700 hover:text-accent-light">
 <lucide-icon [name]="isMobileMenuOpen ? 'x' : 'info'" class="w-6 h-6"></lucide-icon>
 </button>
 </div>
 </div>
 </div>

 <!-- Mobile Menu -->
 <div *ngIf="isMobileMenuOpen" class="md:hidden glass border-t border-gray-200">
 <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
 <a routerLink="/" (click)="isMobileMenuOpen = false" class="block px-3 py-2 rounded-md text-base font-bold">{{ 'NAVBAR.HOME' | translate }}</a>
 <a routerLink="/catalog" (click)="isMobileMenuOpen = false" class="block px-3 py-2 rounded-md text-base font-bold">{{ 'NAVBAR.CATALOG' | translate }}</a>
 
 <div class="flex justify-center space-x-4 pt-4 border-t border-gray-200 w-full">
 <app-soporte></app-soporte>
 <app-lenguage></app-lenguage>
 <a routerLink="/user" (click)="isMobileMenuOpen = false" class="p-2 rounded-full hover:bg-black/5 transition-colors text-accent-light">
 <lucide-icon name="user" class="w-5 h-5"></lucide-icon>
 </a>
 </div>
 </div>
 </div>
 </nav>
 `
})
export class Navbar {
 isMobileMenuOpen = false;
}