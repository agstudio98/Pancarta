import { TranslateLoader } from '@ngx-translate/core';
import { Observable, from } from 'rxjs';
import { readFileSync } from 'fs';
import { join } from 'path';

export class TranslateServerLoader implements TranslateLoader {
  constructor(
    private prefix: string = 'public/i18n/',
    private suffix: string = '.json'
  ) {}

  getTranslation(lang: string): Observable<any> {
    try {
      const assetsFolder = join(process.cwd(), this.prefix);
      const filePath = join(assetsFolder, `${lang}${this.suffix}`);
      const jsonData = JSON.parse(readFileSync(filePath, 'utf8'));
      return from([jsonData]);
    } catch (error) {
      console.error(`Error loading translation file for ${lang}:`, error);
      return from([{}]);
    }
  }
}
