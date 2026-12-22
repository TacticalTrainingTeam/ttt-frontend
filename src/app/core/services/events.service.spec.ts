import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { EventsService } from './events.service';

const UPCOMING_URL = '/api/v1/events/upcoming';

function apiEvent(id: number, startsAt: string) {
    return {
        slotbotId: id,
        name: `Event ${id}`,
        tags: ['Lite'],
        startsAt,
        type: 'Arma 3 - Coop',
        url: `https://events.tacticalteam.de/events/${id}`,
    };
}

describe('EventsService', () => {
    let service: EventsService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
        service = TestBed.inject(EventsService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        vi.useRealTimers();
        httpMock.verify();
    });

    it('should return the first four events', async () => {
        const events = firstValueFrom(service.getUpcomingEvents());
        httpMock.expectOne(UPCOMING_URL).flush([1, 2, 3, 4, 5].map((id) => apiEvent(id, `2026-12-2${id}T18:30:00Z`)));

        expect((await events).map((event) => event.id)).toEqual([1, 2, 3, 4]);
    });

    it('should leave out events without name, start or link and default missing tags and type', async () => {
        const events = firstValueFrom(service.getUpcomingEvents());
        // The backend sends null for unset fields
        httpMock.expectOne(UPCOMING_URL).flush([
            { ...apiEvent(1, '2026-12-22T18:30:00Z'), tags: null, type: null },
            { ...apiEvent(2, '2026-12-23T18:30:00Z'), startsAt: null },
            { ...apiEvent(3, '2026-12-24T18:30:00Z'), url: null },
            { ...apiEvent(4, '2026-12-25T18:30:00Z'), name: null },
        ]);

        expect(await events).toEqual([
            {
                id: 1,
                name: 'Event 1',
                tags: [],
                startsAt: '2026-12-22T18:30:00Z',
                type: null,
                url: 'https://events.tacticalteam.de/events/1',
            },
        ]);
    });

    it('should show no events when the backend is unreachable', async () => {
        vi.useFakeTimers();

        const events = firstValueFrom(service.getUpcomingEvents());
        // The first request and both retries fail
        for (let attempt = 0; attempt < 3; attempt++) {
            httpMock.expectOne(UPCOMING_URL).flush(null, { status: 503, statusText: 'Service Unavailable' });
            await vi.advanceTimersByTimeAsync(1000);
        }

        expect(await events).toEqual([]);
    });
});
