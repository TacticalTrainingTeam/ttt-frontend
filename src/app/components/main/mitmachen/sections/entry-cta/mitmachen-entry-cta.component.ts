import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { MemberService } from '../../../../../core/services/member.service';
import { TTT_COMMUNITY_STATS, TTT_STAT_PLACEHOLDER } from '../../../../../shared/constants/community-stats';

@Component({
    selector: 'ttt-mitmachen-entry-cta',
    standalone: true,
    imports: [ButtonDirective, SectionHeaderComponent],
    templateUrl: './mitmachen-entry-cta.component.html',
    styleUrl: './mitmachen-entry-cta.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MitmachenEntryCtaComponent {
    eventsUrl = input.required<string>();
    discordUrl = input.required<string>();

    readonly entrySteps = ['Discord beitreten', 'Setup einrichten', 'Einsteiger-Event', "Los geht's"];
    readonly communityStats = TTT_COMMUNITY_STATS;
    readonly statPlaceholder = TTT_STAT_PLACEHOLDER;
    readonly totalMembers = toSignal(inject(MemberService).getTotalMembers(), { initialValue: null });
}
