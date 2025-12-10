import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminUserDetailsForm } from './admin-user-details-form';

describe('AdminUserDetailsForm', () => {
  let component: AdminUserDetailsForm;
  let fixture: ComponentFixture<AdminUserDetailsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminUserDetailsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminUserDetailsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
