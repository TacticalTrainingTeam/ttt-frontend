import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageLayoutComponent } from '../../../shared/components/page-layout/page-layout.component';

@Component({
    selector: 'ttt-datenschutz',
    imports: [RouterLink, PageLayoutComponent],
    templateUrl: './datenschutz.component.html',
    styleUrl: './datenschutz.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatenschutzComponent {
    readonly externalLinks = {
        slotbot: 'https://docs.slotbot.de/policies/datenschutzerkl%C3%A4rung',
        mailchimp: 'https://mailchimp.com/legal/privacy/',
        intuit: 'https://www.intuit.com/privacy/statement/',
        hetzner: 'https://www.hetzner.com/de/legal/privacy-policy/',
        cloudflare: 'https://www.cloudflare.com/privacypolicy/',
        discord: 'https://discord.com/privacy',
        bunny: 'https://bunny.net/privacy/',
    } as const;
}
