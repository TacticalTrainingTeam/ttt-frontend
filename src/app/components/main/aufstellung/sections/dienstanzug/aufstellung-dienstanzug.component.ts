import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    HostListener,
    inject,
    input,
    signal,
} from '@angular/core';
import { ActivableDirective } from '../../../../../shared/directives/activable.directive';
import { RankType } from '../../../../../shared/types/user.types';

export interface UniformBadge {
    id: string;
    image: string;
    label: string;
}

interface PlacedBadge extends UniformBadge {
    x: number;
    y: number;
    /** Center of the upper edge, where the label is anchored */
    anchorX: number;
    anchorY: number;
}

interface HangerBadge extends PlacedBadge {
    strapY: number;
    strapHeight: number;
}

interface NameTag {
    text: string;
    fontSize: number;
    transform: string;
}

interface ActiveLabel {
    id: string;
    text: string;
    left: string;
    top: string;
}

const VIEW = { x: 0, y: 14, width: 430, height: 290 };
const RACK = { x: 262, bottom: 173, columns: 4, width: 20.5, height: 5.61 };
const HANGER = {
    buttonX: 140.52,
    buttonY: 193.9,
    size: 27,
    step: 30,
    firstTop: 208,
    strapWidth: 4.8,
    strapRadius: 2.4,
    /** the first strap starts behind the button so the plaque does not stick to it */
    strapLift: 5,
    max: 3,
};
/** Above the left pocket, the side without ribbons; the first badge takes the lower slot */
const ACTIVITY = { x: 112.5, width: 56, height: 19.1, slotY: [152.2, 132] };
/** The rank overlay covers the whole jacket, so only these hit areas make the shoulder boards clickable */
const SHOULDER = {
    left: { x: 55, y: 46, width: 70, height: 40 },
    right: { x: 305, y: 46, width: 70, height: 40 },
};
/** scaleX approximates the CSS perspective(107px) rotateY(22deg) */
const CREST = { x: 374, y: 121, width: 47, height: 53.9, rotate: -4, scaleX: 0.927 };
const MEDAL = { x: 277.4, y: 190, width: 50, height: 85.7 };
/** On the right pocket flap; a long name first gets smaller, then narrower, and is cut off last */
const NAME_TAG = { x: 271.4, y: 176.1, width: 64, height: 9.6, textWidth: 58, fontSize: 7.6, minFontSize: 6, minScaleX: 0.84 };
const NAME_FONT = { weight: 600, family: 'Rubik, sans-serif' };
const RIGHT_FLAP = {
    button: { x: 303.38, y: 192.4, radius: 6.3 },
    path:
        'M 265.68,174.87 H 341.08 A 4.5 4.5 0 0 1 345.58,179.37 V 191.87 ' +
        'C 345.58,198.87 318.38,202.67 303.38,203.87 ' +
        'C 288.38,202.67 261.18,198.87 261.18,191.87 V 179.37 ' +
        'A 4.5 4.5 0 0 1 265.68,174.87 Z',
    seams: [
        { d: 'M 266.68,176.87 H 340.08', stroke: '#f2f6f9', opacity: 0.38, width: 0.9 },
        { d: 'M 263.38,182.87 V 191.87', stroke: '#f2f6f9', opacity: 0.24, width: 0.9 },
        { d: 'M 343.38,182.87 V 191.87', stroke: '#666b71', opacity: 0.36, width: 1 },
        {
            d: 'M 264.38,194.47 C 264.38,199.47 289.38,200.47 303.38,201.47 C 317.38,200.47 342.38,199.47 342.38,194.47',
            stroke: '#eef2f6',
            opacity: 0.28,
            width: 0.9,
        },
    ],
};

/** measure returns the width at font size 1 */
function fitName(name: string, measure: (text: string) => number): NameTag {
    // toUpperCase would turn ß into SS
    let text = name.replaceAll('ß', 'ẞ').toUpperCase();
    const fontSize = Math.max(NAME_TAG.minFontSize, Math.min(NAME_TAG.fontSize, NAME_TAG.textWidth / measure(text)));
    const characters = Array.from(text);
    while (measure(text) * fontSize * NAME_TAG.minScaleX > NAME_TAG.textWidth && characters.length > 1) {
        characters.pop();
        text = `${characters.join('').trimEnd()}…`;
    }
    const scaleX = Math.min(1, NAME_TAG.textWidth / (measure(text) * fontSize));
    // Capitals are about 0.7 of the font size high
    const baseline = NAME_TAG.y + NAME_TAG.height / 2 + fontSize * 0.35;
    return { text, fontSize, transform: `translate(${NAME_TAG.x + NAME_TAG.width / 2} ${baseline}) scale(${scaleX} 1)` };
}

