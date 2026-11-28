import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostTask1Component } from './post-task1.component';

describe('PostTask1Component', () => {
  let component: PostTask1Component;
  let fixture: ComponentFixture<PostTask1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostTask1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostTask1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
