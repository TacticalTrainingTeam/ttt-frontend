import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
    selector: 'ttt-external-link-tile',
    templateUrl: './external-link-tile.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExternalLinkTileComponent {
    href = input.required<string>();
    title = input.required<string>();
    description = input.required<string>();
    iconClass = input.required<string>();
    displayUrl = input<string>();
    cardClass = input('ttt-content-card ttt-card-interactive block h-full text-left');
    iconWrapperClass = input('ttt-icon-tile');
    descriptionClass = input('text-tttGray-200 mb-2 text-base');
}
