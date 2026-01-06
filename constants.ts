
import { Player, StatType, Quest, TitleItem } from './types';

export const INITIAL_PLAYER: Player = {
  name: "NEW HUNTER",
  job: "NONE",
  title: "NONE",
  level: 1,
  xp: 0,
  maxXp: 100,
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
  gold: 0,
  stats: {
    [StatType.STRENGTH]: 1,
    [StatType.AGILITY]: 1,
    [StatType.SENSE]: 1,
    [StatType.VITALITY]: 1,
    [StatType.INTELLIGENCE]: 1,
  },
  statPoints: 0,
  ownedTitles: ["NONE"]
};

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'q1',
    title: 'PUSH-UPS (0/100)',
    description: 'Build your physical foundation.',
    xpReward: 20,
    goldReward: 50,
    statReward: StatType.STRENGTH,
    status: 'AVAILABLE',
    category: 'DAILY'
  },
  {
    id: 'q2',
    title: 'READING (30 MIN)',
    description: 'Expand your mental horizons.',
    xpReward: 25,
    goldReward: 60,
    statReward: StatType.INTELLIGENCE,
    status: 'AVAILABLE',
    category: 'DAILY'
  },
  {
    id: 'q3',
    title: 'MEDITATION',
    description: 'Hone your senses and find calm.',
    xpReward: 15,
    goldReward: 40,
    statReward: StatType.SENSE,
    status: 'AVAILABLE',
    category: 'DAILY'
  },
  {
    id: 'q4',
    title: 'RUNNING (10KM)',
    description: 'Push your body to the limit.',
    xpReward: 50,
    goldReward: 200,
    statReward: StatType.AGILITY,
    status: 'AVAILABLE',
    category: 'URGENT'
  }
];

export const TITLES_SHOP: TitleItem[] = [
  {
    id: 't1',
    name: 'SHADOW MONARCH',
    cost: 5000,
    description: 'He who commands the dead.',
    rarity: 'LEGENDARY'
  },
  {
    id: 't2',
    name: 'S-RANK HUNTER',
    cost: 2000,
    description: 'The pinnacle of human strength.',
    rarity: 'EPIC'
  },
  {
    id: 't3',
    name: 'WOLF SLAYER',
    cost: 500,
    description: 'Fearless in the face of beasts.',
    rarity: 'RARE'
  },
  {
    id: 't4',
    name: 'E-RANK WEAKEST',
    cost: 50,
    description: 'Every legend has a humble beginning.',
    rarity: 'COMMON'
  },
  {
    id: 't5',
    name: 'DEMON SLAYER',
    cost: 1200,
    description: 'The bane of the infernal realm.',
    rarity: 'EPIC'
  }
];
