import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { UserService } from './user.service';
import { User } from '../../shared/types/user.types';

// Untyped on purpose: the backend sends null for unset fields, which the contract does not declare
const apiUsers = [
    {
        id: 'u1',
        name: 'Alpha',
        rank: { id: 'r1', code: 'OFFIZIER', type: 'RANK', name: 'Offizier' },
        roles: [
            { id: 'r1', code: 'OFFIZIER', type: 'RANK', name: 'Offizier' },
            { id: 'd1', code: 'ABTEILUNG_TECHNIK', type: 'DEPARTMENT', name: 'Abteilung Technik', description: 'Technik' },
            { id: 'f1', code: 'TRAINER', type: 'FUNCTION', name: 'Trainer', description: null },
            { id: 'f2', code: 'MISSIONSBAUER', type: 'FUNCTION', name: 'Missionsbauer', description: null },
            { id: 'o1', code: 'OFFIZIER_TRAININGS', type: 'FUNCTION', name: 'Offizier Trainings', description: null },
            { id: 'o2', code: 'OFFIZIER_PERSONAL', type: 'FUNCTION', name: 'Offizier Personal', description: null },
            { id: 'o3', code: 'OFFIZIER_EVENTS', type: 'FUNCTION', name: 'Offizier Events', description: null },
            { id: 'f3', code: 'ADMIN', type: 'FUNCTION', name: 'Admin', description: null },
        ],
        badges: [
            { id: 'b1', type: 'ACHIEVEMENT', name: 'Training Gold', weight: 40, imageUrl: '/badges/training-gold.svg' },
            { id: 'b2', type: 'MEDAL', name: 'Medal of Honor', weight: 1, imageUrl: '/badges/medal-of-honor.svg' },
            {
                id: 'b3',
                type: 'CAMPAIGN',
                name: 'Paradiso',
                weight: 101,
                description: 'Q4 2013',
                imageUrl: '/badges/kampagne-paradiso.png',
            },
        ],
        avatarUrl: null,
        memberSince: null,
    },
    { id: 'u2', name: 'Partner', rank: { id: 'r2', code: 'PARTNER', type: 'RANK', name: 'Partner' }, roles: [], badges: [] },
    { id: 'u3', name: 'Nur Funktion', rank: null, roles: [{ id: 'f1', code: 'TRAINER', type: 'FUNCTION', name: 'Trainer' }], badges: [] },
    { id: 'u4', name: 'Gast', rank: { id: 'r3', code: 'GAST', type: 'RANK', name: 'Gast' }, roles: [], badges: [] },
];

describe('UserService', () => {
    let service: UserService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
        service = TestBed.inject(UserService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        vi.useRealTimers();
        httpMock.verify();
    });

    function loadUsers(): Promise<User[]> {
        const users = firstValueFrom(service.getUsers());
        httpMock.expectOne('/api/v1/users').flush(apiUsers);
        return users;
    }

    it('should map users with a roster rank and leave out all others', async () => {
        const users = await loadUsers();

        expect(users.map((user) => user.id)).toEqual(['u1', 'u4']);
        expect(users[0]).toMatchObject({
            id: 'u1',
            rank: 'offizier',
            avatar: '',
            memberSince: null,
            abteilungen: [{ id: 'd1', name: 'Abteilung Technik', description: 'Technik' }],
        });
    });

    it('should take the department plaque by role code', async () => {
        const [alpha] = await loadUsers();

        expect(alpha.abteilungen[0].icon).toBe('/img/departments/ttt-abt-technik-plakette.svg');
    });

    it('should list the departments alphabetically, whatever order the backend sends', async () => {
        const department = (name: string) => ({ id: name, code: name, type: 'DEPARTMENT', name });
        const users = firstValueFrom(service.getUsers());
        httpMock.expectOne('/api/v1/users').flush([{ ...apiUsers[0], roles: ['Technik', 'Ausbildung', 'Personal'].map(department) }]);

        const [alpha] = await users;

        expect(alpha.abteilungen.map((abteilung) => abteilung.name)).toEqual(['Ausbildung', 'Personal', 'Technik']);
    });

    it('should take the function roles with an activity badge in wearing order', async () => {
        const [alpha] = await loadUsers();

        expect(alpha.taetigkeiten.map(({ id, icon }) => [id, icon])).toEqual([
            ['f2', '/img/taetigkeiten/ttt-taetigkeit-missionsbau.svg'],
            ['f1', '/img/taetigkeiten/ttt-taetigkeit-trainer.svg'],
        ]);
    });

    it('should list the exact officer titles without the plain rank and Offizier Events', async () => {
        const [alpha, gast] = await loadUsers();

        expect(alpha.offizierTitel).toBe('Offizier für Personal, Offizier für Trainings');
        expect(gast.offizierTitel).toBe('');
    });

    it('should split badges into medals and campaign ribbons, lowest weight first', async () => {
        const [alpha] = await loadUsers();

        expect(alpha.medals.map((medal) => [medal.id, medal.isRibbon])).toEqual([
            ['b2', false],
            ['b1', true],
        ]);
        expect(alpha.campaignRibbons).toEqual([
            { id: 'b3', name: 'Paradiso', image: '/badges/kampagne-paradiso.png', description: 'Q4 2013' },
        ]);
    });

    it('should count the roster users without Gäste', async () => {
        const count = firstValueFrom(service.getUserCount());
        httpMock.expectOne('/api/v1/users').flush(apiUsers);

        expect(await count).toBe(1);
    });

    it('should report no user count when the backend is unreachable', async () => {
        vi.useFakeTimers();

        const count = firstValueFrom(service.getUserCount());
        // The first request and both retries fail
        for (let attempt = 0; attempt < 3; attempt++) {
            httpMock.expectOne('/api/v1/users').flush(null, { status: 503, statusText: 'Service Unavailable' });
            await vi.advanceTimersByTimeAsync(1000);
        }

        expect(await count).toBeNull();
    });
});
