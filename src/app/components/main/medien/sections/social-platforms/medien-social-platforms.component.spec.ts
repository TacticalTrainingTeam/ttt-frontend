import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedienSocialPlatformsComponent } from './medien-social-platforms.component';

describe('MedienSocialPlatformsComponent', () => {
    let component: MedienSocialPlatformsComponent;
    let fixture: ComponentFixture<MedienSocialPlatformsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [MedienSocialPlatformsComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(MedienSocialPlatformsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render a card per platform', () => {
        const compiled = fixture.nativeElement as HTMLElement;

        expect(compiled.querySelectorAll('a')).toHaveLength(8);
        expect(compiled.querySelector('a[href="https://github.com/orgs/TacticalTrainingTeam"]')?.textContent).toContain(
            'TacticalTrainingTeam'
        );
    });
});
