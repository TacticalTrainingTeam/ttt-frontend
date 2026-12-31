import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChronikTimelineComponent } from './chronik-timeline.component';

describe('ChronikTimelineComponent', () => {
    let component: ChronikTimelineComponent;
    let fixture: ComponentFixture<ChronikTimelineComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ChronikTimelineComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(ChronikTimelineComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should toggle event details', () => {
        const { id } = component.timelineEvents[0];

        component.toggleEventDetails(id);
        expect(component.expandedId()).toBe(id);

        component.toggleEventDetails(id);
        expect(component.expandedId()).toBeNull();
    });

    it('should render event content inside the timeline', () => {
        const element: HTMLElement = fixture.nativeElement;
        expect(element.textContent).toContain('Operation Genesis');
        expect(element.textContent).toContain('Offizielle Gründung des Tactical Training Teams');
    });
});
