import { Component } from '@angular/core';
import { Filter } from './support/Filter';
import { Chat } from './support/Chat';
import { TranslateModule } from '@ngx-translate/core';

@Component({
 selector: 'app-support',
 standalone: true,
 imports: [Filter, Chat, TranslateModule],
 template: `
 <div class="py-8 max-w-4xl mx-auto">
 <h1 class="text-5xl font-logo text-center text-accent-light mb-12">
 {{ 'SUPPORT.TITLE' | translate }}
 </h1>
 
 <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
 <div class="md:col-span-1">
 <app-support-filter></app-support-filter>
 </div>
 <div class="md:col-span-2">
 <app-support-chat></app-support-chat>
 </div>
 </div>
 </div>
 `
})
export class Support {}