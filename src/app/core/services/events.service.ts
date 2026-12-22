import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, retry } from 'rxjs/operators';
import { Api } from '../../api/api';
import { getUpcomingEvents } from '../../api/functions';
import { ApiEvent } from '../../api/models';
import { SlotbotEvent } from '../../shared/types/events.types';

@Injectable({ providedIn: 'root' })
export class EventsService {
    private readonly api = inject(Api);

    /** The next events; the backend sorts them by start */
    getUpcomingEvents(limit = 4): Observable<SlotbotEvent[]> {
        return this.api.invoke(getUpcomingEvents).pipe(
            retry({ count: 2, delay: 1000 }),
            map((events) =>
                events
                    .map(toEvent)
                    .filter((event): event is SlotbotEvent => event !== null)
                    .slice(0, limit)
            ),
            // Degrade to the sidebar empty state on backend errors
            catchError(() => of([]))
        );
    }
}

/** The contract requires none of the event fields; events without name, start or link are left out */
function toEvent(event: ApiEvent): SlotbotEvent | null {
    if (event.slotbotId == null || !event.name || !event.startsAt || !event.url) {
        return null;
    }
    return {
        id: event.slotbotId,
        name: event.name,
        tags: event.tags ?? [],
        startsAt: event.startsAt,
        type: event.type ?? null,
        url: event.url,
    };
}
