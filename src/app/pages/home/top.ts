import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-home-top',
  standalone: true,
  imports: [TranslateModule, CommonModule, LucideAngularModule],
  template: `
    <section class="py-12 my-12">
      <h2 class="text-4xl font-logo text-center text-accent-light mb-12">
        {{ 'HOME.TOP' | translate }}
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div *ngFor="let item of topProducts" class="glass-card flex flex-col group overflow-hidden cursor-pointer relative">
          <div class="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-20 shadow-lg animate-pulse">-20%</div>
          <div class="h-48 bg-black/5 -m-6 mb-4 flex items-center justify-center relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-accent-light/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <lucide-icon [name]="item.icon" class="w-24 h-24 text-accent-light opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500"></lucide-icon>
          </div>
          <h3 class="text-xl font-bold mb-2">{{ item.name | translate }}</h3>
          <div class="flex justify-between items-center mt-auto">
            <span class="text-2xl font-bold text-accent-light">$\{{ item.price }}</span>
            <button class="btn-primary text-sm">
              {{ 'HOME.GO' | translate }}
            </button>
          </div>
        </div>
      </div>
    </section>
  `
})
export class Top {
  topProducts = [
    { name: 'PRODUCTS.YERBA.NAME', price: 2500, icon: 'leaf' },
    { name: 'PRODUCTS.SUGAR.NAME', price: 1210, icon: 'package-2' },
    { name: 'PRODUCTS.OIL.NAME', price: 1820, icon: 'droplets' },
    { name: 'PRODUCTS.PASTA.NAME', price: 930, icon: 'utensils' },
    { name: 'PRODUCTS.COFFEE.NAME', price: 4500, icon: 'coffee' },
    { name: 'PRODUCTS.COOKIES.NAME', price: 700, icon: 'cookie' }
  ];
}