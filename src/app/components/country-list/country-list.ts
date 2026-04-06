import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CountryService } from '../../services/country.service';
import { Country } from '../../models/country.model';
import { CountryCardComponent } from '../country-card/country-card';

@Component({
  selector: 'app-country-list',
  templateUrl: './country-list.html',
  styleUrl: './country-list.css',
  imports: [CountryCardComponent, FormsModule],
})
export class CountryListComponent implements OnInit {
	private countryService = inject(CountryService);
	private cdr = inject(ChangeDetectorRef);
	fullCountries: Country[] = [];
	allCountries: Country[] = [];
	displayedCountries: Country[] = [];
	searchQuery: string = '';
	selectedRegion: string = '';
	regions: string[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
	
	ngOnInit(): void {
		this.countryService.getAllCountries().subscribe(data => {
			this.fullCountries = data;
			this.allCountries = data;
			this.displayedCountries = data;
			this.cdr.detectChanges();
		});
	}

	onSearch() {
		this.applyFilters();
	}

	onRegionChange() {
		if (!this.selectedRegion) {
			this.allCountries = this.fullCountries
			this.displayedCountries = this.fullCountries;
			this.cdr.detectChanges();
			return;
		}
		this.countryService.getByRegion(this.selectedRegion).subscribe(data => {
			this.allCountries = data;
			this.applyFilters();
			this.cdr.detectChanges();
		});
	}

	private applyFilters() {
		const q = this.searchQuery.toLowerCase();
		this.displayedCountries = this.allCountries.filter(c => c.name.common.toLowerCase().includes(q));
	}
}

