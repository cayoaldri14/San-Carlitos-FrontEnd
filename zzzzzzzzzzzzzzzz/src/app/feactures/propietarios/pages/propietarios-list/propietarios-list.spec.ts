import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PropietariosList } from './propietarios-list';

describe('PropietariosList', () => {
  let component: PropietariosList;
  let fixture: ComponentFixture<PropietariosList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropietariosList],
    }).compileComponents();

    fixture = TestBed.createComponent(PropietariosList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
