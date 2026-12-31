import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { TTT_LINKS } from '../../../../../shared/constants/external-links';

@Component({
    selector: 'ttt-chronik-fiction',
    imports: [SectionHeaderComponent],
    styleUrl: './chronik-fiction.component.css',
    templateUrl: './chronik-fiction.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChronikFictionComponent {
    readonly documentationUrl = TTT_LINKS.fictionDocumentation;
}
