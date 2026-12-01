import { TestBed } from '@angular/core/testing';
import { VeterinarioServices } from './veterinario-services';

describe('VeterinarioServices', () => {
  let service: VeterinarioServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VeterinarioServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
