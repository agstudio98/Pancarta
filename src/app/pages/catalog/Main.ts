import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { CatalogService, Product } from './catalog.service';

@Component({
  selector: 'app-catalog-main',
  standalone: true,
  imports: [TranslateModule, CommonModule, LucideAngularModule],
  template: `
    <div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div *ngFor="let item of catalogService.paginatedProducts()" class="glass-card flex flex-col group overflow-hidden cursor-pointer" (click)="openModal(item)">
          <div class="h-40 bg-black/5 -m-6 mb-4 flex items-center justify-center relative overflow-hidden">
            <!-- Monochromatic Icon -->
            <div class="absolute inset-0 bg-gradient-to-br from-accent-light/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <lucide-icon [name]="item.icon" class="w-20 h-20 text-accent-light opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500"></lucide-icon>
          </div>
          <h3 class="text-lg font-bold mb-1 line-clamp-1">{{ item.name | translate }}</h3>
          <p class="text-sm opacity-70 mb-4 line-clamp-2">{{ item.desc | translate }}</p>
          <div class="flex justify-between items-center mt-auto">
            <span class="text-xl font-bold text-accent-light">$\{{ item.price }}</span>
            <button class="bg-accent-light text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors text-sm font-bold">
              {{ 'CATALOG.ADD_CART' | translate }}
            </button>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div *ngIf="catalogService.filteredProducts().length === 0" class="text-center py-20">
        <p class="text-2xl font-logo opacity-50">No se encontraron productos</p>
      </div>

      <!-- Pagination Control -->
      <div *ngIf="catalogService.totalPages() > 1" class="flex justify-center items-center gap-2 mt-12 pb-8">
        <button 
          (click)="catalogService.setPage(catalogService.currentPage() - 1)"
          [disabled]="catalogService.currentPage() === 1"
          class="p-2 rounded-lg bg-white/50 border border-gray-200 disabled:opacity-30 hover:bg-white transition-colors">
          <lucide-icon name="chevron-left" class="w-5 h-5"></lucide-icon>
        </button>

        <div class="flex gap-1 overflow-x-auto max-w-[200px] sm:max-w-none scrollbar-hide px-2">
          <button 
            *ngFor="let page of [].constructor(catalogService.totalPages()); let i = index"
            (click)="catalogService.setPage(i + 1)"
            [ngClass]="catalogService.currentPage() === (i + 1) ? 'bg-accent-light text-white border-accent-light' : 'bg-white/50 border-gray-200 hover:bg-white'"
            class="min-w-[40px] h-10 rounded-lg border font-bold transition-all">
            {{ i + 1 }}
          </button>
        </div>

        <button 
          (click)="catalogService.setPage(catalogService.currentPage() + 1)"
          [disabled]="catalogService.currentPage() === catalogService.totalPages()"
          class="p-2 rounded-lg bg-white/50 border border-gray-200 disabled:opacity-30 hover:bg-white transition-colors">
          <lucide-icon name="chevron-right" class="w-5 h-5"></lucide-icon>
        </button>
      </div>

      <!-- Modal -->
      <div *ngIf="selectedProduct" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" (click)="closeModal()"></div>
        <div class="glass-card bg-white w-full max-w-md relative z-10 animate-[float_0.3s_ease-out]">
          <button (click)="closeModal()" class="absolute top-4 right-4 text-gray-500 hover:text-black">
            ✕
          </button>
          <h3 class="text-2xl font-bold mb-4 font-logo">{{ 'CATALOG.CONFIRM' | translate }}</h3>

          <div class="flex items-center gap-4 mb-6 bg-black/5 p-4 rounded-xl">
            <div class="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <lucide-icon [name]="selectedProduct.icon" class="w-10 h-10 text-accent-light"></lucide-icon>
            </div>
            <div>
              <h4 class="font-bold text-lg">{{ selectedProduct.name | translate }}</h4>
              <p class="text-xl text-accent-light font-bold">$\{{ selectedProduct.price }}</p>
            </div>
          </div>

          <div class="flex justify-end gap-4">
            <button (click)="closeModal()" class="px-4 py-2 rounded font-bold hover:bg-black/5 transition-colors">Cancelar</button>
            <button (click)="confirmOrder()" class="btn-primary">Confirmar Pago</button>
          </div>
        </div>
      </div>
    </div>
  `
})export class Main {
  selectedProduct: Product | null = null;

  constructor(public catalogService: CatalogService) {}

  openModal(product: Product) {
    this.selectedProduct = product;
  }

  closeModal() {
    this.selectedProduct = null;
  }

  confirmOrder() {
    alert('Pedido confirmado: ' + this.selectedProduct?.name);
    this.closeModal();
  }
}