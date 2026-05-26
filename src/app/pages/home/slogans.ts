import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-slogans',
  standalone: true,
  imports: [LucideAngularModule, TranslateModule],
  template: `
    <section class="py-12 my-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="glass-card flex flex-col items-center text-center group">
          <div class="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6 text-accent-light group-hover:-translate-y-2 transition-transform">
            <lucide-icon name="check-circle" class="w-8 h-8"></lucide-icon>
          </div>
          <h3 class="text-xl font-bold mb-3">{{ 'HOME.SLOGANS.QUALITY_TITLE' | translate }}</h3>
          <p class="opacity-80">{{ 'HOME.SLOGANS.QUALITY_DESC' | translate }}</p>
        </div>
        
        <div class="glass-card flex flex-col items-center text-center group">
          <div class="w-16 h-16 rounded-full bg-cyan-100 flex items-center justify-center mb-6 text-accent-light group-hover:-translate-y-2 transition-transform">
            <lucide-icon name="clock" class="w-8 h-8"></lucide-icon>
          </div>
          <h3 class="text-xl font-bold mb-3">{{ 'HOME.SLOGANS.OPEN_TITLE' | translate }}</h3>
          <p class="opacity-80">{{ 'HOME.SLOGANS.OPEN_DESC' | translate }}</p>
        </div>

        <div class="glass-card flex flex-col items-center text-center group">
          <div class="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6 text-accent-light group-hover:-translate-y-2 transition-transform">
            <lucide-icon name="map-pin" class="w-8 h-8"></lucide-icon>
          </div>
          <h3 class="text-xl font-bold mb-3">{{ 'HOME.SLOGANS.NEAR_TITLE' | translate }}</h3>
          <p class="opacity-80">{{ 'HOME.SLOGANS.NEAR_DESC' | translate }}</p>
        </div>
      </div>
    </section>
  `
})
export class Slogans {}