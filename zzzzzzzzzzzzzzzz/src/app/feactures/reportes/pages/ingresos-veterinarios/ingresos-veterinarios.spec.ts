import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IngresosVeterinarios } from './ingresos-veterinarios';

describe('IngresosVeterinarios', () => {
  let component: IngresosVeterinarios;
  let fixture: ComponentFixture<IngresosVeterinarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IngresosVeterinarios],
    }).compileComponents();

    fixture = TestBed.createComponent(IngresosVeterinarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
