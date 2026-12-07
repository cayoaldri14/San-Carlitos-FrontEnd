import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AgendaDiariaComponent } from './agenda-diaria';

describe('AgendaDiariaComponent', () => {
  let component: AgendaDiariaComponent;
  let fixture: ComponentFixture<AgendaDiariaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendaDiariaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendaDiariaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
