import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentDueComponent } from './agent-due.component';

describe('AgentDueComponent', () => {
  let component: AgentDueComponent;
  let fixture: ComponentFixture<AgentDueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgentDueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentDueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
