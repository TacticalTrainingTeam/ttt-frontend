import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserService } from '../../../core/services/user.service';
import { HomeFeaturesJoinComponent } from './sections/features-join/home-features-join.component';
import { HomeHeroSliderComponent } from './sections/hero-slider/home-hero-slider.component';
import { HomeBranchesComponent } from './sections/branches/home-branches.component';
import { HomeGalleryComponent } from './sections/gallery/home-gallery.component';
import { HomeOrbatComponent } from './sections/orbat/home-orbat.component';
import { HomeBannerSlide, HomeBranch, HomeCommunityStat, HomeGalleryImage } from '../../../shared/types/home.types';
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
    readonly galleryImages: HomeGalleryImage[] = [
        {
            itemImageSrc: '/img/gallery/gallery-img1.webp',
            alt: 'Bild 1 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img2.webp',
            alt: 'Bild 2 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img3.webp',
            alt: 'Bild 3 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img4.webp',
            alt: 'Bild 4 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img5.webp',
            alt: 'Bild 5 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img6.webp',
            alt: 'Bild 6 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img7.webp',
            alt: 'Bild 7 aus unseren Events',
        },
        {
            itemImageSrc: '/img/gallery/gallery-img8.webp',
            alt: 'Bild 8 aus unseren Events',
        },
    ];

    readonly branches: HomeBranch[] = [
        {
            id: 'infanterie',
            name: 'Infanterie',
            icon: '/img/truppengattungen/icon-infanterie.webp',
            description: 'Aufklärung, Angriff und Häuserkampf im Trupp.',
        },
        {
            id: 'gepanzerte-kraefte',
            name: 'Gepanzerte Kräfte',
            icon: '/img/truppengattungen/icon-gepanzertekraefte.webp',
            description: 'Kampf- und Schützenpanzer im Verbund.',
        },
        {
            id: 'luftstreitkraefte',
            name: 'Luftstreit\u00ADkräfte',
            icon: '/img/truppengattungen/icon-luftstreitkraefte.webp',
            description: 'Transport, Aufklärung und Luftnahunterstützung.',
        },
        {
            id: 'kampfunterstuetzung',
            name: 'Kampf\u00ADunterstützungs\u00ADkräfte',
            icon: '/img/truppengattungen/icon-kampfunterstuetzungskraefte.webp',
            description: 'Artillerie, Mörser, Pioniere und JTAC.',
        },
        {
            id: 'nachschubkraefte',
            name: 'Nachschub\u00ADkräfte',
            icon: '/img/truppengattungen/icon-nachschubkraefte.webp',
            description: 'Logistik und Sanitätsdienst.',
        },
    ];

    private activeUsersPhrase(): string {
        const count = this.userCount();
        return count === null ? 'Aktive Community-Mitglieder' : `${count} aktive Community-Mitglieder`;
    }

    readonly communityStats = computed<HomeCommunityStat[]>(() => [
        { value: this.userCount()?.toString() ?? TTT_STAT_PLACEHOLDER, label: 'Mitglieder' },
        { value: TTT_COMMUNITY_STATS.founded, label: 'Gegründet' },
        { value: TTT_COMMUNITY_STATS.eventsPerWeek, label: 'Events/Woche' },
    ]);
}
