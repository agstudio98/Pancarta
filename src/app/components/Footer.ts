import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-footer',
 standalone: true,
 imports: [TranslateModule, LucideAngularModule],
 template: `
 <footer class="glass border-t border-gray-200 py-12 mt-16 z-10 relative">
 <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
 
 <div class="flex flex-col items-center md:items-start">
 <span class="text-3xl font-logo tracking-widest text-accent-light mb-4 flex items-center gap-2">
 <lucide-icon name="shopping-cart" class="w-6 h-6"></lucide-icon>
 Pancarta
 </span>
 <p class="text-sm opacity-80 mb-2">Av. Tafi 500, Alta Córdoba</p>
 <p class="text-sm opacity-80 mb-2">{{ 'HOME.SLOGAN' | translate }}</p>
 </div>

 <div class="flex flex-col items-center md:items-start">
 <h3 class="text-lg font-bold mb-4">{{ 'FOOTER.LINKS' | translate }}</h3>
 <ul class="space-y-2 opacity-80">
 <li><a href="/" class="hover:text-accent-light transition-colors">{{ 'NAVBAR.HOME' | translate }}</a></li>
 <li><a href="/catalog" class="hover:text-accent-light transition-colors">{{ 'NAVBAR.CATALOG' | translate }}</a></li>
 <li><a href="/support" class="hover:text-accent-light transition-colors">{{ 'NAVBAR.SUPPORT' | translate }}</a></li>
 </ul>
 </div>

 <div class="flex flex-col items-center md:items-start">
 <h3 class="text-lg font-bold mb-4">{{ 'FOOTER.SOCIAL' | translate }}</h3>
 <div class="flex space-x-4">
 <a href="#" class="p-2 rounded-full hover:bg-black/5 transition-colors text-accent-light ">
 <lucide-icon name="globe" class="w-5 h-5"></lucide-icon>
 </a>
 </div>
 </div>
 </div>
 
 <div class="mt-8 pt-8 border-t border-gray-200 text-center opacity-60 text-sm">
 <p>{{ 'FOOTER.RIGHTS' | translate }}</p>
 </div>
 </footer>
 `
})
export class Footer {}