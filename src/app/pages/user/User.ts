import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [TranslateModule, CommonModule, LucideAngularModule],
  template: `
    <div class="min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8 glass-card">
        <div class="text-center">
          <lucide-icon name="user" class="mx-auto h-12 w-12 text-accent-light"></lucide-icon>
          <h2 class="mt-6 text-3xl font-logo text-accent-light">{{ (isLogin ? 'USER.LOGIN' : 'USER.SIGNUP') | translate }}</h2>
          <p class="mt-2 text-sm opacity-70">
            {{ (isLogin ? 'USER.LOGIN_DESC' : 'USER.LOGIN_DESC') | translate }}
          </p>
        </div>
        
        <form class="mt-8 space-y-6" (submit)="$event.preventDefault()">
          <div class="space-y-4">
            <div *ngIf="!isLogin">
              <label for="name" class="sr-only">{{ 'USER.NAME' | translate }}</label>
              <input id="name" type="text" [placeholder]="'USER.NAME' | translate" 
                     class="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all">
            </div>
            
            <div>
              <label for="email-address" class="sr-only">{{ 'USER.EMAIL' | translate }}</label>
              <input id="email-address" type="email" autocomplete="email" required [placeholder]="'USER.EMAIL' | translate"
                     class="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all">
            </div>
            
            <div>
              <label for="password" class="sr-only">{{ 'USER.PASSWORD' | translate }}</label>
              <input id="password" type="password" autocomplete="current-password" required [placeholder]="'USER.PASSWORD' | translate"
                     class="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all">
            </div>
          </div>

          <div>
            <button type="submit" class="btn-primary w-full py-3 flex justify-center">
              {{ 'USER.CONTINUE' | translate }}
            </button>
          </div>

          <div class="text-center">
            <button (click)="isLogin = !isLogin" class="text-sm font-bold text-accent-light hover:underline transition-all">
              {{ (isLogin ? 'USER.SWITCH_SIGNUP' : 'USER.SWITCH_LOGIN') | translate }}
            </button>
          </div>

          <div class="relative py-4">
            <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-200"></div></div>
            <div class="relative flex justify-center text-sm"><span class="px-2 bg-white/0 text-gray-500">Or</span></div>
          </div>

          <button class="w-full py-3 px-4 rounded-xl border border-gray-200 bg-white/50 hover:bg-white transition-all flex items-center justify-center gap-3 font-bold">
            <lucide-icon name="globe" class="w-5 h-5"></lucide-icon>
            {{ 'USER.LOGIN_BTN' | translate }}
          </button>
        </form>
      </div>
    </div>
  `
})
export class User {
  isLogin = true;
}
