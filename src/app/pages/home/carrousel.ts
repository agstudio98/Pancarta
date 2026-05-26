import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-carrousel',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <section class="py-12 my-12 relative overflow-hidden rounded-2xl glass-card p-0 h-64 md:h-96">
      <div *ngFor="let slide of slides; let i = index" 
           class="absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center justify-center bg-gradient-to-r"
           [ngClass]="[slide.bg, currentIndex === i ? 'opacity-100 z-10' : 'opacity-0 z-0']">
        <div class="absolute inset-0 bg-black/10 z-0"></div>
        <div class="z-10 text-center px-4">
          <h3 class="text-3xl md:text-5xl font-logo text-white mb-4 drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700">{{ slide.title | translate }}</h3>
          <p class="text-xl text-white drop-shadow-md font-bold animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-200">{{ slide.desc | translate }}</p>
        </div>
      </div>
      
      <!-- Dots -->
      <div class="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
        <button *ngFor="let slide of slides; let i = index" 
                (click)="setIndex(i)"
                class="w-3 h-3 rounded-full transition-all duration-300"
                [ngClass]="currentIndex === i ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/70'">
        </button>
      </div>
    </section>
  `
})
export class Carrousel implements OnInit, OnDestroy {
  currentIndex = 0;
  intervalId: any;
  slides = [
    { title: 'HOME.CARROUSEL.SLIDE1_TITLE', desc: 'HOME.CARROUSEL.SLIDE1_DESC', bg: 'from-green-400 to-cyan-500' },
    { title: 'HOME.CARROUSEL.SLIDE2_TITLE', desc: 'HOME.CARROUSEL.SLIDE2_DESC', bg: 'from-purple-500 to-indigo-600' },
    { title: 'HOME.CARROUSEL.SLIDE3_TITLE', desc: 'HOME.CARROUSEL.SLIDE3_DESC', bg: 'from-pink-500 to-rose-500' }
  ];

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  startAutoPlay() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    }, 5000);
  }

  stopAutoPlay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  setIndex(index: number) {
    this.currentIndex = index;
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}