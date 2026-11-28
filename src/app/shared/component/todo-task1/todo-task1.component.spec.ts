import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoTask1Component } from './todo-task1.component';

describe('TodoTask1Component', () => {
  let component: TodoTask1Component;
  let fixture: ComponentFixture<TodoTask1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoTask1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoTask1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
