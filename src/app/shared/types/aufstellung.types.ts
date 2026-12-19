import { RankType, User } from './user.types';

export interface RankInfo {
    name: string;
    shortName: string;
    icon: string;
    color: string;
    priority: number;
}

export interface AufstellungSections {
    ROSTER: {
        TITLE: string;
        SUBTITLE: string;
    };
}

export interface AufstellungLoadingMessages {
    LOADING: string;
    ERROR_TITLE: string;
    RETRY_TEXT: string;
    RETRY_ARIA: string;
}

export type UsersByRank = Record<RankType, User[]>;

export type RankInfoMap = Record<RankType, RankInfo>;
