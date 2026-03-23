import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuberloadsComponent } from './tuberloads.component';

describe('TuberloadsComponent', () => {
  let component: TuberloadsComponent;
  let fixture: ComponentFixture<TuberloadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TuberloadsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TuberloadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
