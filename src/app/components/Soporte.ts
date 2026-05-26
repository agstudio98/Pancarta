import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
 selector: 'app-soporte',
 standalone: true,
 imports: [RouterLink, LucideAngularModule],
 template: `
 <a 
 routerLink="/support"
 class="p-2 rounded-full hover:bg-black/5 transition-colors flex items-center justify-center text-accent-light "
 title="Soporte">
 <lucide-icon name="message-circle" class="w-5 h-5"></lucide-icon>
 </a>
 `
})
export class Soporte {}