import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { UserService } from './user.service';
import { ApiUser } from '../../shared/types/user.types';

const apiUsers: ApiUser[] = [
    {
        id: 'u1',
        name: 'Alpha',
        rank: { id: 'r1', type: 'RANK', name: 'Offizier' },
        roles: [
            { id: 'r1', type: 'RANK', name: 'Offizier' },
            { id: 'd1', type: 'DEPARTMENT', name: 'Abteilung Technik', description: 'Technik', imageReference: '/technik.svg' },
            { id: 'f1', type: 'FUNCTION', name: 'Trainer' },
        ],
        badges: [
            { id: 'b1', type: 'ACHIEVEMENT', name: 'Training Gold', weight: 1, imageReference: '/gold.svg' },
            { id: 'b2', type: 'MEDAL', name: 'Medal of Honor', weight: 10 },
            { id: 'b3', type: 'CAMPAIGN', name: 'Paradiso', weight: 5, description: 'Q4 2013' },
        ],
        avatarUrl: null,
        memberSince: null,
    },
    { id: 'u2', name: 'Partner', rank: { id: 'r2', type: 'RANK', name: 'Partner' }, roles: [], badges: [] },
    { id: 'u3', name: 'Nur Funktion', rank: null, roles: [{ id: 'f1', type: 'FUNCTION', name: 'Trainer' }], badges: [] },
];

describe('UserService', () => {
    const get = vi.fn();
    let service: UserService;

    beforeEach(() => {
        get.mockReset();
        TestBed.configureTestingModule({ providers: [{ provide: ApiService, useValue: { get } }] });
        service = TestBed.inject(UserService);
    });

    afterEach(() => vi.useRealTimers());

    it('should map users with a roster rank and leave out all others', async () => {
        get.mockReturnValue(of(apiUsers));

        const users = await firstValueFrom(service.getUsers());

        expect(get).toHaveBeenCalledWith('/api/v1/users');
        expect(users).toHaveLength(1);
        expect(users[0]).toMatchObject({
            id: 'u1',
            rank: 'offizier',
            avatar: '',
            memberSince: null,
            abteilungen: [{ id: 'd1', name: 'Abteilung Technik', icon: '/technik.svg', description: 'Technik' }],
        });
    });

    it('should split badges into medals and campaign ribbons, highest weight first', async () => {
        get.mockReturnValue(of(apiUsers));

        const [alpha] = await firstValueFrom(service.getUsers());

        expect(alpha.medals.map((medal) => [medal.id, medal.isRibbon])).toEqual([
            ['b2', false],
            ['b1', true],
        ]);
        expect(alpha.campaignRibbons).toEqual([{ id: 'b3', name: 'Paradiso', image: '', description: 'Q4 2013' }]);
    });

    it('should count the roster users', async () => {
        get.mockReturnValue(of(apiUsers));

        expect(await firstValueFrom(service.getUserCount())).toBe(1);
    });

    it('should report no user count when the backend is unreachable', async () => {
        vi.useFakeTimers();
        get.mockReturnValue(throwError(() => new Error('down')));

        const count = firstValueFrom(service.getUserCount());
        await vi.advanceTimersByTimeAsync(2000);

        expect(await count).toBeNull();
    });
});