@Component({
    selector: 'ttt-aufstellung-dienstanzug',
    standalone: true,
    imports: [ActivableDirective],
    templateUrl: './aufstellung-dienstanzug.component.html',
    styleUrl: './aufstellung-dienstanzug.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AufstellungDienstanzugComponent {
    ribbons = input.required<UniformBadge[]>();
    departments = input<UniformBadge[]>([]);
    activities = input<UniformBadge[]>([]);
    medal = input<UniformBadge | null>(null);
    rank = input<RankType | null>(null);
    rankLabel = input<string | null>(null);
    name = input<string | null>(null);

    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly nameFontLoaded = signal(false);
    private nameCanvas?: CanvasRenderingContext2D | null;

    /** Label shown after clicking a badge; null while nothing is selected */
    readonly activeLabel = signal<ActiveLabel | null>(null);

    /** Measured in the browser once the font is there, so prerendering leaves the tag out */
    readonly nameTag = computed(() => {
        const name = this.name()?.trim();
        return name && this.nameFontLoaded() ? fitName(name, (text) => this.measureName(text)) : null;
    });

    protected readonly viewBox = `${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`;
    protected readonly rack = RACK;
    protected readonly hangerGeometry = HANGER;
    protected readonly activityGeometry = ACTIVITY;
    protected readonly shoulder = SHOULDER;
    protected readonly crestGeometry = CREST;
    protected readonly medalGeometry = MEDAL;
    protected readonly rightFlap = RIGHT_FLAP;
    protected readonly nameFont = NAME_FONT;

    constructor() {
        afterNextRender(() => {
            const loaded = () => this.nameFontLoaded.set(true);
            // jsdom has no font loading
            document.fonts?.load(`${NAME_FONT.weight} 1em ${NAME_FONT.family}`).then(loaded, loaded);
        });
    }

    protected readonly crestTransform =
        `translate(${CREST.x + CREST.width / 2} ${CREST.y + CREST.height / 2}) ` +
        `rotate(${CREST.rotate}) scale(${CREST.scaleX} 1) ` +
        `translate(${-(CREST.x + CREST.width / 2)} ${-(CREST.y + CREST.height / 2)})`;

    /** Bottom-anchored above the pocket; an incomplete row sits centered on top, as on a real ribbon bar */
    readonly placedRibbons = computed<PlacedBadge[]>(() => {
        const items = this.ribbons();
        const rows = Math.ceil(items.length / RACK.columns);
        const placed: PlacedBadge[] = [];
        let index = 0;

        for (let row = 0; row < rows; row++) {
            const count = row === 0 ? items.length - (rows - 1) * RACK.columns : RACK.columns;
            const rowX = RACK.x + ((RACK.columns - count) * RACK.width) / 2;

            for (let column = 0; column < count; column++) {
                const x = rowX + column * RACK.width;
                const y = RACK.bottom - (rows - row) * RACK.height;
                placed.push({ ...items[index++], x, y, anchorX: x + RACK.width / 2, anchorY: y });
            }
        }

        return placed;
    });

    /** Chain below the left pocket button; further departments stay in the list under the uniform */
    readonly placedDepartments = computed<HangerBadge[]>(() =>
        this.departments()
            .slice(0, HANGER.max)
            .map((department, index) => {
                const y = HANGER.firstTop + index * HANGER.step;
                const strapY = index === 0 ? HANGER.buttonY - HANGER.strapLift : y - (HANGER.step - HANGER.size);
                return {
                    ...department,
                    x: HANGER.buttonX - HANGER.size / 2,
                    y,
                    strapY,
                    strapHeight: y - strapY + 0.6,
                    anchorX: HANGER.buttonX,
                    anchorY: y,
                };
            })
    );

    /** Further activities stay in the list beside the uniform */
    readonly placedActivities = computed<PlacedBadge[]>(() =>
        this.activities()
            .slice(0, ACTIVITY.slotY.length)
            .map((activity, index) => {
                const y = ACTIVITY.slotY[index];
                return { ...activity, x: ACTIVITY.x, y, anchorX: ACTIVITY.x + ACTIVITY.width / 2, anchorY: y };
            })
    );

    readonly rankImage = computed(() => (this.rank() ? `/img/ranks/ttt-schulterklappe-${this.rank()}.svg` : null));

    protected readonly medalAnchor = { x: MEDAL.x + MEDAL.width / 2, y: MEDAL.y + MEDAL.height / 2 };
    protected readonly rankAnchor = {
        left: { x: SHOULDER.left.x + SHOULDER.left.width / 2, y: SHOULDER.left.y },
        right: { x: SHOULDER.right.x + SHOULDER.right.width / 2, y: SHOULDER.right.y },
    };

    readonly label = computed(() => {
        const name = this.name()?.trim();
        const parts = [name ? `TTT Dienstanzug von ${name}` : 'TTT Dienstanzug', `${this.placedRibbons().length} Auszeichnungen`];
        if (this.rank()) {
            parts.push(`Rang ${this.rank()}`);
        }
        if (this.placedDepartments().length > 0) {
            parts.push(`${this.placedDepartments().length} Abteilungen`);
        }
        const medal = this.medal();
        if (medal) {
            parts.push(medal.label);
        }
        if (this.placedActivities().length > 0) {
            parts.push(`${this.placedActivities().length} Tätigkeitsabzeichen`);
        }
        return parts.join(', ');
    });

    /** Clicking the same badge again hides its label */
    selectBadge(id: string, text: string, anchorX: number, anchorY: number): void {
        if (this.activeLabel()?.id === id) {
            this.activeLabel.set(null);
            return;
        }
        this.activeLabel.set({
            id,
            text,
            left: `${((anchorX - VIEW.x) / VIEW.width) * 100}%`,
            top: `${((anchorY - VIEW.y) / VIEW.height) * 100}%`,
        });
    }

    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.activeLabel.set(null);
    }

    /** Badge clicks bubble up here after selectBadge ran, so only clicks elsewhere clear the label */
    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event): void {
        const target = event.target as Element | null;
        const badge = target?.closest('[role="button"]');
        if (badge && this.host.nativeElement.contains(badge)) {
            return;
        }
        this.activeLabel.set(null);
    }

    /** Width at font size 1 */
    private measureName(text: string): number {
        this.nameCanvas ??= document.createElement('canvas').getContext('2d');
        if (!this.nameCanvas) {
            return 0;
        }
        this.nameCanvas.font = `${NAME_FONT.weight} 100px ${NAME_FONT.family}`;
        return this.nameCanvas.measureText(text).width / 100;
    }
}
