import type { Mocked } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AufstellungComponent } from './aufstellung.component';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../shared/types/user.types';

describe('AufstellungComponent', () => {
    let component: AufstellungComponent;
    let fixture: ComponentFixture<AufstellungComponent>;
    let userServiceSpy: Mocked<Pick<UserService, 'getUsers'>>;

    const mockUsers: User[] = [
        {
            id: 'user-1',
            name: 'Alpha',
            rank: 'offizier',
            avatar: '',
            memberSince: '2020-01-01',
            medals: [],
            campaignRibbons: [],
            abteilungen: [],
            taetigkeiten: [],
        },
        {
            id: 'user-2',
            name: 'Bravo',
            rank: 'soldat',
            avatar: '',
            memberSince: '2021-01-01',
            medals: [],
            campaignRibbons: [],
            abteilungen: [{ id: 'missionsbau', name: 'Missionsbau', icon: '', description: '' }],
            taetigkeiten: [],
        },
        {
            id: 'user-3',
            name: 'Charlie',
            rank: 'soldat',
            avatar: '',
            memberSince: '2022-01-01',
            medals: [],
            campaignRibbons: [],
            abteilungen: [],
            taetigkeiten: [{ id: 'trainer', name: 'Trainer', icon: '', description: '' }],
        },
    ];

    beforeEach(async () => {
        userServiceSpy = {
            getUsers: vi.fn().mockName('UserService.getUsers'),
        };
        userServiceSpy.getUsers.mockReturnValue(of(mockUsers));

        await TestBed.configureTestingModule({
            imports: [AufstellungComponent],
            providers: [{ provide: UserService, useValue: userServiceSpy }, provideRouter([])],
        }).compileComponents();

        fixture = TestBed.createComponent(AufstellungComponent);
        component = fixture.componentInstance;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should load users', () => {
        component.ngOnInit();
        expect(userServiceSpy.getUsers).toHaveBeenCalled();
        expect(component.users()).toHaveLength(3);
    });

    it('should group users by rank correctly', () => {
        component.ngOnInit();
        const usersByRank = component.usersByRank();

        expect(usersByRank.offizier).toHaveLength(1);
        expect(usersByRank.soldat).toHaveLength(2);
        expect(usersByRank.unteroffizier).toHaveLength(0);
        expect(usersByRank.veteran).toHaveLength(0);
        expect(usersByRank.rekrut).toHaveLength(0);
        expect(usersByRank.gast).toHaveLength(0);
    });

    it('should provide expected static configuration', () => {
        expect(component.pageTitle).toBe('Aufstellung');
        expect(component.pageSubtitle).toContain('Mitglieder');
        expect(component.sections.ROSTER.TITLE).toBeTruthy();
        expect(component.loadingMessages.LOADING).toBeTruthy();
    });

    it('should expose rank metadata for all ranks', () => {
        expect(component.rankOrder).toHaveLength(6);
        expect(component.rankInfo['offizier'].name).toBe('Offizier');
        expect(component.rankInfo['rekrut'].priority).toBe(5);
        expect(component.rankInfo['gast'].shortName).toBe('Gast');
    });

    it('should group the filter options into Abteilungen and Tätigkeiten of the loaded users', () => {
        component.ngOnInit();

        expect(component.filterGroups().map(({ label, items }) => [label, items.map((item) => item.name)])).toEqual([
            ['Abteilungen', ['Missionsbau']],
            ['Tätigkeiten', ['Trainer']],
        ]);
    });

    it('should leave out a filter group without entries', () => {
        component.users.set([mockUsers[1]]);

        expect(component.filterGroups().map((group) => group.label)).toEqual(['Abteilungen']);
    });

    it('should filter the roster by abteilung without dropping loaded users', () => {
        component.ngOnInit();

        component.selectedRoleId.set('missionsbau');

        expect(component.usersByRank().soldat).toHaveLength(1);
        expect(component.usersByRank().soldat[0].name).toBe('Bravo');
        expect(component.usersByRank().offizier).toHaveLength(0);
        expect(component.users()).toHaveLength(3);
    });

    it('should filter the roster by tätigkeit', () => {
        component.ngOnInit();

        component.selectedRoleId.set('trainer');

        expect(component.usersByRank().soldat.map((user) => user.name)).toEqual(['Charlie']);
        expect(component.usersByRank().offizier).toHaveLength(0);
    });

    it('should show all users again when the filter is cleared', () => {
        component.ngOnInit();
        component.selectedRoleId.set('missionsbau');

        component.selectedRoleId.set(null);

        expect(component.usersByRank().soldat).toHaveLength(2);
        expect(component.usersByRank().offizier).toHaveLength(1);
    });

    const withId = (user: User, id: string): User => ({ ...user, id });
    const bravoId = '6f1c1d1e-0000-4000-8000-0000abcd1234';

    it('should resolve the deep-linked user from its id', () => {
        component.users.set([withId(mockUsers[0], '6f1c1d1e-0000-4000-8000-0000000000a1'), withId(mockUsers[1], bravoId)]);
        fixture.componentRef.setInput('mitglied', bravoId);

        expect(component.deepLinkedUser()?.name).toBe('Bravo');
    });

    it('should not resolve a part of the id', () => {
        component.users.set([withId(mockUsers[1], bravoId)]);
        fixture.componentRef.setInput('mitglied', 'abcd1234');

        expect(component.deepLinkedUser()).toBeNull();
    });

    it('should have no deep-linked user without a matching query param', () => {
        component.ngOnInit();
        fixture.componentRef.setInput('mitglied', 'unbekannt');

        expect(component.deepLinkedUser()).toBeNull();
    });

    it('should sync ?mitglied= with the id and without scrolling when a card is opened or closed', () => {
        const navigateSpy = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

        component.onUserOpened(withId(mockUsers[1], bravoId));
        component.onUserOpened(null);

        expect(navigateSpy).toHaveBeenNthCalledWith(
            1,
            [],
            expect.objectContaining({ queryParams: { mitglied: bravoId }, replaceUrl: true, scroll: 'manual' })
        );
        expect(navigateSpy).toHaveBeenNthCalledWith(2, [], expect.objectContaining({ queryParams: { mitglied: null }, scroll: 'manual' }));
    });

    it('should handle loading errors', () => {
        userServiceSpy.getUsers.mockReturnValue(throwError(() => new Error('boom')));

        component.ngOnInit();

        expect(component.isLoading()).toBe(false);
        expect(component.loadingError()).toBe('Fehler beim Laden der Mitgliederdaten');
        expect(component.users()).toHaveLength(0);
    });

    it('should retry loading on retryLoading call', () => {
        component.retryLoading();

        expect(userServiceSpy.getUsers).toHaveBeenCalledTimes(1);
    });
});
