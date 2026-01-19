import { Component, OnInit } from '@angular/core';
import { QuoteService } from '../../services/quote.service';
import { Quote } from '../../models/quote.model';
import { catchError, first, Observable } from 'rxjs';


@Component({
  selector: 'app-quote-comp',
  imports: [],
  templateUrl: './quote-comp.html',
  styleUrl: './quote-comp.scss',
})
export class QuoteComp implements OnInit {
   quote: Quote | null = null;
  loading = false;
  error: string | null = null;
  currenuote!: Quote;

  constructor(private quoteService: QuoteService) {}

  ngOnInit(): void {
    this.generateQuote();
  }

  generateQuote(): void {
    this.quoteService.getRandomQuote().subscribe({
      next: (data) => {
        this.quote = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load quote. Please try again.';
        this.loading = false;
        console.error('Error fetching quote:', err);
      }
    });
}
}
