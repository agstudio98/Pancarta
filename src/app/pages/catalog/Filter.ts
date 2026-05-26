import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { CatalogService } from './catalog.service';

@Component({
  selector: 'app-catalog-filter',
  standalone: true,
  imports: [TranslateModule, LucideAngularModule, CommonModule],
  template: `
    <div class="glass-card mb-8 sticky top-24 z-40">
      <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
        <h3 class="text-xl font-bold font-logo text-accent-light">
          {{ 'CATALOG.FILTER' | translate }}
        </h3>

        <div class="flex-grow max-w-md w-full relative flex items-center">
          <lucide-icon name="search" class="absolute left-3 w-5 h-5 text-gray-400 pointer-events-none"></lucide-icon>
          <input 
            type="text" 
            [placeholder]="'CATALOG.SEARCH_PLACEHOLDER' | translate" 
            (input)="onSearch($event)"
            class="w-full bg-white/50 border border-gray-200 rounded-lg px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-accent-light transition-all text-text-light"
          >
        </div>

        <div class="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <!-- Todos -->
          <button 
            (click)="catalogService.setCategory('todos')"
            [ngClass]="catalogService.selectedCategory() === 'todos' ? 'bg-accent-light text-white' : 'bg-black/5 hover:bg-black/10 text-gray-600'"
            class="p-2.5 rounded-xl transition-all font-bold group relative flex items-center justify-center min-w-[44px]"
            title="Todos">
            <lucide-icon name="package" class="w-6 h-6"></lucide-icon>
            <span class="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Todos</span>
          </button>

          <!-- Almacén (Shopping Bag) -->
          <button 
            (click)="catalogService.setCategory('almacen')"
            [ngClass]="catalogService.selectedCategory() === 'almacen' ? 'bg-accent-light text-white' : 'bg-black/5 hover:bg-black/10 text-gray-600'"
            class="p-2.5 rounded-xl transition-all font-bold group relative flex items-center justify-center min-w-[44px]"
            title="Almacén">
            <lucide-icon name="shopping-bag" class="w-6 h-6"></lucide-icon>
            <span class="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Almacén</span>
          </button>

          <!-- Limpieza (Trash/Broom equivalent) -->
          <button 
            (click)="catalogService.setCategory('limpieza')"
            [ngClass]="catalogService.selectedCategory() === 'limpieza' ? 'bg-accent-light text-white' : 'bg-black/5 hover:bg-black/10 text-gray-600'"
            class="p-2.5 rounded-xl transition-all font-bold group relative flex items-center justify-center min-w-[44px]"
            title="Limpieza">
            <lucide-icon name="sparkles" class="w-6 h-6"></lucide-icon>
            <span class="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Limpieza</span>
          </button>

          <!-- Higiene (User/Heart) -->
          <button 
            (click)="catalogService.setCategory('higiene')"
            [ngClass]="catalogService.selectedCategory() === 'higiene' ? 'bg-accent-light text-white' : 'bg-black/5 hover:bg-black/10 text-gray-600'"
            class="p-2.5 rounded-xl transition-all font-bold group relative flex items-center justify-center min-w-[44px]"
            title="Higiene">
            <lucide-icon name="heart" class="w-6 h-6"></lucide-icon>
            <span class="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Higiene</span>
          </button>
        </div>
      </div>
    </div>
  `
})
export class Filter {
  constructor(public catalogService: CatalogService) {}

  onSearch(event: any) {
    this.catalogService.setSearchQuery(event.target.value);
  }
}