import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AufstellungDienstanzugComponent, UniformBadge } from './aufstellung-dienstanzug.component';

describe('AufstellungDienstanzugComponent', () => {
    let component: AufstellungDienstanzugComponent;
    let fixture: ComponentFixture<AufstellungDienstanzugComponent>;

    const badge = (id: string): UniformBadge => ({ id, image: `/img/${id}.svg`, label: id });

    const setRibbons = (ribbons: UniformBadge[]) => {
        fixture.componentRef.setInput('ribbons', ribbons);
        fixture.detectChanges();
    };

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AufstellungDienstanzugComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(AufstellungDienstanzugComponent);
        component = fixture.componentInstance;
        setRibbons([]);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should place nothing without ribbons', () => {
        expect(component.placedRibbons()).toEqual([]);
    });

    it('should place every ribbon', () => {
        setRibbons([badge('a'), badge('b'), badge('c'), badge('d'), badge('e')]);

        expect(component.placedRibbons()).toHaveLength(5);
    });

    it('should keep the last row anchored above the pocket', () => {
        setRibbons([badge('a')]);
        const single = component.placedRibbons()[0].y;

        setRibbons([badge('a'), badge('b'), badge('c'), badge('d'), badge('e')]);
        const placed = component.placedRibbons();

        expect(placed[placed.length - 1].y).toBe(single);
    });

    it('should center an incomplete top row', () => {
        setRibbons([badge('a'), badge('b'), badge('c'), badge('d'), badge('e')]);
        const placed = component.placedRibbons();

        expect(placed[0].y).toBeLessThan(placed[1].y);
        expect(placed[0].x).toBeGreaterThan(placed[1].x);
    });

    it('should hang at most three departments', () => {
        fixture.componentRef.setInput('departments', [badge('a'), badge('b'), badge('c'), badge('d')]);
        fixture.detectChanges();

        expect(component.placedDepartments()).toHaveLength(3);
    });

    it('should chain each department below the previous one', () => {
        fixture.componentRef.setInput('departments', [badge('a'), badge('b')]);
        fixture.detectChanges();
        const [first, second] = component.placedDepartments();

        expect(second.y).toBeGreaterThan(first.y);
        expect(second.strapY).toBeGreaterThan(first.y);
    });

    it('should wear at most two activities, the first one lowest', () => {
        fixture.componentRef.setInput('activities', [badge('a'), badge('b'), badge('c')]);
        fixture.detectChanges();
        const labels = [...fixture.nativeElement.querySelectorAll('[role="button"]')].map((element) => element.getAttribute('aria-label'));
        const [first, second] = component.placedActivities();

        expect(labels).toEqual(['a', 'b']);
        expect(first.y).toBeGreaterThan(second.y);
        expect(second.x).toBe(first.x);
        expect(component.label()).toContain('2 Tätigkeitsabzeichen');
    });

    it('should resolve the shoulder board of the rank', () => {
        fixture.componentRef.setInput('rank', 'offizier');
        fixture.detectChanges();

        expect(component.rankImage()).toBe('/img/ranks/ttt-schulterklappe-offizier.svg');
    });

    it('should have no shoulder board without a rank', () => {
        expect(component.rankImage()).toBeNull();
    });

    it('should show the label of a clicked badge', () => {
        setRibbons([badge('a'), badge('b')]);
        const [first] = component.placedRibbons();

        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);

        expect(component.activeLabel()?.text).toBe('a');
    });

    it('should hide the label when the same badge is clicked again', () => {
        setRibbons([badge('a')]);
        const [first] = component.placedRibbons();

        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);
        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);

        expect(component.activeLabel()).toBeNull();
    });

    it('should switch the label when another badge is clicked', () => {
        setRibbons([badge('a'), badge('b')]);
        const [first, second] = component.placedRibbons();

        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);
        component.selectBadge(second.id, second.label, second.anchorX, second.anchorY);

        expect(component.activeLabel()?.text).toBe('b');
    });

    it('should hide the label on escape', () => {
        setRibbons([badge('a')]);
        const [first] = component.placedRibbons();
        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

        expect(component.activeLabel()).toBeNull();
    });

    it('should hide the label when clicking outside a badge', () => {
        setRibbons([badge('a')]);
        const [first] = component.placedRibbons();
        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);

        document.body.click();

        expect(component.activeLabel()).toBeNull();
    });

    it('should not clear the label when the click came from a badge', () => {
        setRibbons([badge('a'), badge('b')]);
        const badges = fixture.nativeElement.querySelectorAll('[role="button"]');

        badges[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));

        expect(component.activeLabel()?.text).toBe('b');
    });

    it('should anchor the label inside the viewBox', () => {
        setRibbons([badge('a')]);
        const [first] = component.placedRibbons();

        component.selectBadge(first.id, first.label, first.anchorX, first.anchorY);
        const active = component.activeLabel()!;

        expect(Number.parseFloat(active.left)).toBeGreaterThan(0);
        expect(Number.parseFloat(active.left)).toBeLessThan(100);
        expect(Number.parseFloat(active.top)).toBeGreaterThan(0);
        expect(Number.parseFloat(active.top)).toBeLessThan(100);
    });
});

