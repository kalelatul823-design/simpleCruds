import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentTask1Component } from './student-task1.component';

describe('StudentTask1Component', () => {
  let component: StudentTask1Component;
  let fixture: ComponentFixture<StudentTask1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentTask1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentTask1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
