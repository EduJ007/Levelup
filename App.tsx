
import React, { useState, useEffect } from 'react';
import { Player, Quest, StatType, TitleItem, MarketItem, MarketItemType, Language, QuestStatus } from './types';
import { INITIAL_PLAYER, INITIAL_QUESTS, TITLES_SHOP } from './constants';
import { Card, ProgressBar } from './components/Layout';
import { generateDynamicQuest } from './services/geminiService';

const TRANSLATIONS = {
  en: {
    status: "STATUS WINDOW",
    objectives: "OBJECTIVE LOG",
    market: "SYSTEM MARKET",
    titles: "TITLE COLLECTION",
    job: "JOB",
    title: "TITLE",
    credits: "SYSTEM CREDITS",
    gold: "GOLD",
    xpLabel: "EXPERIENCE COGNITION",
    vitLabel: "VITALITY",
    engLabel: "ENERGY",
    availablePoints: "AVAILABLE POINTS",
    acquire: "ACQUIRE",
    purchase: "PURCHASE",
    equip: "EQUIP TITLE",
    activeTitle: "CURRENTLY ACTIVE",
    startMission: "START MISSION",
    completeMission: "COMPLETE MISSION",
    awaiting: "AWAITING SYSTEM DEPLOYMENT...",
    scanInterval: "Scan Interval: REALTIME",
    stream: "Live System Stream",
    stats: {
      [StatType.STRENGTH]: "STRENGTH",
      [StatType.AGILITY]: "AGILITY",
      [StatType.SENSE]: "SENSE",
      [StatType.VITALITY]: "VITALITY",
      [StatType.INTELLIGENCE]: "INTELLIGENCE"
    }
  },
  pt: {
    status: "JANELA DE STATUS",
    objectives: "REGISTRO DE OBJETIVOS",
    market: "MERCADO DO SISTEMA",
    titles: "COLEÇÃO DE TÍTULOS",
    job: "CLASSE",
    title: "TÍTULO",
    credits: "CRÉDITOS DO SISTEMA",
    gold: "OURO",
    xpLabel: "COGNIÇÃO DE EXPERIÊNCIA",
    vitLabel: "VITALIDADE",
    engLabel: "ENERGIA",
    availablePoints: "PONTOS DISPONÍVEIS",
    acquire: "ADQUIRIR",
    purchase: "COMPRAR",
    equip: "EQUIPAR TÍTULO",
    activeTitle: "ATUALMENTE ATIVO",
    startMission: "COMEÇAR MISSÃO",
    completeMission: "CONCLUIR MISSÃO",
    awaiting: "AGUARDANDO DESLOCAMENTO DO SISTEMA...",
    scanInterval: "Intervalo: TEMPO REAL",
    stream: "Transmissão do Sistema",
    stats: {
      [StatType.STRENGTH]: "FORÇA",
      [StatType.AGILITY]: "AGILIDADE",
      [StatType.SENSE]: "PERCEPÇÃO",
      [StatType.VITALITY]: "VITALIDADE",
      [StatType.INTELLIGENCE]: "INTELIGÊNCIA"
    }
  }
};

