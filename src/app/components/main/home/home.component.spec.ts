import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import type { Mocked } from 'vitest';
import { HomeComponent } from './home.component';
import { MemberService } from '../../../core/services/member.service';

describe('HomeComponent', () => {
    let memberServiceMock: Mocked<Pick<MemberService, 'getTotalMembers'>>;

    function createComponent(): ComponentFixture<HomeComponent> {
        const fixture = TestBed.createComponent(HomeComponent);
        fixture.detectChanges();
        return fixture;
    }

    beforeEach(async () => {
        memberServiceMock = { getTotalMembers: vi.fn().mockReturnValue(of(42)) };

        await TestBed.configureTestingModule({
            imports: [HomeComponent],
            providers: [
                { provide: MemberService, useValue: memberServiceMock },
                provideRouter([]),
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        }).compileComponents();
    });

    it('should create', () => {
        expect(createComponent().componentInstance).toBeTruthy();
    });

    it('should show the live member count from the backend', () => {
        const stats = createComponent().componentInstance.communityStats();

        expect(stats[0]).toEqual({ value: '42', label: 'Mitglieder' });
    });

    it('should show a placeholder while the member count is unavailable', () => {
        memberServiceMock.getTotalMembers.mockReturnValue(of(null));

        const stats = createComponent().componentInstance.communityStats();

        expect(stats[0]).toEqual({ value: '–', label: 'Mitglieder' });
    });

    it('should name the live member count in the community slide', () => {
        const slides = createComponent().componentInstance.bannerSlides();

        expect(slides[2].subtitle).toMatch(/^42 aktive Community-Mitglieder, /);
    });

    it('should leave the number out of the community slide while the count is unavailable', () => {
        memberServiceMock.getTotalMembers.mockReturnValue(of(null));

        const slides = createComponent().componentInstance.bannerSlides();

        expect(slides[2].subtitle).toMatch(/^Aktive Community-Mitglieder, /);
    });
});
