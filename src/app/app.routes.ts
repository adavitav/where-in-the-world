import { Routes } from '@angular/router';
import { CountryListComponent } from './components/country-list/country-list';

export const routes: Routes = [
	{ path: '', component: CountryListComponent },
	{ path: 'country/:code', loadComponent: () => import('./components/country-detail/country-detail').then(m => m.CountryDetailComponent) },
];
