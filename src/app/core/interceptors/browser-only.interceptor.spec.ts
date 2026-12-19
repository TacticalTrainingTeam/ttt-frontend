import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { browserOnlyInterceptor } from './browser-only.interceptor';

describe('browserOnlyInterceptor', () => {
    function setup(platformId: 'browser' | 'server'): { http: HttpClient; httpMock: HttpTestingController } {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(withInterceptors([browserOnlyInterceptor])),
                provideHttpClientTesting(),
                { provide: PLATFORM_ID, useValue: platformId },
            ],
        });
        return { http: TestBed.inject(HttpClient), httpMock: TestBed.inject(HttpTestingController) };
    }

    it('should send requests in the browser', () => {
        const { http, httpMock } = setup('browser');
        let result: unknown;

        http.get('/api/v1/users').subscribe((value) => (result = value));
        httpMock.expectOne('/api/v1/users').flush([]);

        expect(result).toEqual([]);
    });

    it('should not send requests while prerendering on the server', () => {
        const { http, httpMock } = setup('server');
        const next = vi.fn();
        let completed = false;

        http.get('/api/v1/users').subscribe({ next, complete: () => (completed = true) });

        httpMock.expectNone('/api/v1/users');
        expect(next).not.toHaveBeenCalled();
        expect(completed).toBe(true);
    });
});
