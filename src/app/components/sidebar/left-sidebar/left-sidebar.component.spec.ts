import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LeftSidebarComponent } from './left-sidebar.component';
import { EventsService } from '../../../core/services/events.service';
import { ApiEvent } from '../../../api/models';

describe('LeftSidebarComponent', () => {
    let component: LeftSidebarComponent;
    let fixture: ComponentFixture<LeftSidebarComponent>;
    let httpMock: HttpTestingController;

    const upcomingEvent: ApiEvent = {
        slotbotId: 25350,
        name: 'Operation Hill Jumper',
        tags: ['Lite'],
        // 19:30 in the time zone of the test run, which the sidebar shows
        startsAt: new Date(2026, 11, 10, 19, 30).toISOString(),
        type: 'Arma 3 - Coop',
        url: 'https://events.tacticalteam.de/events/25350',
    };

    function visibleText(element: Element | null): string {
        return element?.textContent?.replace(/\s+/g, ' ') ?? '';
    }

    function flushEvents(events: ApiEvent[]): void {
        httpMock.expectOne('/api/v1/events/upcoming').flush(events);
        fixture.detectChanges();
    }

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [LeftSidebarComponent],
            providers: [EventsService, provideHttpClient(), provideHttpClientTesting()],
        }).compileComponents();

        fixture = TestBed.createComponent(LeftSidebarComponent);
        component = fixture.componentInstance;
        httpMock = TestBed.inject(HttpTestingController);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render the sidebar container', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('nav')).toBeTruthy();
    });

    it('should display the events header', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.textContent).toContain('Nächste Events');
    });

    it('should show upcoming events from the backend', () => {
        flushEvents([upcomingEvent]);

        const compiled = fixture.nativeElement as HTMLElement;
        const link = compiled.querySelector<HTMLAnchorElement>('a[href="https://events.tacticalteam.de/events/25350"]');
        expect(link).toBeTruthy();
        expect(visibleText(link)).toContain('Operation Hill Jumper');
        expect(visibleText(link)).toContain('10.12.2026 • 19:30');

        link?.dispatchEvent(new MouseEvent('mouseenter'));
        const tooltip = document.body.querySelector('[role="tooltip"]');
        expect(visibleText(tooltip)).toContain('Arma 3 - Coop');
        expect(visibleText(tooltip)).toContain('10.12.2026 • 19:30');
        expect(Array.from(tooltip?.querySelectorAll('p-tag') ?? [], (tag) => tag.textContent?.trim())).toEqual(['Lite']);
    });

    it('should not claim there are no events while they are still loading', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.textContent).not.toContain('Keine anstehenden Events');
    });

    it('should leave out tags and type when Slotbot has none', () => {
        flushEvents([{ ...upcomingEvent, tags: [], type: undefined }]);

        const compiled = fixture.nativeElement as HTMLElement;
        const link = compiled.querySelector('a');
        expect(visibleText(link)).toContain('10.12.2026 • 19:30');
        expect(link?.querySelector('p-tag')).toBeNull();
    });

    it('should show the empty state without upcoming events', () => {
        flushEvents([]);

        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.textContent).toContain('Keine anstehenden Events');
    });
});
