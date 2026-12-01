import { TestBed } from '@angular/core/testing';
import { PropietarioServices } from './propietario-services';

describe('PropietarioServices', () => {
  let service: PropietarioServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PropietarioServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
