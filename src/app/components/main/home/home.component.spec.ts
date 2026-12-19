import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import type { Mocked } from 'vitest';
import { HomeComponent } from './home.component';
import { UserService } from '../../../core/services/user.service';

describe('HomeComponent', () => {
    let userServiceMock: Mocked<Pick<UserService, 'getUserCount'>>;

    function createComponent(): ComponentFixture<HomeComponent> {
        const fixture = TestBed.createComponent(HomeComponent);
        fixture.detectChanges();
        return fixture;
    }

    beforeEach(async () => {
        userServiceMock = { getUserCount: vi.fn().mockReturnValue(of(42)) };

        await TestBed.configureTestingModule({
            imports: [HomeComponent],
            providers: [
                { provide: UserService, useValue: userServiceMock },
                provideRouter([]),
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        }).compileComponents();
    });

    it('should create', () => {
        expect(createComponent().componentInstance).toBeTruthy();
    });

    it('should show the live user count from the backend', () => {
        const stats = createComponent().componentInstance.communityStats();

        expect(stats[0]).toEqual({ value: '42', label: 'Mitglieder' });
    });

    it('should show a placeholder while the user count is unavailable', () => {
        userServiceMock.getUserCount.mockReturnValue(of(null));

        const stats = createComponent().componentInstance.communityStats();

        expect(stats[0]).toEqual({ value: '–', label: 'Mitglieder' });
    });

    it('should name the live user count in the community slide', () => {
        const slides = createComponent().componentInstance.bannerSlides();

        expect(slides[2].subtitle).toMatch(/^42 aktive Community-Mitglieder, /);
    });

    it('should leave the number out of the community slide while the count is unavailable', () => {
        userServiceMock.getUserCount.mockReturnValue(of(null));

        const slides = createComponent().componentInstance.bannerSlides();

        expect(slides[2].subtitle).toMatch(/^Aktive Community-Mitglieder, /);
    });
});