describe('AufstellungDienstanzugComponent name tag', () => {
    let component: AufstellungDienstanzugComponent;
    let fixture: ComponentFixture<AufstellungDienstanzugComponent>;

    /** Every character is 0.6 wide at font size 1 */
    const textWidth = (text: string) => Array.from(text).length * 0.6;

    const setName = async (name: string | null) => {
        fixture.componentRef.setInput('name', name);
        await fixture.whenStable();
    };

    beforeEach(async () => {
        Object.defineProperty(document, 'fonts', { configurable: true, value: { load: () => Promise.resolve([]) } });
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
            font: '',
            measureText: (text: string) => ({ width: textWidth(text) * 100 }),
        } as unknown as CanvasRenderingContext2D);

        await TestBed.configureTestingModule({
            imports: [AufstellungDienstanzugComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(AufstellungDienstanzugComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('ribbons', []);
    });

    afterEach(() => {
        Reflect.deleteProperty(document, 'fonts');
        vi.restoreAllMocks();
    });

    it('should have no tag without a name', async () => {
        await setName('  ');

        expect(component.nameTag()).toBeNull();
        expect(fixture.nativeElement.querySelector('text')).toBeNull();
    });

    it('should write a short name in capitals at full size', async () => {
        await setName('Mustermann');

        expect(component.nameTag()).toMatchObject({ text: 'MUSTERMANN', fontSize: 7.6 });
        expect(component.nameTag()?.transform).toContain('scale(1 1)');
        expect(component.label()).toContain('von Mustermann');
    });

    it('should keep the ß of a name', async () => {
        await setName('Straße');

        expect(component.nameTag()?.text).toBe('STRAẞE');
    });

    it('should shrink a longer name before cutting it', async () => {
        await setName('Abcdefghijklmn');

        expect(component.nameTag()?.text).toBe('ABCDEFGHIJKLMN');
        expect(component.nameTag()?.fontSize).toBeLessThan(7.6);
    });

    it('should cut a very long name off so it still fits the tag', async () => {
        await setName('Abcdefghijklmnopqrstuvwxyz');
        const tag = component.nameTag()!;
        const scaleX = Number(/scale\(([\d.]+) 1\)/.exec(tag.transform)?.[1]);

        expect(tag.text.endsWith('…')).toBe(true);
        expect(tag.fontSize).toBe(6);
        expect(textWidth(tag.text) * tag.fontSize * scaleX).toBeCloseTo(58);
    });

    it('should draw the tag on top of the flap that covers the medal', async () => {
        fixture.componentRef.setInput('medal', { id: 'moh', image: '/img/moh.svg', label: 'Medal of Honor' });
        await setName('Mustermann');
        const elements = [...fixture.nativeElement.querySelector('svg').children];
        const flap = elements.findIndex((element) => element.querySelector('[fill="url(#tttFlap)"]'));
        const name = elements.findIndex((element) => element.tagName === 'text');

        expect(flap).toBeGreaterThan(-1);
        expect(name).toBeGreaterThan(flap);
    });

    it('should let clicks through the tag to the ribbons and the medal below', async () => {
        await setName('Mustermann');
        const tag = fixture.nativeElement.querySelector('image[href="/img/ttt-namensschild.svg"]');

        expect(tag.style.pointerEvents).toBe('none');
    });
});
