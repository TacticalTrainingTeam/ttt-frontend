import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserService } from '../../../core/services/user.service';
import { HomeFeaturesJoinComponent } from './sections/features-join/home-features-join.component';
import { HomeHeroSliderComponent } from './sections/hero-slider/home-hero-slider.component';
import { HomeBranchesComponent } from './sections/branches/home-branches.component';
import { HomeGalleryComponent } from './sections/gallery/home-gallery.component';
import { HomeOrbatComponent } from './sections/orbat/home-orbat.component';
import { HomeBannerSlide, HomeCommunityStat } from '../../../shared/types/home.types';
import { TTT_COMMUNITY_STATS, TTT_STAT_PLACEHOLDER } from '../../../shared/constants/community-stats';

@Component({
    selector: 'ttt-home',
    imports: [HomeHeroSliderComponent, HomeFeaturesJoinComponent, HomeBranchesComponent, HomeGalleryComponent, HomeOrbatComponent],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
    private readonly userCount = toSignal(inject(UserService).getUserCount(), { initialValue: null });

    readonly bannerSlides = computed<HomeBannerSlide[]>(() => [
        {
            image: '/img/banner/banner-img1.webp',
            title: 'TACTICAL TRAINING',
            titleAccent: 'TEAM',
            subtitle:
                'Als eine der größeren Arma-Gemeinschaften im deutschsprachigen Raum bieten wir dir das volle Paket: Von Ausbildung und Training bis hin zu Events und Kampagnen ist alles dabei.',
        },
        {
            image: '/img/banner/banner-img2.webp',
            title: 'REALISTISCHES',
            titleAccent: 'MILSIM',
            subtitle:
                'Erlebe authentische militärische Simulation in Arma 3 und Arma Reforger mit taktischem Tiefgang und koordinierten Großoperationen.',
        },
        {
            image: '/img/banner/banner-img3.webp',
            title: 'STARKE',
            titleAccent: 'COMMUNITY',
            subtitle: `${this.activeUsersPhrase()}, regelmäßige Missionen und eine europaweit vernetzte MilSim-Community erwarten dich.`,
        },
    ]);

    readonly communityStats = computed<HomeCommunityStat[]>(() => [
        { value: this.userCount()?.toString() ?? TTT_STAT_PLACEHOLDER, label: 'Mitglieder' },
        { value: TTT_COMMUNITY_STATS.founded, label: 'Gegründet' },
        { value: TTT_COMMUNITY_STATS.eventsPerWeek, label: 'Events/Woche' },
    ]);

    private activeUsersPhrase(): string {
        const count = this.userCount();
        return count === null ? 'Aktive Community-Mitglieder' : `${count} aktive Community-Mitglieder`;
    }
}
