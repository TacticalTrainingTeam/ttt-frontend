import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, timeout, retry } from 'rxjs/operators';
import { Api } from '../../api/api';
import { getUsers } from '../../api/functions';
import { ApiBadge, ApiRole, ApiUser } from '../../api/models';
import { Abteilung, Award, RANK_ORDER, User } from '../../shared/types/user.types';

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

    /**
     * Get the total user count; null when the backend is unreachable
     */
    getUserCount(): Observable<number | null> {
        return this.getUsers().pipe(
            map((users) => users.length),
            catchError(() => of(null))
        );
    }
}

/** Users without a roster rank, e.g. partners or users with functions only, are left out */
function toUser(user: ApiUser): User | null {
    // The API has no role code yet, so the rank is recognised by its Authentik group name
    const rank = RANK_ORDER.find((candidate) => candidate === user.rank?.name.toLowerCase());
    // The contract requires none of the user fields
    if (!rank || !user.id || !user.name) {
        return null;
    }
    // A higher weight comes first
    const badges = [...(user.badges ?? [])].sort((a, b) => b.weight - a.weight);
    return {
        id: user.id,
        name: user.name,
        rank,
        avatar: user.avatarUrl ?? '',
        memberSince: user.memberSince ?? null,
        medals: badges
            .filter((badge) => badge.type !== 'CAMPAIGN')
            .map((badge) => ({ ...toAward(badge), isRibbon: badge.type !== 'MEDAL' })),
        campaignRibbons: badges.filter((badge) => badge.type === 'CAMPAIGN').map(toAward),
        abteilungen: (user.roles ?? []).filter((role) => role.type === 'DEPARTMENT').map(toAbteilung),
    };
}

function toAward(badge: ApiBadge): Award {
    return { id: badge.id, name: badge.name, image: badge.imageReference ?? '', description: badge.description ?? '' };
}

function toAbteilung(role: ApiRole): Abteilung {
    return { id: role.id, name: role.name, icon: role.imageReference ?? '', description: role.description ?? '' };
}
