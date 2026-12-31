import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { ExternalLinkTileComponent } from '../../../../../shared/components/external-link-tile/external-link-tile.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';

@Component({
    selector: 'ttt-medien-corporate-cta',
    imports: [RouterLink, ButtonDirective, SectionHeaderComponent, ExternalLinkTileComponent],
    templateUrl: './medien-corporate-cta.component.html',
    styleUrl: './medien-corporate-cta.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedienCorporateCtaComponent {
    readonly wikiUrl = TTT_LINKS.wikiCorporateDesign;
    readonly discordUrl = TTT_LINKS.discord;
}
