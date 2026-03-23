import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadresponseComponent } from './loadresponse.component';

describe('LoadresponseComponent', () => {
  let component: LoadresponseComponent;
  let fixture: ComponentFixture<LoadresponseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoadresponseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoadresponseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
