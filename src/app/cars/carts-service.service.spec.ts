/* tslint:disable:no-unused-variable */

import { TestBed, inject } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CartsServiceService } from './carts-service.service';

describe('Service: CartsService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CartsServiceService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
  });

  it('should ...', inject([CartsServiceService], (service: CartsServiceService) => {
    expect(service).toBeTruthy();
  }));
});
