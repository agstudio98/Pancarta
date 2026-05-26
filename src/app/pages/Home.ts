import { Component } from '@angular/core';
import { Main } from './home/main';
import { Who } from './home/who';
import { Slogans } from './home/slogans';
import { Timeline } from './home/timeline';
import { Top } from './home/top';
import { Events } from './home/events';
import { Pays } from './home/pays';
import { Carrousel } from './home/carrousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Main, Who, Slogans, Timeline, Top, Events, Pays, Carrousel],
  template: `
    <div class="space-y-24">
      <app-home-main></app-home-main>
      <app-home-who></app-home-who>
      <app-home-slogans></app-home-slogans>
      <app-home-carrousel></app-home-carrousel>
      <app-home-top></app-home-top>
      <app-home-events></app-home-events>
      <app-home-pays></app-home-pays>
      <app-home-timeline></app-home-timeline>
    </div>
  `
})
export class Home {}