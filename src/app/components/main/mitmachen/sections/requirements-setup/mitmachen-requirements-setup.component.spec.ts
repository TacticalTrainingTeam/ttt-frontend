import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MitmachenRequirementsSetupComponent } from './mitmachen-requirements-setup.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';

describe('MitmachenRequirementsSetupComponent', () => {
    let component: MitmachenRequirementsSetupComponent;
    let fixture: ComponentFixture<MitmachenRequirementsSetupComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [MitmachenRequirementsSetupComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MitmachenRequirementsSetupComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should link to the Arma3Sync guides', () => {
        const hrefs = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'), (link) => link.getAttribute('href'));

        expect(hrefs).toEqual(expect.arrayContaining([TTT_LINKS.wikiArma3Sync, TTT_LINKS.arma3SyncVideo, TTT_LINKS.arma3SyncTips]));
    });
});
