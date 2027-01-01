import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, timeout, retry } from 'rxjs/operators';
import { Api } from '../../api/api';
import { getUsers } from '../../api/functions';
import { ApiBadge, ApiRole, ApiRoleCode, ApiUser } from '../../api/models';
import { Abteilung, Award, RANK_ORDER, User } from '../../shared/types/user.types';

type DepartmentCode = Extract<ApiRoleCode, `ABTEILUNG_${string}`>;
type RoleImages = Partial<Record<ApiRoleCode, string>>;

const DEPARTMENT_PLAQUE_PATH = '/img/departments/';
const ACTIVITY_BADGE_PATH = '/img/taetigkeiten/';

/** Department plaques are static assets; satisfies turns a new department in the contract into a compile error until it has one */
const DEPARTMENT_PLAQUES: RoleImages = {
    ABTEILUNG_E_SPORT: 'ttt-abt-esports-plakette.svg',
    ABTEILUNG_EVENTS: 'ttt-abt-eventmanagement-plakette.svg',
    ABTEILUNG_FINANZEN_UND_VERWALTUNG: 'ttt-abt-finanzen-verwaltung-plakette.svg',
    ABTEILUNG_MISSIONSBAU: 'ttt-abt-missionsbau-plakette.svg',
    ABTEILUNG_PR: 'ttt-abt-pr-plakette.svg',
    ABTEILUNG_PERSONAL: 'ttt-abt-personal-plakette.svg',
    ABTEILUNG_QM: 'ttt-abt-qualitaetsmanagement-plakette.svg',
    ABTEILUNG_TECHNIK: 'ttt-abt-technik-plakette.svg',
    ABTEILUNG_TRAININGS: 'ttt-abt-trainings-plakette.svg',
    ABTEILUNG_VERBINDUNG_EXTERN: 'ttt-abt-verbindung-extern-plakette.svg',
    ABTEILUNG_VERBINDUNG_INTERN: 'ttt-abt-verbindung-intern-plakette.svg',
} satisfies Record<DepartmentCode, string>;

/** Function roles worn as activity badges, in wearing order */
const ACTIVITY_BADGES: RoleImages = {
    MISSIONSBAUER: 'ttt-taetigkeit-missionsbau.svg',
    TRAINER: 'ttt-taetigkeit-trainer.svg',
    TECHNIK_CHECKER: 'ttt-taetigkeit-technik-checker.svg',
};

/**
 * Service for managing TTT user data
 */
@Injectable({
    providedIn: 'root',
})
export class UserService {
    private readonly api = inject(Api);

    /**
     * Users from Gast to Offizier; errors propagate so the page can show its error state
     */
    getUsers(): Observable<User[]> {
        return this.api.invoke(getUsers).pipe(
            timeout(5000),
            retry({ count: 2, delay: 1000 }),
            map((users) => users.map(toUser).filter((user): user is User => user !== null))
        );
    }

    /** Members, i.e. all users but Gäste; null when the backend is unreachable */
    getUserCount(): Observable<number | null> {
        return this.getUsers().pipe(
            map((users) => users.filter((user) => user.rank !== 'gast').length),
            catchError(() => of(null))
        );
    }
}

/** Users without a roster rank, e.g. partners or users with functions only, are left out */
function toUser(user: ApiUser): User | null {
    const rank = RANK_ORDER.find((candidate) => candidate.toUpperCase() === user.rank?.code);
    // The contract requires none of the user fields
    if (!rank || !user.id || !user.name) {
        return null;
    }
    // A lower weight comes first
    const badges = [...(user.badges ?? [])].sort((a, b) => a.weight - b.weight);
    const roles = user.roles ?? [];
    return {
        id: user.id,
        name: user.name,
        rank,
        offizierTitel: roles
            .filter((role) => role.code.startsWith('OFFIZIER_') && role.code !== 'OFFIZIER_EVENTS')
            .map((role) => role.name.replace('Offizier ', 'Offizier für '))
            .sort((a, b) => a.localeCompare(b))
            .join(', '),
        avatar: user.avatarUrl ?? '',
        memberSince: user.memberSince ?? null,
        medals: badges
            .filter((badge) => badge.type !== 'CAMPAIGN')
            .map((badge) => ({ ...toAward(badge), isRibbon: badge.type !== 'MEDAL' })),
        campaignRibbons: badges.filter((badge) => badge.type === 'CAMPAIGN').map(toAward),
        abteilungen: roles
            .filter((role) => role.type === 'DEPARTMENT')
            .map((role) => toRoleEntry(role, DEPARTMENT_PLAQUE_PATH, DEPARTMENT_PLAQUES))
            .sort((a, b) => a.name.localeCompare(b.name)),
        taetigkeiten: Object.keys(ACTIVITY_BADGES)
            .flatMap((code) => roles.filter((role) => role.code === code))
            .map((role) => toRoleEntry(role, ACTIVITY_BADGE_PATH, ACTIVITY_BADGES)),
    };
}

function toAward(badge: ApiBadge): Award {
    return { id: badge.id, name: badge.name, image: badge.imageUrl, description: badge.description ?? '' };
}

function toRoleEntry(role: ApiRole, path: string, images: RoleImages): Abteilung {
    const image = images[role.code];
    return { id: role.id, name: role.name, icon: image ? path + image : '', description: role.description ?? '' };
}
