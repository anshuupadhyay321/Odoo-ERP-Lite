import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpModal } from './erp-modal';

describe('ErpModal', () => {
  let component: ErpModal;
  let fixture: ComponentFixture<ErpModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
