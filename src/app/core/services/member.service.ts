import { Abteilung, ApiBadge, ApiRole, ApiUser, Award, Member, RANK_ORDER } from '../../shared/types/member.types';

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, timeout, retry } from 'rxjs/operators';
import { ApiService } from './api.service';
import { environment } from '../../../environments/environment';

/**
 * Service for managing TTT member data
 */
@Injectable({
    providedIn: 'root',
})
export class MemberService {
    private readonly baseUrl = environment.apiBaseUrl;
    private readonly api = inject(ApiService);

    /**
     * Members from Gast to Offizier; errors propagate so the page can show its error state
     */
    getAllMembers(): Observable<Member[]> {
        return this.api.get<ApiUser[]>(`${this.baseUrl}/users`).pipe(
            timeout(5000),
            retry({ count: 2, delay: 1000 }),
            map((users) => users.map(toMember).filter((member): member is Member => member !== null))
        );
    }

    /**
     * Get the total member count; null when the backend is unreachable
     */
    getTotalMembers(): Observable<number | null> {
        return this.getAllMembers().pipe(
            map((members) => members.length),
            catchError(() => of(null))
        );
    }
}

/** Users without a roster rank, e.g. partners or users with functions only, are left out */
function toMember(user: ApiUser): Member | null {
    // The API has no role code yet, so the rank is recognised by its Authentik group name
    const rank = RANK_ORDER.find((candidate) => candidate === user.rank?.name.toLowerCase());
    if (!rank) {
        return null;
    }
    // A higher weight comes first
    const badges = [...user.badges].sort((a, b) => b.weight - a.weight);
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
        abteilungen: user.roles.filter((role) => role.type === 'DEPARTMENT').map(toAbteilung),
    };
}

function toAward(badge: ApiBadge): Award {
    return { id: badge.id, name: badge.name, image: badge.imageReference ?? '', description: badge.description ?? '' };
}

function toAbteilung(role: ApiRole): Abteilung {
    return { id: role.id, name: role.name, icon: role.imageReference ?? '', description: role.description ?? '' };
}
