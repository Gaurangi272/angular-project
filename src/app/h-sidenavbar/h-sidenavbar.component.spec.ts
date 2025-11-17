import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HSidenavbarComponent } from './h-sidenavbar.component';

describe('HSidenavbarComponent', () => {
  let component: HSidenavbarComponent;
  let fixture: ComponentFixture<HSidenavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HSidenavbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HSidenavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
