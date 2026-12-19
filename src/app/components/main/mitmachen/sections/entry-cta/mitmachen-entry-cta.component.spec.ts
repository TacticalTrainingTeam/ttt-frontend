import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import type { Mocked } from 'vitest';

import { MitmachenEntryCtaComponent } from './mitmachen-entry-cta.component';
import { UserService } from '../../../../../core/services/user.service';

describe('MitmachenEntryCtaComponent', () => {
    let userServiceMock: Mocked<Pick<UserService, 'getUserCount'>>;

    function createComponent(): ComponentFixture<MitmachenEntryCtaComponent> {
        const fixture = TestBed.createComponent(MitmachenEntryCtaComponent);
        fixture.componentRef.setInput('eventsUrl', 'https://events.tacticalteam.de/events/');
        fixture.componentRef.setInput('discordUrl', 'https://discord.tacticalteam.de');
        fixture.detectChanges();
        return fixture;
    }

    function userStatText(fixture: ComponentFixture<MitmachenEntryCtaComponent>): string | undefined {
        const compiled = fixture.nativeElement as HTMLElement;
        return [...compiled.querySelectorAll('.ttt-text-center')]
            .find((stat) => stat.textContent?.includes('Aktive Mitglieder'))
            ?.querySelector('.ttt-stat-value')
            ?.textContent?.trim();
    }

    beforeEach(async () => {
        userServiceMock = { getUserCount: vi.fn().mockReturnValue(of(42)) };

        await TestBed.configureTestingModule({
            imports: [MitmachenEntryCtaComponent],
            providers: [{ provide: UserService, useValue: userServiceMock }],
        }).compileComponents();
    });

    it('should create', () => {
        expect(createComponent().componentInstance).toBeTruthy();
    });

    it('should show the live user count from the backend', () => {
        expect(userStatText(createComponent())).toBe('42');
    });

    it('should show a placeholder while the user count is unavailable', () => {
        userServiceMock.getUserCount.mockReturnValue(of(null));

        expect(userStatText(createComponent())).toBe('–');
    });
});
