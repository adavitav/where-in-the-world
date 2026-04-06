export interface Country {
	name: { common: string; nativeName: Record<string, { common: string }> };
	flags: { png: string; svg: string };
	population: number;
	region: string;
	subregion: string;
	capital: string[];
	tld: string[];
	currencies: Record<string, { name: string}>;
	languages: Record<string, string>;
	borders?: string[];
	cca3: string;
}
