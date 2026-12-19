import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { MemberService } from './member.service';
import { ApiUser } from '../../shared/types/member.types';

const users: ApiUser[] = [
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

describe('MemberService', () => {
    const get = vi.fn();
    let service: MemberService;

    beforeEach(() => {
        get.mockReset();
        TestBed.configureTestingModule({ providers: [{ provide: ApiService, useValue: { get } }] });
        service = TestBed.inject(MemberService);
    });

    afterEach(() => vi.useRealTimers());

    it('should map users with a roster rank and leave out all others', async () => {
        get.mockReturnValue(of(users));

        const members = await firstValueFrom(service.getAllMembers());

        expect(get).toHaveBeenCalledWith('/api/v1/users');
        expect(members).toHaveLength(1);
        expect(members[0]).toMatchObject({
            id: 'u1',
            rank: 'offizier',
            avatar: '',
            memberSince: null,
            abteilungen: [{ id: 'd1', name: 'Abteilung Technik', icon: '/technik.svg', description: 'Technik' }],
        });
    });

    it('should split badges into medals and campaign ribbons, highest weight first', async () => {
        get.mockReturnValue(of(users));

        const [alpha] = await firstValueFrom(service.getAllMembers());

        expect(alpha.medals.map((medal) => [medal.id, medal.isRibbon])).toEqual([
            ['b2', false],
            ['b1', true],
        ]);
        expect(alpha.campaignRibbons).toEqual([{ id: 'b3', name: 'Paradiso', image: '', description: 'Q4 2013' }]);
    });

    it('should count the roster members', async () => {
        get.mockReturnValue(of(users));

        expect(await firstValueFrom(service.getTotalMembers())).toBe(1);
    });

    it('should report no member count when the backend is unreachable', async () => {
        vi.useFakeTimers();
        get.mockReturnValue(throwError(() => new Error('down')));

        const count = firstValueFrom(service.getTotalMembers());
        await vi.advanceTimersByTimeAsync(2000);

        expect(await count).toBeNull();
    });
});
