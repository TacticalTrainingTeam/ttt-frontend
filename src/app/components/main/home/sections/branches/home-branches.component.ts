import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { HomeCommunityStat } from '../../../../../shared/types/home.types';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';

@Component({
    selector: 'ttt-home-branches',
    imports: [RouterLink, ButtonDirective],
    templateUrl: './home-branches.component.html',
    styleUrl: './home-branches.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeBranchesComponent {
    communityStats = input.required<HomeCommunityStat[]>();

    readonly links = TTT_LINKS;
    readonly branches = [
        {
            name: 'Infanterie',
            icon: '/img/truppengattungen/icon-infanterie.webp',
            description: 'Aufklärung, Angriff und Häuserkampf im Trupp.',
        },
        {
            name: 'Gepanzerte Kräfte',
            icon: '/img/truppengattungen/icon-gepanzertekraefte.webp',
            description: 'Kampf- und Schützenpanzer im Verbund.',
        },
        {
            name: 'Luftstreit\u00ADkräfte',
            icon: '/img/truppengattungen/icon-luftstreitkraefte.webp',
            description: 'Transport, Aufklärung und Luftnahunterstützung.',
        },
        {
            name: 'Kampf\u00ADunterstützungs\u00ADkräfte',
            icon: '/img/truppengattungen/icon-kampfunterstuetzungskraefte.webp',
            description: 'Artillerie, Mörser, Pioniere und JTAC.',
        },
        {
            name: 'Nachschub\u00ADkräfte',
            icon: '/img/truppengattungen/icon-nachschubkraefte.webp',
            description: 'Logistik und Sanitätsdienst.',
        },
    ];
}
