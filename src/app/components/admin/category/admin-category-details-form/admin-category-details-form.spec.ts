import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCategoryDetailsForm } from './admin-category-details-form';

describe('AdminCategoryDetailsForm', () => {
  let component: AdminCategoryDetailsForm;
  let fixture: ComponentFixture<AdminCategoryDetailsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCategoryDetailsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminCategoryDetailsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
