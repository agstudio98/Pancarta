import { Component } from '@angular/core';
import { Filter } from './catalog/Filter';
import { Main } from './catalog/Main';
import { TranslateModule } from '@ngx-translate/core';

@Component({
 selector: 'app-catalog',
 standalone: true,
 imports: [Filter, Main, TranslateModule],
 template: `
 <div class="py-8">
 <h1 class="text-5xl font-logo text-center text-accent-light mb-12">
 {{ 'CATALOG.TITLE' | translate }}
 </h1>
 <app-catalog-filter></app-catalog-filter>
 <app-catalog-main></app-catalog-main>
 </div>
 `
})
export class Catalog {}