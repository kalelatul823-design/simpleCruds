import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductTask1Component } from './product-task1.component';

describe('ProductTask1Component', () => {
  let component: ProductTask1Component;
  let fixture: ComponentFixture<ProductTask1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductTask1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductTask1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
