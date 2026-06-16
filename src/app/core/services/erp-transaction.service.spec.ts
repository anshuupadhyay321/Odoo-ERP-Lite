import { TestBed } from '@angular/core/testing';

import { ErpTransactionService } from './erp-transaction.service';

describe('ErpTransactionService', () => {
  let service: ErpTransactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErpTransactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
