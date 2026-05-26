import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HttpClient, provideHttpClient, withFetch } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader, provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { LucideAngularModule, Search, User, Globe, Sun, Moon, Home, Package, Info, CheckCircle, Clock, Calendar, MessageCircle, MapPin, X, ShoppingCart, ShoppingBag, Sparkles, Heart, Leaf, Package2, Droplets, Utensils, Waves, FlaskConical, Wind, ChevronLeft, ChevronRight, Coffee, Cookie } from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), 
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    importProvidersFrom(
      TranslateModule.forRoot({
        fallbackLang: 'es',
        loader: {
          provide: TranslateLoader,
          useClass: TranslateHttpLoader
        }
      }),
      LucideAngularModule.pick({
        Search, User, Globe, Sun, Moon, Home, Package, Info, CheckCircle, Clock, Calendar, MessageCircle, MapPin, X, ShoppingCart, ShoppingBag, Sparkles, Heart, Leaf, Package2, Droplets, Utensils, Waves, FlaskConical, Wind, ChevronLeft, ChevronRight, Coffee, Cookie
      })
    ),
    provideTranslateHttpLoader({
      prefix: 'i18n/',
      suffix: '.json'
    })
  ]
};
