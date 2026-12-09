import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApiService } from './api.service';

describe('ApiService', () => {
    function setup(platformId: 'browser' | 'server'): { api: ApiService; httpMock: HttpTestingController } {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), { provide: PLATFORM_ID, useValue: platformId }],
        });
        return { api: TestBed.inject(ApiService), httpMock: TestBed.inject(HttpTestingController) };
    }

    it('should load data in the browser', () => {
        const { api, httpMock } = setup('browser');
        let result: unknown;

        api.get<{ total: number }>('/api/v1/members/stats').subscribe((value) => (result = value));
        httpMock.expectOne('/api/v1/members/stats').flush({ total: 42 });

        expect(result).toEqual({ total: 42 });
        httpMock.verify();
    });

    it('should not call the API while prerendering on the server', () => {
        const { api, httpMock } = setup('server');
        const next = vi.fn();
        let completed = false;

        api.get('/api/v1/members/stats').subscribe({ next, complete: () => (completed = true) });

        httpMock.expectNone('/api/v1/members/stats');
        expect(next).not.toHaveBeenCalled();
        expect(completed).toBe(true);
    });
});
