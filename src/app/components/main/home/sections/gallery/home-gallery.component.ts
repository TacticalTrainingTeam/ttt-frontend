import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CarouselModule } from '@openng/optimus-ui/carousel';

@Component({
    selector: 'ttt-home-gallery',
    imports: [CarouselModule],
    templateUrl: './home-gallery.component.html',
    styleUrl: './home-gallery.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeGalleryComponent {
    readonly galleryImages = Array.from({ length: 8 }, (_, index) => ({
        src: `/img/gallery/gallery-img${index + 1}.webp`,
        alt: `Bild ${index + 1} aus unseren Events`,
    }));

    readonly responsiveOptions = [
        { breakpoint: '1024px', numVisible: 2, numScroll: 1 },
        { breakpoint: '640px', numVisible: 1, numScroll: 1 },
    ];
}
