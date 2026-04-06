import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Country } from '../../models/country.model';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-country-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './country-card.html',
  styleUrls: ['./country-card.css'],
})
export class CountryCardComponent {
	@Input() country!: Country;
}
