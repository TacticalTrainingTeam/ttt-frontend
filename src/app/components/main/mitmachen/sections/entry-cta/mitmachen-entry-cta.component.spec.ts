import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import type { Mocked } from 'vitest';

import { MitmachenEntryCtaComponent } from './mitmachen-entry-cta.component';
import { MemberService } from '../../../../../core/services/member.service';

describe('MitmachenEntryCtaComponent', () => {
    let memberServiceMock: Mocked<Pick<MemberService, 'getTotalMembers'>>;

    function createComponent(): ComponentFixture<MitmachenEntryCtaComponent> {
        const fixture = TestBed.createComponent(MitmachenEntryCtaComponent);
        fixture.componentRef.setInput('eventsUrl', 'https://events.tacticalteam.de/events/');
        fixture.componentRef.setInput('discordUrl', 'https://discord.tacticalteam.de');
        fixture.detectChanges();
        return fixture;
    }

    function memberStatText(fixture: ComponentFixture<MitmachenEntryCtaComponent>): string | undefined {
        const compiled = fixture.nativeElement as HTMLElement;
        return [...compiled.querySelectorAll('.ttt-text-center')]
            .find((stat) => stat.textContent?.includes('Aktive Mitglieder'))
            ?.querySelector('.ttt-stat-value')
            ?.textContent?.trim();
    }

    beforeEach(async () => {
        memberServiceMock = { getTotalMembers: vi.fn().mockReturnValue(of(42)) };

        await TestBed.configureTestingModule({
            imports: [MitmachenEntryCtaComponent],
            providers: [{ provide: MemberService, useValue: memberServiceMock }],
        }).compileComponents();
    });

    it('should create', () => {
        expect(createComponent().componentInstance).toBeTruthy();
    });

    it('should show the live member count from the backend', () => {
        expect(memberStatText(createComponent())).toBe('42');
    });

    it('should show a placeholder while the member count is unavailable', () => {
        memberServiceMock.getTotalMembers.mockReturnValue(of(null));

        expect(memberStatText(createComponent())).toBe('–');
    });
});
