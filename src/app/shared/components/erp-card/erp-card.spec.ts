import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpCard } from './erp-card';

describe('ErpCard', () => {
  let component: ErpCard;
  let fixture: ComponentFixture<ErpCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
