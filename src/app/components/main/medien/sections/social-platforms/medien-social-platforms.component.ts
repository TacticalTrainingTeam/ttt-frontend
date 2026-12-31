import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TTT_SOCIAL_LINKS } from '../../../../../shared/constants/external-links';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';

@Component({
    selector: 'ttt-medien-social-platforms',
    imports: [SectionHeaderComponent],
    templateUrl: './medien-social-platforms.component.html',
    styleUrl: './medien-social-platforms.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedienSocialPlatformsComponent {
    readonly socialPlatforms = [
        {
            name: 'X (Twitter)',
            url: TTT_SOCIAL_LINKS.x,
            handle: '@TTT_Arma',
            iconClass: 'pi pi-twitter text-xl text-blue-400',
        },
        {
            name: 'Mastodon',
            url: TTT_SOCIAL_LINKS.mastodon,
            handle: '@tacticaltrainingteam',
            iconClass: 'pi pi-share-alt text-xl text-purple-400',
        },
        {
            name: 'Bluesky',
            url: TTT_SOCIAL_LINKS.bluesky,
            handle: 'tacticalteam.bsky.social',
            iconClass: 'pi pi-cloud text-xl text-blue-500',
        },
        {
            name: 'Instagram',
            url: TTT_SOCIAL_LINKS.instagram,
            handle: 'tacticaltrainingteam',
            iconClass: 'pi pi-camera text-xl text-pink-400',
        },
        {
            name: 'TikTok',
            url: TTT_SOCIAL_LINKS.tiktok,
            handle: '@tacticaltrainingteam',
            iconClass: 'pi pi-play text-xl text-tttWhite',
        },
        {
            name: 'Steam',
            url: TTT_SOCIAL_LINKS.steam,
            handle: 'Community-Gruppe',
            iconClass: 'pi pi-users text-xl text-blue-400',
        },
        {
            name: 'Reddit',
            url: TTT_SOCIAL_LINKS.reddit,
            handle: 'u/tacticaltrainingteam',
            iconClass: 'pi pi-reddit text-xl text-orange-500',
        },
        {
            name: 'GitHub',
            url: TTT_SOCIAL_LINKS.github,
            handle: 'TacticalTrainingTeam',
            iconClass: 'pi pi-github text-xl text-gray-400',
        },
    ];
}
