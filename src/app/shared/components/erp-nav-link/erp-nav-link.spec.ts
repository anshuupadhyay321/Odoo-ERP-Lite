import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErpNavLink } from './erp-nav-link';

describe('ErpNavLink', () => {
  let component: ErpNavLink;
  let fixture: ComponentFixture<ErpNavLink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErpNavLink],
    }).compileComponents();

    fixture = TestBed.createComponent(ErpNavLink);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
