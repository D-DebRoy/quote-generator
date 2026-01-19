// src/app/services/quote.service.ts
import { inject, Injectable } from '@angular/core';
import { Quote } from '../models/quote.model';
import { HttpClient } from '@angular/common/http';
import { Observable, map , of, EMPTY} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuoteService {
 private obsQuotes: Observable<Quote[]> = of([]);
firstQuote = EMPTY as Observable<Quote>;

  http = inject(HttpClient);
  quote! :  Quote;
  private quotes: Quote[] = [
    { quote: 'Believe in yourself.', author: 'Unknown', id:99, tags:["c","b"], length:5 },
    { quote: 'Success is built one step at a time.', author: 'Anonymous' ,id:991, tags:["a","b"], length:5 },
    { quote: 'Your future depends on what you do today.', author: 'Gandhi', id:919, tags:["h","b"], length:4  }
  ];

  getRandomQuote(): Observable<Quote> {
   // const index = Math.floor(Math.random() * this.quotes.length);
    const url = "https://zenquotes.io/api/random";

   return this.http.get<Quote>(url);
  //   this.http.get<Quote[]>(url)
  //  .subscribe(response => {
  //       this.quote.q = response[0].q;
  //       this.quote.a = response[0].a;
  //     });
  //  // this.obsQuotes.
  //   return this.obsQuotes;
  // //  return this.http.get<Quote[]>(url).pipe(
  // //     map((quotes: Quote[]) => quotes[0]));
  //   //return this.quotes[index];
  }
}
