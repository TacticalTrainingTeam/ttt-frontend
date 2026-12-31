import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Observable } from 'rxjs';
import { TwitchStream } from '../../../../../shared/types/medien.types';
import { TTT_SOCIAL_LINKS } from '../../../../../shared/constants/external-links';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';
import { ExternalLinkTileComponent } from '../../../../../shared/components/external-link-tile/external-link-tile.component';

@Component({
    selector: 'ttt-medien-channels',
    imports: [AsyncPipe, SectionHeaderComponent, ExternalLinkTileComponent],
    templateUrl: './medien-channels.component.html',
    styleUrl: './medien-channels.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedienChannelsComponent {
    liveStreams$ = input.required<Observable<TwitchStream[]>>();

    readonly mediaPlatforms = [
        {
            name: 'YouTube',
            url: TTT_SOCIAL_LINKS.youtube,
            description: 'Offizielle Videos, Mission-Highlights und Community-Content',
            displayUrl: 'youtube.com/@tacticalteamde',
            iconClass: 'pi pi-youtube text-2xl text-red-400',
        },
        {
            name: 'Twitch',
            url: TTT_SOCIAL_LINKS.twitch,
            description: 'Live-Streams, Events und Community-Interaktionen',
            displayUrl: 'twitch.tv/tacticaltrainingteam',
            iconClass: 'pi pi-video text-2xl text-purple-400',
        },
    ];
}
