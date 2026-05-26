import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-support-filter',
 standalone: true,
 imports: [TranslateModule, CommonModule, LucideAngularModule],
 template: `
 <div class="glass-card mb-8">
 <h3 class="text-xl font-bold mb-6 font-logo text-accent-light ">
 {{ 'SUPPORT.HISTORY' | translate }}
 </h3>
 <div class="space-y-4">
 <div *ngFor="let item of claims" class="p-4 rounded-xl bg-black/5 flex items-start gap-4 hover:bg-black/10 transition-colors">
 <lucide-icon [name]="item.status === 'SUPPORT.STATUS_RESOLVED' ? 'check-circle' : 'clock'" 
 [class]="item.status === 'SUPPORT.STATUS_RESOLVED' ? 'text-green-500' : 'text-orange-500'"></lucide-icon>
 <div>
 <h4 class="font-bold">{{ item.title | translate }}</h4>
 <p class="text-sm opacity-70 mb-1">{{ 'SUPPORT.CLAIM_PREFIX' | translate }} #{{ item.id }} - {{ item.date }}</p>
 <span class="text-xs font-bold px-2 py-1 rounded-full" 
 [ngClass]="item.status === 'SUPPORT.STATUS_RESOLVED' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'">
 {{ item.status | translate }}
 </span>
 </div>
 </div>
 </div>
 </div>
 `
})
export class Filter {
  claims = [
    { id: '8910', title: 'SUPPORT.CLAIMS.BAD_CONDITION', date: '01/04/2026', status: 'SUPPORT.STATUS_REVIEW' },
    { id: '8842', title: 'SUPPORT.CLAIMS.DELIVERY_DELAY', date: '15/03/2026', status: 'SUPPORT.STATUS_RESOLVED' }
  ];
}