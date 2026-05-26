import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-home-who',
 standalone: true,
 imports: [TranslateModule, LucideAngularModule],
 template: `
 <section class="py-16 my-12 relative z-10">
 <div class="glass-card flex flex-col md:flex-row items-center gap-12">
 <div class="w-full md:w-1/2 flex justify-center">
 <div class="w-64 h-64 rounded-full bg-gradient-to-tr from-blue-300 to-cyan-300 flex items-center justify-center shadow-2xl relative overflow-hidden group">
 <div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-0"></div>
 <lucide-icon name="info" class="w-24 h-24 text-white z-10 relative group-hover:scale-110 transition-transform duration-500"></lucide-icon>
 </div>
 </div>
 <div class="w-full md:w-1/2 text-center md:text-left">
 <h2 class="text-4xl font-logo text-accent-light mb-6">
 {{ 'HOME.WHO' | translate }}
 </h2>
 <p class="text-lg leading-relaxed opacity-90 border-l-4 border-accent-light pl-6">
 {{ 'HOME.WHO_DESC' | translate }}
 </p>
 </div>
 </div>
 </section>
 `
})
export class Who {}