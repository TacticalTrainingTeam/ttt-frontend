import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonDirective } from '@openng/optimus-ui/button';
import { Timeline } from '@openng/optimus-ui/timeline';
import { SectionHeaderComponent } from '../../../../../shared/components/section-header/section-header.component';

@Component({
    selector: 'ttt-chronik-timeline',
    imports: [ButtonDirective, Timeline, SectionHeaderComponent],
    templateUrl: './chronik-timeline.component.html',
    styleUrl: './chronik-timeline.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChronikTimelineComponent {
    readonly timelineEvents = [
        {
            id: 'genesis',
            title: 'Operation Genesis',
            date: '11. November 2013',
            description: 'Offizielle Gründung des Tactical Training Teams',
            details: [
                'Nachfolger des GT-Kommando-Projekts',
                'Marktanalyse der Arma-3-Community durchgeführt',
                'Kombination aus Training, Teamspiel und offener Community',
            ],
        },
        {
            id: 'intel',
            title: 'Operation Intel',
            date: 'März 2014',
            description: 'Veröffentlichung des ersten TTT-Newsletters',
            details: ['Erste offizielle Kommunikation an die Mitglieder', 'Etablierung regelmäßiger Informationskanäle'],
        },
        {
            id: 'rookie',
            title: 'Operation Rookie',
            date: 'Mai 2015',
            description: 'Einführung von Einsteiger-Events und Managementposten',
            details: [
                'Strukturierte Ausbildungsprogramme entwickelt',
                'Managementposten zur besseren Organisation',
                'Fokus auf einsteigerfreundliche Events',
            ],
        },
        {
            id: 'handover',
            title: 'Operation Handover',
            date: 'Juni 2016',
            description: 'Beendigung des TTT-Public-Servers und Übertragung an ArmaWorld',
            details: ['Strategische Neuausrichtung der Community', 'Fokus auf Events statt Public Gaming'],
        },
        {
            id: 'gladiator',
            title: 'Operation Gladiator',
            date: 'September 2018',
            description: 'Neue Sparte im TTT: TvT-Team und E-Sport-Ära',
            details: ['Electronic Sports Masters™ (ESM)', 'Wettkampforientierte Missionsformate', 'Professionelle E-Sport-Aktivitäten'],
        },
        {
            id: 'rebrand',
            title: 'Operation Rebrand',
            date: 'Januar 2019',
            description: 'Das neue Corporate Design wird eingeführt',
            details: [
                'Moderne visuelle Identität entwickelt',
                'Einheitliches Branding für alle Plattformen',
                'Professioneller Auftritt etabliert',
            ],
        },
        {
            id: 'hierarchy',
            title: 'Operation Hierarchy',
            date: 'März 2019',
            description: 'TTT-Rangneustrukturierung zu Soldat, Veteran und Gast',
            details: ['Vereinfachte Rangstruktur eingeführt', 'Etablierung von Offiziersposten'],
        },
        {
            id: 'digital',
            title: 'Operation Digital',
            date: 'September 2020',
            description: 'Neuer TTT-Webauftritt mit modernem Design',
            details: ['Responsive Design für alle Geräte', 'Verbesserte Navigation', 'Integration moderner Webtechnologien'],
        },
        {
            id: 'knowledge',
            title: 'Operation Knowledge',
            date: 'Oktober 2021',
            description: 'TTT-Wiki mit über 150 Informationsseiten veröffentlicht',
            details: [
                'Umfassende Wissensdatenbank erstellt',
                'Taktische Handbücher und Guides',
                'Ablösung der alten Taktik-Fibel',
                'Community-basierte Inhaltserstellung',
            ],
        },
        {
            id: 'decade',
            title: 'Operation Decade',
            date: '11. November 2023',
            description: '10 Jahre TTT – eine erfolgreiche Dekade der taktischen Exzellenz',
            details: [
                'Eine der ältesten deutschsprachigen Arma-3-Communities',
                'Über 1000 durchgeführte Events und Missionen',
                'Hunderte ausgebildete Community-Mitglieder',
            ],
        },
        {
            id: 'reforger',
            title: 'Operation Reforger',
            date: 'September 2024',
            description: 'Arma Reforger wird neben Arma 3 Teil des TTT-Spielbetriebs',
            details: [
                'Erste Events und Trainings in Arma Reforger',
                'Paralleler Spielbetrieb in beiden Arma-Titeln',
                'Vorbereitung auf die Zukunft der Arma-Reihe',
            ],
        },
    ];

    /** Id of the event whose details are open; null when all are collapsed */
    readonly expandedId = signal<string | null>(null);

    toggleEventDetails(eventId: string): void {
        this.expandedId.update((id) => (id === eventId ? null : eventId));
    }
}
