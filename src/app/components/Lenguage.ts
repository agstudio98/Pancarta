import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';

@Component({
 selector: 'app-lenguage',
 standalone: true,
 imports: [LucideAngularModule, CommonModule],
 template: `
 <button 
 (click)="toggleLanguage()" 
 class="p-2 rounded-full hover:bg-black/5 transition-colors flex items-center justify-center relative group"
 title="Cambiar Idioma">
 <lucide-icon name="globe" class="w-5 h-5 text-accent-light "></lucide-icon>
 <span class="absolute -bottom-8 bg-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity shadow-md border border-gray-200 ">
 {{ currentLang | uppercase }}
 </span>
 </button>
 `
})
export class Lenguage {
 private translate = inject(TranslateService);
 currentLang = 'es';

 constructor() {
 this.translate.addLangs(['es', 'en']);
 this.translate.setDefaultLang('es');
 this.currentLang = this.translate.getBrowserLang()?.match(/en|es/) ? this.translate.getBrowserLang()! : 'es';
 this.translate.use(this.currentLang);
 }

 toggleLanguage() {
 this.currentLang = this.currentLang === 'es' ? 'en' : 'es';
 this.translate.use(this.currentLang);
 }
}