import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-home-timeline',
 standalone: true,
 imports: [TranslateModule, LucideAngularModule],
 template: `
 <section class="py-12 my-12">
 <h2 class="text-4xl font-logo text-center text-accent-light mb-12">
 {{ 'HOME.TIMELINE' | translate }}
 </h2>
 <div class="relative border-l-4 border-accent-light ml-4 md:ml-1/2">
 
 <div class="mb-10 ml-6 relative">
 <div class="absolute -left-[35px] w-6 h-6 bg-accent-light rounded-full border-4 border-white "></div>
 <div class="glass-card">
 <h3 class="text-xl font-bold mb-2">{{ 'HOME.TIMELINE_DATA.ITEM1_TITLE' | translate }}</h3>
 <p class="opacity-80">{{ 'HOME.TIMELINE_DATA.ITEM1_DESC' | translate }}</p>
 </div>
 </div>

 <div class="mb-10 ml-6 relative">
 <div class="absolute -left-[35px] w-6 h-6 bg-accent-light rounded-full border-4 border-white "></div>
 <div class="glass-card">
 <h3 class="text-xl font-bold mb-2">{{ 'HOME.TIMELINE_DATA.ITEM2_TITLE' | translate }}</h3>
 <p class="opacity-80">{{ 'HOME.TIMELINE_DATA.ITEM2_DESC' | translate }}</p>
 </div>
 </div>

 <div class="ml-6 relative">
 <div class="absolute -left-[35px] w-6 h-6 bg-accent-light rounded-full border-4 border-white "></div>
 <div class="glass-card">
 <h3 class="text-xl font-bold mb-2">{{ 'HOME.TIMELINE_DATA.ITEM3_TITLE' | translate }}</h3>
 <p class="opacity-80">{{ 'HOME.TIMELINE_DATA.ITEM3_DESC' | translate }}</p>
 </div>
 </div>

 </div>
 </section>
 `
})
export class Timeline {}