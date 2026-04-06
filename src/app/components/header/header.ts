import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
  imports: [],
})
export class HeaderComponent {
	themeService = inject(ThemeService);
	protected readonly title = 'Where in the world?';
}
