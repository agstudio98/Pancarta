import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-home-events',
 standalone: true,
 imports: [TranslateModule, LucideAngularModule],
 template: `
 <section class="py-12 my-12">
 <h2 class="text-4xl font-logo text-center text-accent-light mb-12">
 {{ 'HOME.EVENTS' | translate }}
 </h2>
 <div class="glass-card bg-gradient-to-r from-blue-500/10 to-purple-500/10 ">
 <div class="flex flex-col md:flex-row items-center gap-8">
 <div class="w-24 h-24 rounded-2xl bg-accent-light flex flex-col items-center justify-center text-white shrink-0 shadow-lg">
 <span class="text-sm uppercase font-bold">{{ 'HOME.EVENTS_DATA.MONTH' | translate }}</span>
 <span class="text-3xl font-bold">{{ 'HOME.EVENTS_DATA.DAY' | translate }}</span>
 </div>
 <div class="flex-grow text-center md:text-left">
 <h3 class="text-2xl font-bold mb-2">{{ 'HOME.EVENTS_DATA.TITLE' | translate }}</h3>
 <p class="opacity-80">{{ 'HOME.EVENTS_DATA.DESC' | translate }}</p>
 </div>
 <div class="shrink-0">
 <button class="btn-primary">{{ 'HOME.EVENTS_DATA.DETAILS' | translate }}</button>
 </div>
 </div>
 </div>
 </section>
 `
})
export class Events {}