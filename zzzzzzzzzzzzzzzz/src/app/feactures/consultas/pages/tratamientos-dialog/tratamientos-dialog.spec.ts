import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TratamientosDialog } from './tratamientos-dialog';

describe('TratamientosDialog', () => {
  let component: TratamientosDialog;
  let fixture: ComponentFixture<TratamientosDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TratamientosDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TratamientosDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
