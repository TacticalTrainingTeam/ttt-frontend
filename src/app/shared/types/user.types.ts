// Central types for the TTT frontend

export type RankType = 'offizier' | 'unteroffizier' | 'veteran' | 'soldat' | 'rekrut' | 'gast';

/** Ranks shown on the roster, highest first */
export const RANK_ORDER: readonly RankType[] = ['offizier', 'unteroffizier', 'veteran', 'soldat', 'rekrut', 'gast'];

/** User from Gast to Offizier as the pages use it; UserService maps it from ApiUser */
export interface User {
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
