import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';

@Component({
    selector: 'ttt-home-features-join',
    imports: [SectionHeaderComponent],
    templateUrl: './home-features-join.component.html',
    styleUrl: './home-features-join.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeFeaturesJoinComponent {}
