import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProductDetailsForm } from './admin-product-details-form';

describe('AdminProductDetailsForm', () => {
  let component: AdminProductDetailsForm;
  let fixture: ComponentFixture<AdminProductDetailsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProductDetailsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminProductDetailsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
