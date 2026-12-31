import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChronikFictionComponent } from './chronik-fiction.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';

describe('ChronikFictionComponent', () => {
    let component: ChronikFictionComponent;
    let fixture: ComponentFixture<ChronikFictionComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ChronikFictionComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(ChronikFictionComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should link to the documentation', () => {
        const hrefs = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'), (link) => link.getAttribute('href'));

        expect(hrefs).toEqual([TTT_LINKS.fictionDocumentation]);
    });
});
