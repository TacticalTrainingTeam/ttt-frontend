import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';
import { ExternalLinkTileComponent } from '../../../../../shared/components/external-link-tile/external-link-tile.component';

@Component({
    selector: 'ttt-mitmachen-requirements-setup',
    imports: [SectionHeaderComponent, ExternalLinkTileComponent],
    templateUrl: './mitmachen-requirements-setup.component.html',
    styleUrl: './mitmachen-requirements-setup.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MitmachenRequirementsSetupComponent {
    readonly links = TTT_LINKS;
}
