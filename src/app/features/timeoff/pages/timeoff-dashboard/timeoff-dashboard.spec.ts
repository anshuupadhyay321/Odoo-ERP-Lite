import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeoffDashboard } from './timeoff-dashboard';

describe('TimeoffDashboard', () => {
  let component: TimeoffDashboard;
  let fixture: ComponentFixture<TimeoffDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeoffDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(TimeoffDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
