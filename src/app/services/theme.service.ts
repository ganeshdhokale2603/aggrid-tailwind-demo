import { Injectable, signal, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {

  darkTheme = signal(false);

  constructor() {
    // Auto-apply theme whenever signal changes
    effect(() => {
      const isDark = this.darkTheme();
      const html = document.documentElement;

      if (isDark) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
    });
  }

  toggleTheme() {
    this.darkTheme.update(v => !v);
  }
}
