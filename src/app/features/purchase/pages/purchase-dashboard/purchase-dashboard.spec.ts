import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseDashboard } from './purchase-dashboard';

describe('PurchaseDashboard', () => {
  let component: PurchaseDashboard;
  let fixture: ComponentFixture<PurchaseDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PurchaseDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(PurchaseDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
