import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteComp } from './quote-comp';

describe('QuoteComp', () => {
  let component: QuoteComp;
  let fixture: ComponentFixture<QuoteComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuoteComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
