import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaibaryManagmentComponent } from './laibary-managment.component';

describe('LaibaryManagmentComponent', () => {
  let component: LaibaryManagmentComponent;
  let fixture: ComponentFixture<LaibaryManagmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LaibaryManagmentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaibaryManagmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
