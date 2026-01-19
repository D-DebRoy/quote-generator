// src/app/models/quote.model.ts
export interface Quote {
  id: number
  quote: string;
  author: string;
  length: number;
  tags: string[];
}
