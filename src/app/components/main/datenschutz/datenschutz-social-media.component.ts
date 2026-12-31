import { ChangeDetectionStrategy, Component } from '@angular/core';

import { RouterLink } from '@angular/router';
import { PageLayoutComponent } from '../../../shared/components/page-layout/page-layout.component';

@Component({
    selector: 'ttt-datenschutz-social-media',
    imports: [RouterLink, PageLayoutComponent],
    templateUrl: './datenschutz-social-media.component.html',
    styleUrl: './datenschutz-social-media.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatenschutzSocialMediaComponent {
    readonly externalLinks = {
        google: 'https://policies.google.com/privacy',
        twitch: 'https://www.twitch.tv/p/de-de/legal/privacy-notice/',
        kick: 'https://kick.com/privacy-policy',
        twitter: 'https://twitter.com/privacy',
        meta: 'https://www.instagram.com/about/legal/privacy/',
        tiktok: 'https://www.tiktok.com/legal/page/eea/privacy-policy/de',
        reddit: 'https://www.reddit.com/policies/privacy-policy',
        steam: 'https://store.steampowered.com/privacy_agreement/?l=german',
        github: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
        bluesky: 'https://bsky.social/about/support/privacy-policy',
        mastodon: 'https://mastodon.social/privacy-policy',
    } as const;
}
