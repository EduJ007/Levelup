
export enum StatType {
  STRENGTH = 'STRENGTH',
  AGILITY = 'AGILITY',
  SENSE = 'SENSE',
  VITALITY = 'VITALITY',
  INTELLIGENCE = 'INTELLIGENCE'
}

export type Language = 'en' | 'pt';

export interface Stats {
  [StatType.STRENGTH]: number;
  [StatType.AGILITY]: number;
  [StatType.SENSE]: number;
  [StatType.VITALITY]: number;
  [StatType.INTELLIGENCE]: number;
}

export type QuestStatus = 'AVAILABLE' | 'ACTIVE' | 'COMPLETED';

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  goldReward: number;
  statReward: StatType;
  status: QuestStatus;
  category: 'DAILY' | 'URGENT' | 'SPECIAL';
}

export enum MarketItemType {
  CONSUMABLE = 'CONSUMABLE',
  BUFF = 'BUFF',
  SPECIAL = 'SPECIAL'
}

export interface MarketItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  type: MarketItemType;
  effect: (player: Player) => Player;
}

export interface TitleItem {
  id: string;
  name: string;
  cost: number;
  description: string;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
}

export interface Player {
  name: string;
  job: string;
  title: string;
  level: number;
  xp: number;
  maxXp: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  gold: number;
  stats: Stats;
  statPoints: number;
  ownedTitles: string[];
}
