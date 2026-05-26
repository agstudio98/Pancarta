import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-support-chat',
 standalone: true,
 imports: [TranslateModule, CommonModule, LucideAngularModule],
 template: `
 <div class="glass-card h-[500px] flex flex-col">
 <h3 class="text-xl font-bold mb-4 font-logo text-accent-light border-b border-gray-200 pb-4">
 {{ 'SUPPORT.CHAT' | translate }}
 </h3>
 
 <div class="flex-grow overflow-y-auto mb-4 space-y-4 p-2">
   <div class="flex justify-start">
     <div class="max-w-[80%] bg-black/5 dark:bg-white/10 rounded-2xl rounded-tl-none p-3 shadow-sm">
       <p class="text-sm">{{ 'SUPPORT.CHAT_WELCOME' | translate }}</p>
       <span class="text-xs opacity-60 dark:opacity-40 mt-1 block">10:00 AM</span>
     </div>
   </div>
 </div>

 <div class="relative mt-auto">
 <input type="text" [placeholder]="'SUPPORT.MSG_PLACEHOLDER' | translate" 
 class="w-full bg-white/50 border border-gray-200 rounded-full px-6 py-3 pr-16 focus:outline-none focus:ring-2 focus:ring-accent-light transition-all text-text-light ">
 <button class="absolute right-2 top-1.5 p-2 bg-accent-light text-white rounded-full hover:scale-105 transition-transform flex items-center justify-center">
 <lucide-icon name="message-circle" class="w-5 h-5"></lucide-icon>
 </button>
 </div>
 </div>
 `
})
export class Chat {}