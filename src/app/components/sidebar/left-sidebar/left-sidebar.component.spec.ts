import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LeftSidebarComponent } from './left-sidebar.component';
import { EventsService } from '../../../core/services/events.service';
import { SlotbotEvent } from '../../../shared/types/events.types';

describe('LeftSidebarComponent', () => {
    let component: LeftSidebarComponent;
    let fixture: ComponentFixture<LeftSidebarComponent>;
    let httpMock: HttpTestingController;

    const upcomingEvent: SlotbotEvent = {
        id: '25350',
        title: 'Operation Hill Jumper',
        date: '2026-12-10',
        startTime: '19:30',
        durationHours: 3,
        type: 'Coop',
        eventUrl: 'https://events.tacticalteam.de/events/25350',
    };

    function visibleText(element: Element | null): string {
        return element?.textContent?.replace(/\s+/g, ' ') ?? '';
    }

    function flushEvents(events: SlotbotEvent[]): void {
        httpMock.expectOne('/api/v1/events/upcoming?limit=4').flush({ events });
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
        expect(visibleText(link)).toContain('10.12.2026 • 19:30 • 3 h');
        expect(visibleText(link)).toContain('Coop');
    });

    it('should not claim there are no events while they are still loading', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.textContent).not.toContain('Keine anstehenden Events');
    });

    it('should leave out duration and type when Slotbot has none', () => {
        flushEvents([{ ...upcomingEvent, durationHours: null, type: null }]);

        const compiled = fixture.nativeElement as HTMLElement;
        const link = compiled.querySelector('a');
        expect(visibleText(link)).toContain('10.12.2026 • 19:30');
        expect(visibleText(link)).not.toContain(' h');
        expect(link?.querySelector('.bg-tttRed')).toBeNull();
    });

    it('should show the empty state without upcoming events', () => {
        flushEvents([]);

        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.textContent).toContain('Keine anstehenden Events');
    });
});
