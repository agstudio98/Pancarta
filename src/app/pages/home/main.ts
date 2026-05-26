import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { RouterLink } from '@angular/router';

@Component({
 selector: 'app-home-main',
 standalone: true,
 imports: [TranslateModule, LucideAngularModule, RouterLink],
 template: `
 <section class="min-h-[70vh] flex flex-col items-center justify-center text-center relative z-10 pt-12">
 <div class="animate-float mb-8">
 <div class="w-32 h-32 glass rounded-full flex items-center justify-center mx-auto shadow-2xl bg-gradient-to-tr from-cyan-400/30 to-blue-500/30 border border-white/40 ">
 <lucide-icon name="shopping-cart" class="w-16 h-16 text-accent-light "></lucide-icon>
 </div>
 </div>
 
 <h1 class="text-6xl md:text-8xl font-logo tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-blue-600 mb-6 drop-shadow-sm">
 Pancarta
 </h1>
 
 <p class="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto font-medium mb-10 leading-relaxed">
 {{ 'HOME.SLOGAN' | translate }}
 </p>

 <div class="flex gap-4">
   <a routerLink="/catalog" class="btn-primary text-lg px-8 py-3 flex items-center gap-2 group">
     <lucide-icon name="package" class="w-5 h-5 group-hover:rotate-12 transition-transform"></lucide-icon>
     {{ 'HOME.VIEW_CATALOG' | translate }}
   </a>
 </div> </section>
 `
})
export class Main {}