import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

/** For endpoints that are not in the backend contract */
@Injectable({ providedIn: 'root' })
export class ApiService {
    private readonly http = inject(HttpClient);

    get<T>(url: string): Observable<T> {
        return this.logErrors(this.http.get<T>(url));
    }

    post<T>(url: string, body: unknown): Observable<T> {
        return this.logErrors(this.http.post<T>(url, body));
    }

    put<T>(url: string, body: unknown): Observable<T> {
        return this.logErrors(this.http.put<T>(url, body));
    }

    delete<T>(url: string): Observable<T> {
        return this.logErrors(this.http.delete<T>(url));
    }

    private logErrors<T>(request: Observable<T>): Observable<T> {
        return request.pipe(tap({ error: (error: HttpErrorResponse) => console.error(error.message) }));
    }
}
