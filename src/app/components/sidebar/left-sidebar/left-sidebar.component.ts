import { Component, ChangeDetectionStrategy, inject, viewChildren } from '@angular/core';
import { Observable } from 'rxjs';
import { SlotbotEvent } from '../../../shared/types/events.types';
import { EventsService } from '../../../core/services/events.service';
import { DatePipe, AsyncPipe } from '@angular/common';
import { Tooltip } from '@openng/optimus-ui/tooltip';
import { Tag } from '@openng/optimus-ui/tag';
import { SectionHeaderComponent } from '../../../shared/components/section-header/section-header.component';

@Component({
    selector: 'ttt-left-sidebar',
    imports: [DatePipe, AsyncPipe, Tag, Tooltip, SectionHeaderComponent],
    templateUrl: './left-sidebar.component.html',
    styleUrl: './left-sidebar.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeftSidebarComponent {
    private readonly eventsService = inject(EventsService);
    readonly events$: Observable<SlotbotEvent[]> = this.eventsService.getUpcomingEvents();
    private readonly tooltips = viewChildren(Tooltip);

    /** pTooltip would put its focus listeners on the first tag inside the link instead of the link */
    showOnKeyboardFocus(event: FocusEvent, index: number): void {
        if ((event.target as Element).matches(':focus-visible')) {
            this.tooltips()[index].activate();
        }
    }

    hideTooltip(index: number): void {
        this.tooltips()[index].deactivate();
    }
}
