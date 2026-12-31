import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PageLayoutComponent } from '../../../shared/components/page-layout/page-layout.component';
import { TwitchStream } from '../../../shared/types/medien.types';
// Temporaer deaktiviert bis die Twitch-API live ist
// import { inject } from '@angular/core';
// import { MedienService } from '../../../core/services/medien.service';
import { MedienChannelsComponent } from './sections/channels/medien-channels.component';
import { MedienSocialPlatformsComponent } from './sections/social-platforms/medien-social-platforms.component';
import { MedienCorporateCtaComponent } from './sections/corporate-cta/medien-corporate-cta.component';

@Component({
    selector: 'ttt-medien',
    imports: [PageLayoutComponent, MedienChannelsComponent, MedienSocialPlatformsComponent, MedienCorporateCtaComponent],
    templateUrl: './medien.component.html',
    styleUrl: './medien.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedienComponent {
    // Temporaer deaktiviert bis die Twitch-API live ist
    // private readonly medienService = inject(MedienService);

    readonly pageTitle = 'Medien';
    readonly heroImage = '/img/banner/banner-img8.webp';
    readonly pageSubtitle = 'Streams, Videos und Community-Kanäle des Tactical Training Teams';
    // Temporaer deaktiviert bis die Twitch-API live ist - zeigt solange den Leerzustand
    // readonly liveStreams$ = this.medienService.getTwitchStreams();
    readonly liveStreams$: Observable<TwitchStream[]> = of([]);
}
