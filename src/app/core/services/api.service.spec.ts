import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApiService } from './api.service';

describe('ApiService', () => {
    it('should load data', () => {
        TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
        const api = TestBed.inject(ApiService);
        const httpMock = TestBed.inject(HttpTestingController);
        let result: unknown;

        api.get<{ total: number }>('/api/v1/users').subscribe((value) => (result = value));
        httpMock.expectOne('/api/v1/users').flush({ total: 42 });

        expect(result).toEqual({ total: 42 });
        httpMock.verify();
    });
});
