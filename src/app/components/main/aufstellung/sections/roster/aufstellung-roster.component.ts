import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';
import { Dialog } from '@openng/optimus-ui/dialog';
import { Tooltip } from '@openng/optimus-ui/tooltip';
import { CampaignRibbon, RankType } from '../../../../../shared/types/member.types';
import { Member, MembersByRank, RankInfoMap } from '../../../../../shared/types/aufstellung.types';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { AufstellungDienstanzugComponent, UniformBadge } from '../dienstanzug/aufstellung-dienstanzug.component';

/** Merit ribbon or campaign ribbon prepared for display, in both the ribbon bar and the side list */
interface RibbonItem extends UniformBadge {
    /** Name shown in the side list */
    caption: string;
    /** Second line in the side list: the medal description or the campaign period */
    detail: string;
    /** Worn on the ribbon bar; hanging medals (isRibbon: false) are listed but not racked */
    isRacked: boolean;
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
    membersByRank = input.required<MembersByRank>();
    rankOrder = input.required<RankType[]>();
    rankInfo = input.required<RankInfoMap>();
    title = input.required<string>();
    subtitle = input.required<string>();
    /** Member to open on load, e.g. from a ?mitglied= deep link */
    deepLinkedMember = input<Member | null>(null);

    /** Emits the member whose dialog is now open, or null once it closes; lets the parent sync the URL */
    readonly memberOpened = output<Member | null>();

    /** Member shown in the details dialog; null while the dialog is closed */
    readonly selectedMember = signal<Member | null>(null);

    constructor() {
        effect(() => this.selectedMember.set(this.deepLinkedMember()));
    }

    memberCountLabel(count: number): string {
        return `${count} ${count === 1 ? 'Mitglied' : 'Mitglieder'}`;
    }

    /** Medals and merit ribbons of the selected member, listed under "Auszeichnungen" */
    readonly meritItems = computed<RibbonItem[]>(() =>
        (this.selectedMember()?.medals ?? []).map((medal) => ({
            id: medal.id,
            image: medal.image,
            caption: medal.name,
            detail: medal.description,
            label: medal.description || medal.name,
            isRacked: medal.isRibbon !== false,
        }))
    );

    /** Campaign ribbons of the selected member, most recent first */
    readonly campaignItems = computed<RibbonItem[]>(() =>
        this.getSortedCampaignRibbons(this.selectedMember()?.campaignRibbons ?? []).map((ribbon) => {
            const period = [ribbon.quarter, ribbon.year].filter(Boolean).join(' ');
            return {
                id: ribbon.id,
                image: ribbon.image,
                caption: ribbon.campaign,
                detail: period,
                label: `${ribbon.campaign} · ${period}`,
                isRacked: true,
            };
        })
    );

    /** Merits before campaigns: the order of the ribbon bar on the uniform */
    readonly ribbonItems = computed<RibbonItem[]>(() => [...this.meritItems(), ...this.campaignItems()]);

    readonly rackRibbons = computed<UniformBadge[]>(() =>
        this.ribbonItems()
            .filter((item) => item.isRacked)
            .map(({ id, image, label }) => ({ id, image, label }))
    );

    /** Departments hang on the left pocket button; the uniform shows the first three */
    readonly uniformDepartments = computed<UniformBadge[]>(
        () =>
            this.selectedMember()?.abteilungen.map((abteilung) => ({ id: abteilung.id, image: abteilung.icon, label: abteilung.name })) ??
            []
    );

    /** Hanging medals are worn on the pocket flap instead of the ribbon bar */
    readonly uniformMedal = computed<UniformBadge | null>(() => {
        const medal = this.selectedMember()?.medals.find((candidate) => candidate.isRibbon === false);
        return medal ? { id: medal.id, image: medal.image, label: medal.name } : null;
    });

    openMemberDetails(member: Member): void {
        this.selectedMember.set(member);
        this.memberOpened.emit(member);
    }

    onDetailsVisibleChange(visible: boolean): void {
        if (!visible) {
            this.selectedMember.set(null);
            this.memberOpened.emit(null);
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
    hasListedDetails(member: Member): boolean {
        return member.medals.length > 0 || member.campaignRibbons.length > 0 || member.abteilungen.length > 0;
    }

    getSortedCampaignRibbons(ribbons: CampaignRibbon[]): CampaignRibbon[] {
        const sortKey = (ribbon: CampaignRibbon) =>
            Number.parseInt(ribbon.year, 10) * 10 + Number.parseInt(ribbon.quarter?.replace('Q', '') ?? '0', 10);
        return [...ribbons].sort((a, b) => sortKey(b) - sortKey(a));
    }
}
