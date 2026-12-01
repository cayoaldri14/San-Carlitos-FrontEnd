import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VeterinarioForm } from './veterinario-form';

describe('VeterinarioForm', () => {
  let component: VeterinarioForm;
  let fixture: ComponentFixture<VeterinarioForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VeterinarioForm],
    }).compileComponents();

    fixture = TestBed.createComponent(VeterinarioForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
