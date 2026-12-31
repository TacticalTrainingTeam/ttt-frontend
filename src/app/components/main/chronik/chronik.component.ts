import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageLayoutComponent } from '../../../shared/components/page-layout/page-layout.component';
import { ChronikOriginComponent } from './sections/origin/chronik-origin.component';
import { ChronikTimelineComponent } from './sections/timeline/chronik-timeline.component';
import { ChronikFictionComponent } from './sections/fiction/chronik-fiction.component';
import { ChronikCtaComponent } from './sections/cta/chronik-cta.component';

@Component({
    selector: 'ttt-chronik',
    imports: [PageLayoutComponent, ChronikOriginComponent, ChronikTimelineComponent, ChronikFictionComponent, ChronikCtaComponent],
    templateUrl: './chronik.component.html',
    styleUrl: './chronik.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChronikComponent {
    readonly pageTitle = 'Chronik';
    readonly heroImage = '/img/banner/banner-img5.webp';
    readonly pageSubtitle = 'Geschichte des Tactical Training Teams';
}
