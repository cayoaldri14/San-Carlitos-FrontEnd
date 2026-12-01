import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VeterianariosList } from './veterianarios-list';

describe('VeterianariosList', () => {
  let component: VeterianariosList;
  let fixture: ComponentFixture<VeterianariosList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VeterianariosList]
    })
      .compileComponents();

    fixture = TestBed.createComponent(VeterianariosList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
