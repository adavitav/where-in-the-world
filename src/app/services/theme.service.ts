import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
	private platformId = inject(PLATFORM_ID);
	isDarkMode = false;
	
	constructor() {
		this.isDarkMode = localStorage.getItem('theme') === 'dark';
		this.applyTheme();
	}

	toggle() {
		this.isDarkMode = !this.isDarkMode;
		localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
		this.applyTheme();
	}

	private applyTheme() {
		document.body.classList.toggle('dark-theme', this.isDarkMode);
	}
}
