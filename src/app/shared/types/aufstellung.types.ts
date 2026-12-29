import { RankType, User } from './user.types';

export interface RankInfo {
    name: string;
    shortName: string;
    icon: string;
    color: string;
    priority: number;
}

export type UsersByRank = Record<RankType, User[]>;

export type RankInfoMap = Record<RankType, RankInfo>;
