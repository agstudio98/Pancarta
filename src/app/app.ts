import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

@Component({
 selector: 'app-root',
 standalone: true,
 imports: [RouterOutlet, Navbar, Footer],
 template: `
 <div class="flex flex-col min-h-screen relative overflow-hidden cloudcore-bg">
 <!-- Decorative Background Elements for Cloudcore effect (Light Mode only) -->
 <div class="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/20 rounded-full blur-[120px] pointer-events-none animate-float"></div>
 <div class="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-cyan-400/20 rounded-full blur-[150px] pointer-events-none animate-float" style="animation-delay: -3s"></div>
 
 <!-- Subtle Noise Texture -->
 <div class="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0"></div>

 <app-navbar></app-navbar>
 <main class="flex-grow pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 relative">
 <router-outlet></router-outlet>
 </main>
 <app-footer></app-footer>
 </div>
 `
})
export class App {}