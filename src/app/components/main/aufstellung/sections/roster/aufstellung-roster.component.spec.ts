import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AufstellungRosterComponent } from './aufstellung-roster.component';
import { User } from '../../../../../shared/types/user.types';

const createUser = (overrides: Partial<User> = {}): User => ({
    id: '1',
    name: 'Testuser',
    rank: 'soldat',
    avatar: '',
    memberSince: '2020-01-01',
    medals: [],
    campaignRibbons: [],
    abteilungen: [],
    taetigkeiten: [],
    ...overrides,
});

describe('AufstellungRosterComponent', () => {
    let component: AufstellungRosterComponent;
    let fixture: ComponentFixture<AufstellungRosterComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AufstellungRosterComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(AufstellungRosterComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('rankOrder', []);
        fixture.componentRef.setInput('rankInfo', {
            offizier: { name: 'Offizier', shortName: 'Off.', icon: '', color: 'text-yellow-400', priority: 1 },
            unteroffizier: { name: 'Unteroffizier', shortName: 'Uffz.', icon: '', color: 'text-gray-400', priority: 2 },
            veteran: { name: 'Veteran', shortName: 'Vet.', icon: '', color: 'text-green-400', priority: 3 },
            soldat: { name: 'Soldat', shortName: 'Sdt.', icon: '', color: 'text-blue-600', priority: 4 },
            rekrut: { name: 'Rekrut', shortName: 'Rekr.', icon: '', color: 'text-blue-300', priority: 5 },
            gast: { name: 'Gast', shortName: 'Gast', icon: '', color: 'text-gray-300', priority: 6 },
        });
        fixture.componentRef.setInput('usersByRank', { offizier: [], unteroffizier: [], veteran: [], soldat: [], rekrut: [], gast: [] });
        fixture.componentRef.setInput('title', 'Personalaufstellung');
        fixture.componentRef.setInput('subtitle', 'Unsere Mitglieder');
        fixture.detectChanges();
    });

    const renderSoldiers = (...soldiers: User[]): HTMLElement => {
        fixture.componentRef.setInput('rankOrder', ['soldat']);
        fixture.componentRef.setInput('usersByRank', {
            offizier: [],
            unteroffizier: [],
            veteran: [],
            soldat: soldiers,
            rekrut: [],
            gast: [],
        });
        fixture.detectChanges();
        return fixture.nativeElement;
    };

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should list each user by full name with department plaques and without a rank label', () => {
        const entry = renderSoldiers(
            createUser({
                name: 'Hans-Peter Müller-Lüdenscheidt',
                abteilungen: [{ id: 'a1', name: 'Missionsbau', icon: '/img/departments/missionsbau.svg', description: '' }],
            })
        ).querySelector<HTMLButtonElement>('li button');

        expect(entry?.textContent?.trim()).toBe('Hans-Peter Müller-Lüdenscheidt');
        expect(entry?.querySelector('img[alt="Missionsbau"]')).not.toBeNull();
    });

    it('should show the avatar as a decorative image so the name alone labels the entry', () => {
        const entry = renderSoldiers(createUser({ avatar: 'https://auth.example.org/avatar.png' })).querySelector('li button');

        const avatar = entry?.querySelector('img');

        expect(avatar?.getAttribute('src')).toBe('https://auth.example.org/avatar.png');
        expect(avatar?.getAttribute('alt')).toBe('');
    });

    it('should label each rank list with its heading', () => {
        const list = renderSoldiers(createUser()).querySelector('ul');

        expect(fixture.nativeElement.querySelector(`#${list?.getAttribute('aria-labelledby')}`)?.textContent?.trim()).toBe('Soldat');
    });

    it('should open the details dialog when a user entry is clicked', () => {
        const user = createUser();

        renderSoldiers(user).querySelector<HTMLButtonElement>('li button')?.click();

        expect(component.selectedUser()).toBe(user);
    });

    it('should label the count by rank, in singular or plural', () => {
        expect(component.userCountLabel('soldat', 1)).toBe('1 Mitglied');
        expect(component.userCountLabel('soldat', 2)).toBe('2 Mitglieder');
        expect(component.userCountLabel('gast', 1)).toBe('1 Gast');
        expect(component.userCountLabel('gast', 2)).toBe('2 Gäste');
    });

    it('should open the details dialog for a user with awards', () => {
        const user = createUser({ medals: [{ id: 'm1', name: 'Medal', description: '', image: '' }] });

        component.openUserDetails(user);

        expect(component.selectedUser()).toBe(user);
    });

    it('should open the details dialog for a user without any awards', () => {
        const user = createUser();

        component.openUserDetails(user);

        expect(component.selectedUser()).toBe(user);
    });

    it('should report that a user without awards has nothing to list', () => {
        expect(component.hasListedDetails(createUser())).toBe(false);
    });

    it('should wear activities with a badge on the uniform and list all of them', () => {
        const user = createUser({
            taetigkeiten: [
                { id: 't1', name: 'Missionsbauer', icon: '/img/taetigkeiten/missionsbau.svg', description: '' },
                { id: 't2', name: 'Ohne Bild', icon: '', description: '' },
            ],
        });

        component.openUserDetails(user);
        fixture.detectChanges();
        const list = [...document.querySelectorAll('h5')].find(
            (heading) => heading.textContent?.trim() === 'Tätigkeiten'
        )?.nextElementSibling;

        expect(component.uniformActivities().map((badge) => badge.id)).toEqual(['t1']);
        expect([...(list?.querySelectorAll('li') ?? [])].map((entry) => entry.textContent?.trim())).toEqual(['Missionsbauer', 'Ohne Bild']);
    });

    it('should rack merits before campaign ribbons and leave badges without an image off the uniform', () => {
        const user = createUser({
            medals: [{ id: 'm1', name: 'Medien Gold', description: '', image: '/gold.svg' }],
            campaignRibbons: [
                { id: 'c1', name: 'Paradiso', description: '', image: '/paradiso.png' },
                { id: 'c2', name: 'Themis', description: '', image: '' },
            ],
        });

        component.openUserDetails(user);

        expect(component.rackRibbons().map((item) => item.id)).toEqual(['m1', 'c1']);
        expect(component.campaignItems().map((item) => item.id)).toEqual(['c1', 'c2']);
    });

    it('should describe merits and campaigns by their description in the side list', () => {
        const user = createUser({
            medals: [{ id: 'm1', name: 'Ehrenmedaille', description: 'Für besondere Verdienste', image: '' }],
            campaignRibbons: [{ id: 'c1', name: 'Paradiso', description: 'Q4 2013', image: '' }],
        });

        component.openUserDetails(user);

        expect([...component.meritItems(), ...component.campaignItems()].map(({ label, detail }) => [label, detail])).toEqual([
            ['Ehrenmedaille', 'Für besondere Verdienste'],
            ['Paradiso', 'Q4 2013'],
        ]);
    });

    it('should keep hanging medals out of the ribbon bar but in the side list', () => {
        const user = createUser({
            medals: [
                { id: 'hanging', name: 'Medal of Honor', description: '', image: '/medal-of-honor.svg', isRibbon: false },
                { id: 'racked', name: 'Medien Gold', description: '', image: '/gold.svg' },
            ],
        });

        component.openUserDetails(user);

        expect(component.meritItems().map((item) => item.id)).toEqual(['hanging', 'racked']);
        expect(component.rackRibbons().map((item) => item.id)).toEqual(['racked']);
        expect(component.uniformMedal()?.id).toBe('hanging');
    });

    it('should clear the selected user when the dialog is closed', () => {
        const user = createUser({ medals: [{ id: 'm1', name: 'Medal', description: '', image: '' }] });
        component.openUserDetails(user);

        component.onDetailsVisibleChange(false);

        expect(component.selectedUser()).toBeNull();
    });

    it('should emit the opened user so the parent can sync the URL', () => {
        const user = createUser();
        const opened = vi.fn();
        component.userOpened.subscribe(opened);

        component.openUserDetails(user);
        component.onDetailsVisibleChange(false);

        expect(opened).toHaveBeenNthCalledWith(1, user);
        expect(opened).toHaveBeenNthCalledWith(2, null);
    });

    it('should open the deep-linked user once it is set', () => {
        const user = createUser({ name: 'Deeplinked' });

        fixture.componentRef.setInput('deepLinkedUser', user);
        fixture.detectChanges();

        expect(component.selectedUser()).toBe(user);
    });
});
