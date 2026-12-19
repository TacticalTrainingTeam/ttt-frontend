// Central types for the TTT frontend

export type RankType = 'offizier' | 'unteroffizier' | 'veteran' | 'soldat' | 'rekrut' | 'gast';

/** Ranks shown on the roster, highest first */
export const RANK_ORDER: readonly RankType[] = ['offizier', 'unteroffizier', 'veteran', 'soldat', 'rekrut', 'gast'];

/** Roster member as the pages use it; MemberService maps it from the backend's user */
export interface Member {
    id: string;
    name: string;
    rank: RankType;
    avatar: string;
    memberSince: string | null;
    medals: Medal[];
    campaignRibbons: CampaignRibbon[];
    abteilungen: Abteilung[];
}

/** Badge as shown on the roster; image is empty while none is set */
export interface Award {
    id: string;
    name: string;
    image: string;
    description: string;
}

export interface Medal extends Award {
    /** false for hanging medals, which are not worn on the ribbon bar */
    isRibbon?: boolean;
}

export type CampaignRibbon = Award;

export interface Abteilung {
    id: string;
    name: string;
    icon: string;
    description: string;
}

/** GET /users, see contracts/api-v1.openapi.yaml in ttt-backend */
export interface ApiUser {
    id: string;
    name: string;
    rank?: ApiRole | null;
    roles: ApiRole[];
    badges: ApiBadge[];
    avatarUrl?: string | null;
    memberSince?: string | null;
}

export interface ApiRole {
    id: string;
    type: 'RANK' | 'DEPARTMENT' | 'FUNCTION' | 'OTHER';
    name: string;
    description?: string | null;
    imageReference?: string | null;
}

export interface ApiBadge {
    id: string;
    type: 'MEDAL' | 'CAMPAIGN' | 'ACHIEVEMENT' | 'OTHER';
    name: string;
    weight: number;
    description?: string | null;
    imageReference?: string | null;
}
