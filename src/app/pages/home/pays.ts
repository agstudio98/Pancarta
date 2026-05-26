import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
 selector: 'app-home-pays',
 standalone: true,
 imports: [TranslateModule, CommonModule],
 template: `
 <section class="py-12 my-12">
 <h2 class="text-4xl font-logo text-center text-accent-light mb-12">
 {{ 'HOME.PAYS' | translate }}
 </h2>
 <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
 <div class="glass-card flex flex-col items-center justify-center text-center py-8 hover:bg-blue-50 ">
 <div class="text-4xl font-bold text-accent-light mb-2">VISA</div>
 <span class="text-sm font-bold opacity-80">Crédito / Débito</span>
 </div>
 <div class="glass-card flex flex-col items-center justify-center text-center py-8 hover:bg-blue-50 ">
 <div class="text-4xl font-bold text-accent-light mb-2">MC</div>
 <span class="text-sm font-bold opacity-80">MasterCard</span>
 </div>
 <div class="glass-card flex flex-col items-center justify-center text-center py-8 hover:bg-blue-50 ">
 <div class="text-4xl font-bold text-blue-500 mb-2">MP</div>
 <span class="text-sm font-bold opacity-80">Mercado Pago</span>
 </div>
 <div class="glass-card flex flex-col items-center justify-center text-center py-8 hover:bg-blue-50 ">
 <div class="text-4xl font-bold text-green-500 mb-2">EFVO</div>
 <span class="text-sm font-bold opacity-80">10% Descuento</span>
 </div>
 </div>
 </section>
 `
})
export class Pays {}