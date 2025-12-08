import { TestBed } from '@angular/core/testing';

import { HttpClientServiceTs } from './http-client.service.ts';

describe('HttpClientServiceTs', () => {
  let service: HttpClientServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HttpClientServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
