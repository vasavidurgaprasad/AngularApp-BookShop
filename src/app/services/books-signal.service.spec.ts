import { TestBed } from '@angular/core/testing';

import { BooksSignalService } from './books-signal.service';

describe('BooksSignalService', () => {
  let service: BooksSignalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BooksSignalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
