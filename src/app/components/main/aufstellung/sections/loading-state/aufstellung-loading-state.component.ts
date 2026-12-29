import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { Message } from '@openng/optimus-ui/message';
import { ProgressSpinner } from '@openng/optimus-ui/progressspinner';

@Component({
    selector: 'ttt-aufstellung-loading-state',
    imports: [ButtonDirective, Message, ProgressSpinner],
    templateUrl: './aufstellung-loading-state.component.html',
    styleUrl: './aufstellung-loading-state.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AufstellungLoadingStateComponent {
    isLoading = input.required<boolean>();
    loadingError = input<string | null>(null);
    readonly retry = output<void>();
}
