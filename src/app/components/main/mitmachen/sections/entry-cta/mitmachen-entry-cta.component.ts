import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';
import { UserService } from '../../../../../core/services/user.service';
import { TTT_COMMUNITY_STATS, TTT_STAT_PLACEHOLDER } from '../../../../../shared/constants/community-stats';

@Component({
    selector: 'ttt-mitmachen-entry-cta',
    imports: [ButtonDirective, SectionHeaderComponent],
    templateUrl: './mitmachen-entry-cta.component.html',
    styleUrl: './mitmachen-entry-cta.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MitmachenEntryCtaComponent {
    readonly links = TTT_LINKS;

    readonly entrySteps = ['Discord beitreten', 'Setup einrichten', 'Termin finden', 'Einsteiger-Event', 'Los geht’s'];
    readonly communityStats = TTT_COMMUNITY_STATS;
    readonly statPlaceholder = TTT_STAT_PLACEHOLDER;
    readonly userCount = toSignal(inject(UserService).getUserCount(), { initialValue: null });
}
