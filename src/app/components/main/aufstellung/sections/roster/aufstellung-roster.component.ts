import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';
import { Dialog } from '@openng/optimus-ui/dialog';
import { Tooltip } from '@openng/optimus-ui/tooltip';
import { Abteilung, Award, RankType, User } from '../../../../../shared/types/user.types';
import { RankInfoMap, UsersByRank } from '../../../../../shared/types/aufstellung.types';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { AufstellungDienstanzugComponent, UniformBadge } from '../dienstanzug/aufstellung-dienstanzug.component';

/** Merit ribbon or campaign ribbon for the ribbon bar and the side list; label is the badge name in both */
interface RibbonItem extends UniformBadge {
    /** Second line in the side list */
    detail: string;
    /** Worn on the ribbon bar; hanging medals (isRibbon: false) are listed but not racked */
    isRacked: boolean;
}

function toRibbonItem(award: Award, isRacked: boolean): RibbonItem {
    return {
        id: award.id,
        image: award.image,
        label: award.name,
        detail: award.description,
        isRacked,
    };
}

/** Departments and activities without an image are only listed */
function toUniformBadges(entries: Abteilung[]): UniformBadge[] {
    return entries.filter((entry) => entry.icon).map((entry) => ({ id: entry.id, image: entry.icon, label: entry.name }));
}

@Component({
    selector: 'ttt-aufstellung-roster',
    standalone: true,
    imports: [NgClass, NgTemplateOutlet, Dialog, Tooltip, SectionHeaderComponent, AufstellungDienstanzugComponent],
    templateUrl: './aufstellung-roster.component.html',
    styleUrl: './aufstellung-roster.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AufstellungRosterComponent {
    usersByRank = input.required<UsersByRank>();
    rankOrder = input.required<readonly RankType[]>();
    rankInfo = input.required<RankInfoMap>();
    title = input.required<string>();
    subtitle = input.required<string>();
    /** User to open on load, e.g. from a ?mitglied= deep link */
    deepLinkedUser = input<User | null>(null);

    /** Emits the user whose dialog is now open, or null once it closes; lets the parent sync the URL */
    readonly userOpened = output<User | null>();

    /** User shown in the details dialog; null while the dialog is closed */
    readonly selectedUser = signal<User | null>(null);

    constructor() {
        effect(() => this.selectedUser.set(this.deepLinkedUser()));
    }

    userCountLabel(rank: RankType, count: number): string {
        const [one, many] = rank === 'gast' ? ['Gast', 'Gäste'] : ['Mitglied', 'Mitglieder'];
        return `${count} ${count === 1 ? one : many}`;
    }

    /** Medals and merit ribbons of the selected user */
    readonly meritItems = computed<RibbonItem[]>(() =>
        (this.selectedUser()?.medals ?? []).map((medal) => toRibbonItem(medal, medal.isRibbon !== false))
    );

    readonly campaignItems = computed<RibbonItem[]>(() =>
        (this.selectedUser()?.campaignRibbons ?? []).map((ribbon) => toRibbonItem(ribbon, true))
    );

    /** Ribbon bar on the uniform: merits before campaigns; badges without an image are only listed */
    readonly rackRibbons = computed<UniformBadge[]>(() =>
        [...this.meritItems(), ...this.campaignItems()]
            .filter((item) => item.isRacked && item.image)
            .map(({ id, image, label }) => ({ id, image, label }))
    );

    /** Departments hang on the left pocket button; the uniform shows the first three */
    readonly uniformDepartments = computed(() => toUniformBadges(this.selectedUser()?.abteilungen ?? []));

    /** Activities are worn above the left pocket; the uniform shows the first two */
    readonly uniformActivities = computed(() => toUniformBadges(this.selectedUser()?.taetigkeiten ?? []));

    /** Hanging medals are worn on the pocket flap instead of the ribbon bar */
    readonly uniformMedal = computed<UniformBadge | null>(() => {
        const medal = this.selectedUser()?.medals.find((candidate) => candidate.isRibbon === false && candidate.image);
        return medal ? { id: medal.id, image: medal.image, label: medal.name } : null;
    });

    openUserDetails(user: User): void {
        this.selectedUser.set(user);
        this.userOpened.emit(user);
    }

    onDetailsVisibleChange(visible: boolean): void {
        if (!visible) {
            this.selectedUser.set(null);
            this.userOpened.emit(null);
        }
    }

    getRankInfo(rank: RankType) {
        return this.rankInfo()[rank];
    }

    getFormattedMemberSince(dateString: string): string {
        const date = new Date(dateString);
        return date.toLocaleDateString('de-DE', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }

    /** The uniform is always shown; this only decides whether the list beside it has anything to list */
    hasListedDetails(user: User): boolean {
        return user.medals.length > 0 || user.campaignRibbons.length > 0 || user.abteilungen.length > 0 || user.taetigkeiten.length > 0;
    }
}
