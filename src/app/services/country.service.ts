import { inject, Injectable } from '@angular/core';
import { Country } from '../models/country.model';
import { HttpClient } from '@angular/common/http';
import { Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
	private http = inject(HttpClient);
	private url = 'https://restcountries.com/v3.1';

	private cardFields = 'name,flags,population,region,capital,cca3';
	
	getAllCountries() : Observable<Country[]> {
		return this.http.get<Country[]>(`${this.url}/all?fields=${this.cardFields}`);
	}

	getByCode(code: string): Observable<Country[]> {
		return this.http.get<Country[]>(`${this.url}/alpha/${code}`);
	}

	getByRegion(region: string): Observable<Country[]> {
		return this.http.get<Country[]>(`${this.url}/region/${region}?fields=${this.cardFields}`);
	}
}
