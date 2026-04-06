import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { Country } from '../../models/country.model';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-country-detail',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './country-detail.html',
  styleUrl: './country-detail.css',
})
export class CountryDetailComponent implements OnInit {
	private route = inject(ActivatedRoute);
	private router = inject(Router);
	private countryService = inject(CountryService);
	private cdr = inject(ChangeDetectorRef);

	country: Country | null = null;

	ngOnInit(): void {
		this.route.paramMap.subscribe(params => {
			const code = params.get('code')!;
			this.countryService.getByCode(code).subscribe(data => {
				this.country = data[0];
				this.cdr.detectChanges();
			});
		})
	}

	goBack() {
		this.router.navigate(['/']);
	}

	getNativeName() : string {
		if (!this.country?.name.nativeName) return '';
		return Object.values(this.country.name.nativeName)[0].common;
	}

	getCurrencies() : string {
		if (!this.country?.currencies) return '';
		return Object.values(this.country.currencies).map(c => c.name).join(', ');
	}

	getLanguages() : string {
		if (!this.country?.languages) return '';
		return Object.values(this.country.languages).join(', ');
	}
}