const getMarketItems = (lang: Language): MarketItem[] => [
  {
    id: 'm1',
    name: lang === 'pt' ? 'CRISTAL DE VIDA' : 'HEALTH CRYSTAL',
    description: lang === 'pt' ? 'Restaura instantaneamente 100% de HP.' : 'Instantly restores 100% HP.',
    cost: 150,
    type: MarketItemType.CONSUMABLE,
    effect: (p) => ({ ...p, hp: p.maxHp })
  },
  {
    id: 'm2',
    name: lang === 'pt' ? 'ELIXIR DE MANA' : 'MANA ELIXIR',
    description: lang === 'pt' ? 'Restaura instantaneamente 100% de MP.' : 'Instantly restores 100% MP.',
    cost: 100,
    type: MarketItemType.CONSUMABLE,
    effect: (p) => ({ ...p, mp: p.maxMp })
  },
  {
    id: 'm3',
    name: lang === 'pt' ? 'PERGAMINHO DE FORÇA' : 'STRENGTH SCROLL',
    description: lang === 'pt' ? 'Conhecimento ancestral que aumenta poder físico. +2 FOR.' : 'Ancient knowledge that boosts physical power. +2 STR.',
    cost: 1200,
    type: MarketItemType.BUFF,
    effect: (p) => ({ ...p, stats: { ...p.stats, [StatType.STRENGTH]: p.stats[StatType.STRENGTH] + 2 } })
  },
  {
    id: 'm4',
    name: lang === 'pt' ? 'PERGAMINHO DE AGILIDADE' : 'AGILITY SCROLL',
    description: lang === 'pt' ? 'Melhora reflexos e velocidade. +2 AGI.' : 'Enhances reflexes and movement speed. +2 AGI.',
    cost: 1200,
    type: MarketItemType.BUFF,
    effect: (p) => ({ ...p, stats: { ...p.stats, [StatType.AGILITY]: p.stats[StatType.AGILITY] + 2 } })
  },
  {
    id: 'm5',
    name: lang === 'pt' ? 'PERGAMINHO DE PERCEPÇÃO' : 'SENSE SCROLL',
    description: lang === 'pt' ? 'Aguça sua intuição e consciência. +2 PER.' : 'Sharpens your intuition and awareness. +2 SEN.',
    cost: 1200,
    type: MarketItemType.BUFF,
    effect: (p) => ({ ...p, stats: { ...p.stats, [StatType.SENSE]: p.stats[StatType.SENSE] + 2 } })
  },
  {
    id: 'm6',
    name: lang === 'pt' ? 'PERGAMINHO DE VITALIDADE' : 'VITALITY SCROLL',
    description: lang === 'pt' ? 'Fortalece sua constituição. +2 VIT.' : 'Hardens your resolve and constitution. +2 VIT.',
    cost: 1200,
    type: MarketItemType.BUFF,
    effect: (p) => ({ ...p, stats: { ...p.stats, [StatType.VITALITY]: p.stats[StatType.VITALITY] + 2 } })
  },
  {
    id: 'm7',
    name: lang === 'pt' ? 'PERGAMINHO DE INTELIGÊNCIA' : 'INTELLECT SCROLL',
    description: lang === 'pt' ? 'Expande controle de mana. +2 INT.' : 'Expands mental capacity and mana control. +2 INT.',
    cost: 1200,
    type: MarketItemType.BUFF,
    effect: (p) => ({ ...p, stats: { ...p.stats, [StatType.INTELLIGENCE]: p.stats[StatType.INTELLIGENCE] + 2 } })
  },
  {
    id: 'm8',
    name: lang === 'pt' ? 'LIVRO DE STATUS' : 'STAT BOOK',
    description: lang === 'pt' ? 'Um guia abrangente. Concede +3 Pontos de Status.' : 'A comprehensive guide. Grants +3 Stat Points.',
    cost: 2500,
    type: MarketItemType.BUFF,
    effect: (p) => ({ ...p, statPoints: p.statPoints + 3 })
  },
  {
    id: 'm9',
    name: lang === 'pt' ? 'CHAVE DA DUNGEON' : 'DUNGEON KEY',
    description: lang === 'pt' ? 'Libera potencial oculto. Concede +1000 XP.' : 'Force-unlocks hidden potential. Grants +1000 XP.',
    cost: 3500,
    type: MarketItemType.SPECIAL,
    effect: (p) => ({ ...p, xp: p.xp + 1000 })
  },
  {
    id: 'm10',
    name: lang === 'pt' ? 'ESSÊNCIA DAS SOMBRAS' : 'SHADOW ESSENCE',
    description: lang === 'pt' ? 'Névoa sombria que alimenta a alma. Restaura 50% HP/MP.' : 'A dark mist that fuels your soul. Restores 50% HP and 50% MP.',
    cost: 500,
    type: MarketItemType.CONSUMABLE,
    effect: (p) => ({ 
      ...p, 
      hp: Math.min(p.maxHp, p.hp + p.maxHp * 0.5), 
      mp: Math.min(p.maxMp, p.mp + p.maxMp * 0.5) 
    })
  },
  {
    id: 'm11',
    name: lang === 'pt' ? 'GRAÇA DO MONARCA' : 'MONARCH\'S GRACE',
    description: lang === 'pt' ? 'Intervenção divina. Aumenta TODOS os status em +5.' : 'Divine intervention. Boosts ALL stats by +5.',
    cost: 15000,
    type: MarketItemType.SPECIAL,
    effect: (p) => ({
      ...p,
      stats: {
        [StatType.STRENGTH]: p.stats[StatType.STRENGTH] + 5,
        [StatType.AGILITY]: p.stats[StatType.AGILITY] + 5,
        [StatType.SENSE]: p.stats[StatType.SENSE] + 5,
        [StatType.VITALITY]: p.stats[StatType.VITALITY] + 5,
        [StatType.INTELLIGENCE]: p.stats[StatType.INTELLIGENCE] + 5,
      }
    })
  },
  {
    id: 'm12',
    name: lang === 'pt' ? 'DOCE DO RENASCIMENTO' : 'CANDY OF REBIRTH',
    description: lang === 'pt' ? 'Um doce estranho. Sobe seu nível instantaneamente.' : 'A strange sweet. Instantly levels you up.',
    cost: 20000,
    type: MarketItemType.SPECIAL,
    effect: (p) => ({ ...p, xp: p.maxXp })
  }
];

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('shadow_lang');
    return (saved as Language) || 'en';
  });

  const [player, setPlayer] = useState<Player>(() => {
    const saved = localStorage.getItem('shadow_player');
    const parsed = saved ? JSON.parse(saved) : INITIAL_PLAYER;
    return { ...INITIAL_PLAYER, ...parsed };
  });
  
  const [quests, setQuests] = useState<Quest[]>(() => {
    const saved = localStorage.getItem('shadow_quests');
    return saved ? JSON.parse(saved) : INITIAL_QUESTS;
  });

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(player.name);
  const [isGeneratingQuest, setIsGeneratingQuest] = useState(false);

  useEffect(() => {
    localStorage.setItem('shadow_player', JSON.stringify(player));
    localStorage.setItem('shadow_quests', JSON.stringify(quests));
    localStorage.setItem('shadow_lang', lang);
  }, [player, quests, lang]);

  const t = TRANSLATIONS[lang];

  const addXp = (amount: number, gold: number) => {
    setPlayer(prev => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newMaxXp = prev.maxXp;
      let newStatPoints = prev.statPoints;
      let newGold = prev.gold + gold;

      while (newXp >= newMaxXp) {
        newXp -= newMaxXp;
        newLevel += 1;
        newMaxXp = Math.floor(newMaxXp * 1.2);
        newStatPoints += 5;
      }

      return {
        ...prev,
        level: newLevel,
        xp: newXp,
        maxXp: newMaxXp,
        statPoints: newStatPoints,
        gold: newGold,
        hp: prev.maxHp,
        mp: prev.maxMp
      };
    });
  };

  const spawnNewQuest = async () => {
    if (isGeneratingQuest) return;
    setIsGeneratingQuest(true);
    try {
      const data = await generateDynamicQuest(player, lang);
      const newQuest: Quest = {
        id: `q-${Date.now()}`,
        title: data.title || (lang === 'pt' ? "NOVO DESAFIO" : "NEW CHALLENGE"),
        description: data.description || (lang === 'pt' ? "Um novo teste do sistema." : "A new trial from the system."),
        xpReward: data.xpReward || 50,
        goldReward: data.goldReward || 100,
        statReward: (data.statReward as StatType) || StatType.STRENGTH,
        status: 'AVAILABLE',
        category: (data.category as any) || 'DAILY'
      };
      setQuests(prev => [...prev, newQuest]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingQuest(false);
    }
  };

  const handleQuestAction = async (id: string) => {
    const quest = quests.find(q => q.id === id);
    if (!quest || quest.status === 'COMPLETED') return;

    if (quest.status === 'AVAILABLE') {
      // Step 1: Start the mission
      setQuests(prev => prev.map(q => q.id === id ? { ...q, status: 'ACTIVE' } : q));
    } else if (quest.status === 'ACTIVE') {
      // Step 2: Complete and receive rewards
      setQuests(prev => prev.map(q => q.id === id ? { ...q, status: 'COMPLETED' } : q));
      addXp(quest.xpReward, quest.goldReward);
      
      setPlayer(prev => ({
        ...prev,
        stats: {
          ...prev.stats,
          [quest.statReward]: prev.stats[quest.statReward] + 1
        }
      }));
      
      await spawnNewQuest();
    }
  };

  const handleBuyMarketItem = (item: MarketItem) => {
    if (player.gold < item.cost) return;

    setPlayer(prev => {
      const updated = item.effect(prev);
      return { ...updated, gold: prev.gold - item.cost };
    });
  };

  const handleStatPointAllocation = (stat: StatType) => {
    if (player.statPoints <= 0) return;
    setPlayer(prev => ({
      ...prev,
      statPoints: prev.statPoints - 1,
      stats: {
        ...prev.stats,
        [stat]: prev.stats[stat] + 1
      }
    }));
  };

  const buyTitle = (titleItem: TitleItem) => {
    if (player.ownedTitles.includes(titleItem.name)) {
      setPlayer(prev => ({ ...prev, title: titleItem.name }));
      return;
    }

    if (player.gold < titleItem.cost) return;

    setPlayer(prev => ({
      ...prev,
      gold: prev.gold - titleItem.cost,
      title: titleItem.name,
      ownedTitles: [...prev.ownedTitles, titleItem.name]
    }));
  };

  const saveName = () => {
    if (tempName.trim()) {
      setPlayer(prev => ({ ...prev, name: tempName.trim().toUpperCase() }));
    }
    setIsEditingName(false);
  };

  const getItemIcon = (id: string) => {
    if (id === 'm1' || id === 'm10') return 'fa-flask';
    if (id === 'm2') return 'fa-bolt';
    if (id.includes('SCROLL')) return 'fa-scroll';
    if (id === 'm8') return 'fa-book-open';
    if (id === 'm9') return 'fa-key';
    if (id === 'm11') return 'fa-crown';
    if (id === 'm12') return 'fa-candy-cane';
    return 'fa-gem';
  };

  return (
    <div className="min-h-screen pb-12 pt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-x-hidden relative">
      {/* Language Toggle System - Moved further to the right */}
      <div className="absolute top-4 right-2 sm:right-4 z-50">
        <button 
          onClick={() => setLang(lang === 'en' ? 'pt' : 'en')}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 border border-blue-500/40 rounded-full backdrop-blur-xl hover:border-blue-500 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] group"
        >
          <i className="fa-solid fa-globe text-blue-400 group-hover:rotate-180 transition-transform duration-700"></i>
          <span className="system-font font-black text-[10px] tracking-widest text-white uppercase italic">
            {lang === 'en' ? 'EN' : 'PT'}
          </span>
          <div className={`w-1.5 h-1.5 rounded-full ${lang === 'pt' ? 'bg-green-500' : 'bg-blue-500'} animate-pulse shadow-[0_0_8px_currentColor]`}></div>
        </button>
      </div>

      {/* Header Info */}
      <div className="mb-10 flex flex-col xl:flex-row gap-8 items-start justify-between">
        <div className="flex-1 w-full overflow-visible">
          {isEditingName ? (
            <div className="flex items-center gap-4 w-full">
              <input 
                autoFocus
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onBlur={saveName}
                onKeyDown={(e) => e.key === 'Enter' && saveName()}
                className="system-font text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic bg-slate-900 border-b-2 border-blue-500 text-white focus:outline-none w-full uppercase py-2 px-4 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
              />
            </div>
          ) : (
            <div className="group inline-flex items-center gap-4 cursor-pointer max-w-full relative" onClick={() => setIsEditingName(true)}>
              <h1 className="system-font text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 tracking-tighter break-words whitespace-normal leading-[1.1] drop-shadow-2xl pr-12">
                {player.name}
              </h1>
              <i className="fa-solid fa-pen-to-square text-slate-700 group-hover:text-blue-500 transition-all text-2xl flex-shrink-0 animate-pulse absolute -right-4 top-1/2 -translate-y-1/2"></i>
            </div>
          )}
          <div className="flex flex-wrap gap-6 mt-4 system-font tracking-widest text-slate-400 text-lg md:text-xl border-t border-slate-800 pt-4">
            <span className="text-blue-500 whitespace-nowrap bg-blue-500/5 px-4 py-1 rounded-sm border border-blue-500/10 uppercase">
              {t.job}: <span className="text-white italic">{player.job}</span>
            </span>
            <span className="text-purple-500 whitespace-nowrap bg-purple-500/5 px-4 py-1 rounded-sm border border-purple-500/10 uppercase">
              {t.title}: <span className="text-white font-bold">{player.title}</span>
            </span>
          </div>
        </div>
        
        <div className="bg-slate-900/80 p-6 border-r-4 border-blue-600 relative w-full xl:w-[500px] shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-blue-500/20 rounded-sm">
          <div className="flex justify-between items-end mb-4 border-b border-slate-800 pb-4">
            <div className="system-font">
                <p className="text-[10px] text-slate-500 tracking-[0.3em] uppercase mb-1">{t.credits}</p>
                <div className="flex items-center gap-3">
                    <i className="fa-solid fa-circle-h text-blue-500 animate-spin-slow"></i>
                    <span className="text-blue-100 text-xs font-bold tracking-widest uppercase">{t.credits}</span>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <div className="flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-yellow-600/20 to-yellow-500/5 border border-yellow-500/40 rounded-sm shadow-[inset_0_0_20px_rgba(234,179,8,0.1)]">
                  <i className="fa-solid fa-coins text-yellow-500 text-lg drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]"></i>
                  <span className="system-font font-black text-yellow-400 text-3xl tracking-tighter leading-none italic">{player.gold.toLocaleString()}</span>
                  <span className="text-yellow-600 text-xs font-bold italic ml-1">{t.gold}</span>
                </div>
            </div>
          </div>

          <ProgressBar value={player.xp} max={player.maxXp} color="bg-blue-600" label={t.xpLabel} />
          
          <div className="grid grid-cols-2 gap-4 mt-2">
                <ProgressBar value={player.hp} max={player.maxHp} color="bg-red-600" label={t.vitLabel} />
                <ProgressBar value={player.mp} max={player.maxMp} color="bg-blue-400" label={t.engLabel} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 flex flex-col gap-8">
          <Card title={t.status} className="border-blue-500/50 shadow-blue-900/10 shadow-2xl">
            <div className="text-center mb-8 relative">
                <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full"></div>
                <span className="relative system-font text-8xl font-black text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.6)] italic tracking-tighter">Lv. {player.level}</span>
            </div>
            
            <div className="space-y-6">
              {Object.entries(player.stats).map(([stat, value]) => (
                <div key={stat} className="flex items-center justify-between group border-b border-slate-800/50 pb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-6 bg-blue-500/30 group-hover:bg-blue-500 transition-all"></div>
                    <span className="system-font text-xl text-slate-500 group-hover:text-blue-300 transition-colors uppercase tracking-[0.15em] font-medium">
                      {t.stats[stat as StatType]}
                    </span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="system-font text-4xl font-black text-white group-hover:text-blue-400 transition-all drop-shadow-sm">{value}</span>
                    {player.statPoints > 0 && (
                      <button 
                        onClick={() => handleStatPointAllocation(stat as StatType)}
                        className="w-10 h-10 rounded-sm bg-blue-600 border border-blue-400 text-white flex items-center justify-center hover:bg-blue-400 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                      >
                        <i className="fa-solid fa-plus text-lg"></i>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {player.statPoints > 0 && (
              <div className="mt-10 p-5 bg-blue-600/10 border-2 border-blue-500/40 rounded-sm text-center animate-pulse shadow-inner">
                <p className="system-font text-blue-400 text-lg font-black tracking-[0.25em] uppercase italic">
                  {t.availablePoints}: {player.statPoints}
                </p>
              </div>
            )}
          </Card>

          <Card title={t.titles}>
             <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                {TITLES_SHOP.map(item => {
                  const isOwned = player.ownedTitles.includes(item.name);
                  const isActive = player.title === item.name;
                  const rarityClass = isActive ? 'border-blue-500 bg-blue-500/10' : (isOwned ? 'border-slate-700 bg-slate-800/20' : 'border-slate-800 opacity-40 grayscale');
                  
                  return (
                    <div key={item.id} className={`p-4 border rounded-sm transition-all relative overflow-hidden group ${rarityClass}`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="system-font font-black text-lg italic tracking-tighter uppercase">{item.name}</span>
                        {!isOwned && <span className="text-[10px] text-yellow-500 font-black tracking-widest bg-yellow-500/10 px-3 py-1 border border-yellow-500/20">{item.cost} G</span>}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-tight mb-4 italic">{item.description}</p>
                      <button 
                        onClick={() => buyTitle(item)}
                        disabled={!isOwned && player.gold < item.cost}
                        className={`w-full py-2.5 text-[11px] font-black uppercase transition-all rounded-sm tracking-widest ${
                          isActive 
                            ? 'bg-blue-600 text-white cursor-default shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                            : isOwned 
                              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                              : player.gold >= item.cost
                                ? 'bg-yellow-600/20 border border-yellow-600 text-yellow-500 hover:bg-yellow-600 hover:text-white'
                                : 'bg-slate-900 text-slate-700 cursor-not-allowed border border-slate-800'
                        }`}
                      >
                        {isActive ? t.activeTitle : isOwned ? t.equip : `${t.purchase} (${item.cost} G)`}
                      </button>
                    </div>
                  );
                })}
             </div>
          </Card>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-8">
          <Card title={t.objectives} className="border-blue-500/30">
            <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] text-slate-500 tracking-[0.3em] font-bold uppercase flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div> {t.stream}
                </span>
                <div className="text-[10px] text-slate-600 font-bold uppercase italic">{t.scanInterval}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quests.filter(q => q.status !== 'COMPLETED').map(quest => (
                <div 
                  key={quest.id} 
                  className={`relative group p-6 border-l-4 transition-all shadow-2xl overflow-hidden ${
                    quest.status === 'ACTIVE' 
                        ? 'bg-blue-600/10 border-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.15)] animate-pulse-slow' 
                        : quest.category === 'URGENT' 
                          ? 'bg-red-950/10 border-red-600 hover:bg-red-900/20' 
                          : 'bg-blue-900/5 border-blue-600 hover:bg-blue-900/10'
                  }`}
                >
                  <div className="absolute top-0 right-0 p-2">
                     <span className={`text-[9px] font-black italic px-2 py-0.5 border ${quest.category === 'URGENT' ? 'border-red-500 text-red-500' : 'border-blue-500 text-blue-500'}`}>{quest.category}</span>
                  </div>
                  
                  {quest.status === 'ACTIVE' && (
                    <div className="absolute top-1 right-16">
                       <span className="text-[8px] font-bold text-blue-400 tracking-tighter uppercase italic animate-pulse">ONGOING</span>
                    </div>
                  )}

                  <div className="mb-4">
                    <h3 className="system-font text-2xl font-black italic tracking-tighter text-white mb-2 group-hover:text-blue-400 transition-colors uppercase">
                      {quest.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed italic line-clamp-2">{quest.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6 text-[9px] font-bold uppercase">
                    <div className="flex items-center gap-1.5 text-blue-400 bg-blue-400/5 px-2 py-1 rounded-sm border border-blue-400/20">
                      XP +{quest.xpReward}
                    </div>
                    <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-500/5 px-2 py-1 rounded-sm border border-yellow-500/20">
                      {t.gold} +{quest.goldReward}
                    </div>
                    <div className="flex items-center gap-1.5 text-purple-400 bg-purple-400/5 px-2 py-1 rounded-sm border border-purple-400/20">
                      {t.stats[quest.statReward]} +1
                    </div>
                  </div>

                  <button 
                    onClick={() => handleQuestAction(quest.id)}
                    className={`w-full py-3 system-font font-black italic rounded-sm transition-all transform active:scale-95 text-sm tracking-widest border ${
                        quest.status === 'ACTIVE'
                          ? 'bg-green-600 text-white border-green-400 hover:bg-green-500 shadow-[0_0_25px_rgba(34,197,94,0.4)]'
                          : quest.category === 'URGENT'
                            ? 'bg-red-600 text-white hover:bg-red-500 border-red-400 shadow-[0_0_20px_rgba(220,38,38,0.3)]' 
                            : 'bg-blue-600 text-white hover:bg-blue-500 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                      }`}
                  >
                    {quest.status === 'AVAILABLE' ? t.startMission : t.completeMission}
                  </button>
                </div>
              ))}
              {quests.filter(q => q.status !== 'COMPLETED').length === 0 && (
                  <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-800 rounded-sm opacity-50">
                     <p className="system-font text-slate-500 italic uppercase tracking-widest">{t.awaiting}</p>
                  </div>
              )}
            </div>
          </Card>

          <Card title={t.market} className="flex-1 flex flex-col border-yellow-500/20">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 p-2">
              {getMarketItems(lang).map(item => (
                <div key={item.id} className="bg-slate-900/40 border border-slate-800 p-4 rounded-sm flex flex-col group hover:border-yellow-500/40 transition-all hover:bg-yellow-500/5 min-h-[180px]">
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-slate-800 rounded-sm text-yellow-500 group-hover:text-yellow-400 transition-colors">
                      <i className={`fa-solid ${getItemIcon(item.id)} text-lg`}></i>
                    </div>
                    <span className="text-[10px] font-black text-yellow-500">{item.cost} G</span>
                  </div>
                  <h4 className="system-font text-base font-bold text-white mb-1 uppercase italic tracking-tighter leading-tight">{item.name}</h4>
                  <p className="text-[10px] text-slate-500 mb-4 line-clamp-3 italic leading-tight">{item.description}</p>
                  <button 
                    onClick={() => handleBuyMarketItem(item)}
                    disabled={player.gold < item.cost}
                    className={`mt-auto w-full py-1.5 text-[9px] font-black uppercase rounded-sm border transition-all ${
                      player.gold >= item.cost 
                        ? 'border-yellow-600 text-yellow-500 hover:bg-yellow-600 hover:text-white shadow-[0_0_10px_rgba(234,179,8,0.2)]' 
                        : 'border-slate-800 text-slate-700 cursor-not-allowed bg-slate-900/50'
                    }`}
                  >
                    {t.acquire}
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default App;
