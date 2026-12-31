import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';

@Component({
    selector: 'ttt-mitmachen-join-paths',
    imports: [ButtonDirective, SectionHeaderComponent],
    templateUrl: './mitmachen-join-paths.component.html',
    styleUrl: './mitmachen-join-paths.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MitmachenJoinPathsComponent {
    readonly links = TTT_LINKS;
}
