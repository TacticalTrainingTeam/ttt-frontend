// Central types for the TTT frontend

export type RankType = 'offizier' | 'unteroffizier' | 'veteran' | 'soldat' | 'rekrut' | 'gast';

/** Ranks shown on the roster, highest first */
export const RANK_ORDER: readonly RankType[] = ['offizier', 'unteroffizier', 'veteran', 'soldat', 'rekrut', 'gast'];

/** User from Gast to Offizier as the pages use it; UserService maps it from ApiUser */
export interface User {
    id: string;
    name: string;
    rank: RankType;
    offizierTitel: string;
    avatar: string;
    memberSince: string | null;
    medals: Medal[];
    campaignRibbons: CampaignRibbon[];
    abteilungen: Abteilung[];
    taetigkeiten: Taetigkeit[];
}

/** Badge as shown on the roster */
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

/** Activity such as Trainer; an Authentik group with a static image, like a department */
export type Taetigkeit = Abteilung;
