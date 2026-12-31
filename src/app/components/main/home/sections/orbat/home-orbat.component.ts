import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { RANK_INFO } from '../../../../../shared/constants/rank-info';

@Component({
    selector: 'ttt-home-orbat',
    imports: [RouterLink, ButtonDirective],
    templateUrl: './home-orbat.component.html',
    styleUrl: './home-orbat.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeOrbatComponent {
    readonly rankTiles = [
        { icon: RANK_INFO.offizier.icon, title: 'Offiziere', description: 'Führen die TTT-Abteilungen' },
        { icon: RANK_INFO.unteroffizier.icon, title: 'Unteroffiziere', description: 'Direkte Unterstützer der Offiziere' },
        { icon: RANK_INFO.veteran.icon, title: 'Veteranen', description: 'Besonders engagierte Mitglieder' },
        { icon: RANK_INFO.soldat.icon, title: 'Soldaten', description: 'Vollwertige TTT-Mitglieder' },
        { icon: RANK_INFO.rekrut.icon, title: 'Rekruten', description: 'Angehende TTT-Mitglieder' },
        { icon: RANK_INFO.gast.icon, title: 'Gäste', description: 'Freie Mitspieler bei Events' },
    ];
}
