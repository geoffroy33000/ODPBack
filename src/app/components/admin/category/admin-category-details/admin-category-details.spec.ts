import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCategoryDetails } from './admin-category-details';

describe('AdminCategoryDetails', () => {
  let component: AdminCategoryDetails;
  let fixture: ComponentFixture<AdminCategoryDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCategoryDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminCategoryDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
