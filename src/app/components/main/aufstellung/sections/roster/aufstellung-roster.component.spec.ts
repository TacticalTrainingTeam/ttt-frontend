import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AufstellungRosterComponent } from './aufstellung-roster.component';
import { Member } from '../../../../../shared/types/aufstellung.types';

const createMember = (overrides: Partial<Member> = {}): Member => ({
    id: '1',
    name: 'Testmember',
    rank: 'soldat',
    avatar: '',
    memberSince: '2020-01-01',
    medals: [],
    campaignRibbons: [],
    abteilungen: [],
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
        fixture.componentRef.setInput('membersByRank', { offizier: [], unteroffizier: [], veteran: [], soldat: [], rekrut: [], gast: [] });
        fixture.componentRef.setInput('title', 'Personalaufstellung');
        fixture.componentRef.setInput('subtitle', 'Unsere Mitglieder');
        fixture.detectChanges();
    });

    const renderSoldiers = (...soldiers: Member[]): HTMLElement => {
        fixture.componentRef.setInput('rankOrder', ['soldat']);
        fixture.componentRef.setInput('membersByRank', {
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

    it('should list each member by full name with department plaques and without a rank label', () => {
        const entry = renderSoldiers(
            createMember({
                name: 'Hans-Peter Müller-Lüdenscheidt',
                abteilungen: [{ id: 'a1', name: 'Missionsbau', icon: '/img/departments/missionsbau.svg', description: '' }],
            })
        ).querySelector<HTMLButtonElement>('li button');

        expect(entry?.textContent?.trim()).toBe('Hans-Peter Müller-Lüdenscheidt');
        expect(entry?.querySelector('img[alt="Missionsbau"]')).not.toBeNull();
    });

    it('should show the avatar as a decorative image so the name alone labels the entry', () => {
        const entry = renderSoldiers(createMember({ avatar: 'https://auth.example.org/avatar.png' })).querySelector('li button');

        const avatar = entry?.querySelector('img');

        expect(avatar?.getAttribute('src')).toBe('https://auth.example.org/avatar.png');
        expect(avatar?.getAttribute('alt')).toBe('');
    });

    it('should label each rank list with its heading', () => {
        const list = renderSoldiers(createMember()).querySelector('ul');

        expect(fixture.nativeElement.querySelector(`#${list?.getAttribute('aria-labelledby')}`)?.textContent?.trim()).toBe('Soldat');
    });

    it('should open the details dialog when a member entry is clicked', () => {
        const member = createMember();

        renderSoldiers(member).querySelector<HTMLButtonElement>('li button')?.click();

        expect(component.selectedMember()).toBe(member);
    });

    it('should use the singular for a single member', () => {
        expect(component.memberCountLabel(1)).toBe('1 Mitglied');
        expect(component.memberCountLabel(2)).toBe('2 Mitglieder');
    });

    it('should open the details dialog for a member with awards', () => {
        const member = createMember({ medals: [{ id: 'm1', name: 'Medal', description: '', image: '' }] });

        component.openMemberDetails(member);

        expect(component.selectedMember()).toBe(member);
    });

    it('should open the details dialog for a member without any awards', () => {
        const member = createMember();

        component.openMemberDetails(member);

        expect(component.selectedMember()).toBe(member);
    });

    it('should report that a member without awards has nothing to list', () => {
        expect(component.hasListedDetails(createMember())).toBe(false);
    });

    it('should rack merits before campaign ribbons and leave badges without an image off the uniform', () => {
        const member = createMember({
            medals: [{ id: 'm1', name: 'Medien Gold', description: '', image: '/gold.svg' }],
            campaignRibbons: [
                { id: 'c1', name: 'Paradiso', description: '', image: '/paradiso.png' },
                { id: 'c2', name: 'Themis', description: '', image: '' },
            ],
        });

        component.openMemberDetails(member);

        expect(component.rackRibbons().map((item) => item.id)).toEqual(['m1', 'c1']);
        expect(component.campaignItems().map((item) => item.id)).toEqual(['c1', 'c2']);
    });

    it('should describe merits and campaigns by their description in the side list', () => {
        const member = createMember({
            medals: [{ id: 'm1', name: 'Ehrenmedaille', description: 'Für besondere Verdienste', image: '' }],
            campaignRibbons: [{ id: 'c1', name: 'Paradiso', description: 'Q4 2013', image: '' }],
        });

        component.openMemberDetails(member);

        expect([...component.meritItems(), ...component.campaignItems()].map(({ caption, detail }) => [caption, detail])).toEqual([
            ['Ehrenmedaille', 'Für besondere Verdienste'],
            ['Paradiso', 'Q4 2013'],
        ]);
    });

    it('should keep hanging medals out of the ribbon bar but in the side list', () => {
        const member = createMember({
            medals: [
                { id: 'hanging', name: 'Medal of Honor', description: '', image: '/medal-of-honor.svg', isRibbon: false },
                { id: 'racked', name: 'Medien Gold', description: '', image: '/gold.svg' },
            ],
        });

        component.openMemberDetails(member);

        expect(component.meritItems().map((item) => item.id)).toEqual(['hanging', 'racked']);
        expect(component.rackRibbons().map((item) => item.id)).toEqual(['racked']);
        expect(component.uniformMedal()?.id).toBe('hanging');
    });

    it('should clear the selected member when the dialog is closed', () => {
        const member = createMember({ medals: [{ id: 'm1', name: 'Medal', description: '', image: '' }] });
        component.openMemberDetails(member);

        component.onDetailsVisibleChange(false);

        expect(component.selectedMember()).toBeNull();
    });

    it('should emit the opened member so the parent can sync the URL', () => {
        const member = createMember();
        const opened = vi.fn();
        component.memberOpened.subscribe(opened);

        component.openMemberDetails(member);
        component.onDetailsVisibleChange(false);

        expect(opened).toHaveBeenNthCalledWith(1, member);
        expect(opened).toHaveBeenNthCalledWith(2, null);
    });

    it('should open the deep-linked member once it is set', () => {
        const member = createMember({ name: 'Deeplinked' });

        fixture.componentRef.setInput('deepLinkedMember', member);
        fixture.detectChanges();

        expect(component.selectedMember()).toBe(member);
    });
});
