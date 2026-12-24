import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Select } from '@openng/optimus-ui/select';
import { PageLayoutComponent } from '../../../shared/components/page-layout/page-layout.component';
import { Abteilung, RANK_ORDER, User } from '../../../shared/types/user.types';
import { RANK_INFO } from '../../../shared/constants/rank-info';
import { UserService } from '../../../core/services/user.service';
import { AufstellungLoadingMessages, AufstellungSections, UsersByRank } from '../../../shared/types/aufstellung.types';
import { AufstellungLoadingStateComponent } from './sections/loading-state/aufstellung-loading-state.component';
import { AufstellungRosterComponent } from './sections/roster/aufstellung-roster.component';

interface RoleFilterGroup {
    label: string;
    items: Abteilung[];
}

/** One entry per role, sorted by name */
function uniqueRoles(roles: Abteilung[]): Abteilung[] {
    return [...new Map(roles.map((role) => [role.id, role])).values()].sort((a, b) => a.name.localeCompare(b.name));
}

@Component({
    selector: 'ttt-aufstellung',
    imports: [FormsModule, Select, PageLayoutComponent, AufstellungLoadingStateComponent, AufstellungRosterComponent],
    templateUrl: './aufstellung.component.html',
    styleUrl: './aufstellung.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AufstellungComponent implements OnInit {
    private readonly userService = inject(UserService);
    private readonly router = inject(Router);
    private readonly activatedRoute = inject(ActivatedRoute);

    readonly mitglied = input<string | null>(null);

    readonly pageTitle = 'Aufstellung';
    readonly heroImage = '/img/banner/banner-img4.webp';
    readonly pageSubtitle = 'Mitglieder und Struktur des Tactical Training Teams';
    readonly sections: AufstellungSections = { ROSTER: { TITLE: 'Personalaufstellung', SUBTITLE: 'Unsere Mitglieder' } };
    readonly loadingMessages: AufstellungLoadingMessages = {
        LOADING: 'Mitgliederdaten werden geladen...',
        ERROR_TITLE: 'Fehler',
        RETRY_TEXT: 'Erneut versuchen',
        RETRY_ARIA: 'Mitgliederdaten erneut laden',
    };
    readonly rankInfo = RANK_INFO;
    readonly rankOrder = RANK_ORDER;

    readonly isLoading = signal(false);
    readonly loadingError = signal<string | null>(null);

    ngOnInit(): void {
        this.loadUsers();
    }

    readonly users = signal<User[]>([]);

    /** User matching the ?mitglied= id, once loaded; drives the roster's deep-linked dialog */
    readonly deepLinkedUser = computed<User | null>(() => this.users().find((user) => user.id === this.mitglied()) ?? null);

    /** Selected Abteilung or Tätigkeit id; null shows all users */
    readonly selectedRoleId = signal<string | null>(null);

    /** Abteilungen and Tätigkeiten of the loaded users; groups without entries are left out */
    readonly filterGroups = computed<RoleFilterGroup[]>(() =>
        [
            { label: 'Abteilungen', items: uniqueRoles(this.users().flatMap((user) => user.abteilungen)) },
            { label: 'Tätigkeiten', items: uniqueRoles(this.users().flatMap((user) => user.taetigkeiten)) },
        ].filter((group) => group.items.length > 0)
    );

    private readonly filteredUsers = computed<User[]>(() => {
        const roleId = this.selectedRoleId();
        const users = this.users();
        if (!roleId) {
            return users;
        }
        return users.filter((user) => [...user.abteilungen, ...user.taetigkeiten].some((role) => role.id === roleId));
    });

    /** Roster grouping honors the filter */
    readonly usersByRank = computed(() => {
        const users = [...this.filteredUsers()].sort((a, b) => a.name.localeCompare(b.name));
        return Object.fromEntries(RANK_ORDER.map((rank) => [rank, users.filter((user) => user.rank === rank)])) as UsersByRank;
    });

    retryLoading(): void {
        this.loadUsers();
    }

    /** Keeps ?mitglied= in sync so the open (or closed) card stays shareable/bookmarkable */
    onUserOpened(user: User | null): void {
        void this.router.navigate([], {
            relativeTo: this.activatedRoute,
            queryParams: { mitglied: user?.id ?? null },
            queryParamsHandling: 'merge',
            replaceUrl: true,
            scroll: 'manual',
        });
    }

    private loadUsers(): void {
        this.isLoading.set(true);
        this.loadingError.set(null);
        this.userService.getUsers().subscribe({
            next: (users) => {
                this.users.set(users);
                this.isLoading.set(false);
            },
            error: () => {
                this.loadingError.set('Fehler beim Laden der Mitgliederdaten');
                this.isLoading.set(false);
            },
        });
    }
}
