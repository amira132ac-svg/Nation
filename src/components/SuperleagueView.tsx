import React, { useState } from 'react';
import {
  ChevronRight,
  Trophy,
  Shield,
  Calendar,
  Table2,
  Swords,
  BookOpen,
  Newspaper,
  Crown,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  OFFICIAL_ASSETS,
  SUPERLEAGUE_LEAGUE_1_CLUBS,
  SUPERLEAGUE_LEAGUE_2_CLUBS,
  SUPERLEAGUE_LEAGUE_1_STANDINGS,
  SUPERLEAGUE_LEAGUE_2_STANDINGS,
  SUPERLEAGUE_LEAGUE_1_RESULTS,
  SUPERLEAGUE_LEAGUE_2_RESULTS,
  SUPERLEAGUE_WEEKLY_SCHEDULE,
  SuperleagueDivisionId,
  SuperleagueStandingRow,
  SuperleaguePairingResult,
} from '../data/tmproData';

type InfinityTab =
  | 'poster'
  | 'standings'
  | 'results'
  | 'schedule'
  | 'elite'
  | 'league2'
  | 'supercup'
  | 'rules'
  | 'news';

type DivisionSubTab = 'standings' | 'results' | 'fixtures' | 'teams';

/**
 * Custom Original Supercup Celestial Trophy SVG
 */
const SupercupTrophyGraphic: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 160 180" fill="none" className={className} aria-label="Champions Supercup Trophy">
    <defs>
      <linearGradient id="trophyCrownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="40%" stopColor="#BFC6E5" />
        <stop offset="75%" stopColor="#C5A6FF" />
        <stop offset="100%" stopColor="#743CFF" />
      </linearGradient>
    </defs>
    <ellipse
      cx="80"
      cy="68"
      rx="58"
      ry="20"
      stroke="url(#trophyCrownGrad)"
      strokeWidth="1.5"
      strokeDasharray="4 5"
    />
    <polygon
      points="80,12 85,26 99,31 85,36 80,50 75,36 61,31 75,26"
      fill="url(#trophyCrownGrad)"
    />
    <path
      d="M46 46C46 82 62 104 80 118C98 104 114 82 114 46L98 54C95 78 88 92 80 100C72 92 65 78 62 54L46 46Z"
      fill="url(#trophyCrownGrad)"
    />
    <path
      d="M73 118H87L92 148H68L73 118Z"
      fill="url(#trophyCrownGrad)"
      opacity="0.9"
    />
    <rect x="52" y="148" width="56" height="12" rx="6" fill="url(#trophyCrownGrad)" />
  </svg>
);

export const SuperleagueView: React.FC = () => {
  const { lang, news, openArticle } = usePlatform();
  const [activeTab, setActiveTab] = useState<InfinityTab>('poster');
  const [eliteSubTab, setEliteSubTab] = useState<DivisionSubTab>('standings');
  const [league2SubTab, setLeague2SubTab] = useState<DivisionSubTab>('standings');
  const [selectedScheduleWeek, setSelectedScheduleWeek] = useState<number>(6);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);

  const navTabs: { id: InfinityTab; labelEn: string; labelFa: string }[] = [
    { id: 'poster', labelEn: 'OFFICIAL POSTER & OVERVIEW', labelFa: 'پوستر رسمی جدول و نتایج' },
    { id: 'standings', labelEn: 'STANDINGS (L1 & L2)', labelFa: 'جدول لیگ ۱ و ۲' },
    { id: 'results', labelEn: 'MATCH RESULTS', labelFa: 'نتایج بازی‌ها' },
    { id: 'elite', labelEn: 'LEAGUE 1', labelFa: 'لیگ ۱ (LEAGUE 1)' },
    { id: 'league2', labelEn: 'LEAGUE 2', labelFa: 'لیگ ۲ (LEAGUE 2)' },
    { id: 'schedule', labelEn: '7-WEEK SCHEDULE', labelFa: 'برنامه ۷ هفته' },
    { id: 'supercup', labelEn: 'SUPERCUP', labelFa: 'سوپرکاپ قهرمانان' },
    { id: 'rules', labelEn: 'RULES', labelFa: 'قوانین' },
    { id: 'news', labelEn: 'NEWS', labelFa: 'اخبار' },
  ];

  const divisionSubTabs: {
    id: DivisionSubTab;
    labelEn: string;
    labelFa: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'standings', labelEn: 'Standings', labelFa: 'جدول رده‌بندی', icon: <Table2 className="w-4 h-4" /> },
    { id: 'results', labelEn: 'Match Results', labelFa: 'نتایج بازی‌ها', icon: <Swords className="w-4 h-4" /> },
    { id: 'fixtures', labelEn: '7-Week Schedule', labelFa: 'برنامه هفتگی', icon: <Calendar className="w-4 h-4" /> },
    { id: 'teams', labelEn: 'Teams', labelFa: 'تیم‌ها', icon: <Shield className="w-4 h-4" /> },
  ];

  /**
   * OFFICIAL 5-COLUMN STANDINGS TABLE
   * Strictly: RANK | TEAM | PLAYED | WINS | POINTS
   */
  const renderOfficialStandingsTable = (
    division: SuperleagueDivisionId,
    rows: SuperleagueStandingRow[]
  ) => {
    const isLeague1 = division === 'league1';
    return (
      <div className="relative rounded-2xl overflow-hidden bg-[#060814]/90 backdrop-blur-md border border-[#BFC6E5]/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
        {/* Top Subtle Metallic Accent Line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C5A6FF]/70 to-transparent" />

        {/* League Title Header */}
        <div className="px-5 sm:px-7 py-5 border-b border-white/10 flex items-center justify-between bg-[#080B1A]/90">
          <div className="flex items-center gap-3" dir="ltr">
            <div className="h-2 w-2 rounded-full bg-[#C5A6FF] shadow-[0_0_10px_#C5A6FF]" />
            <h3 className="font-display font-black text-xl sm:text-2xl tracking-[0.22em] uppercase silver-metallic-text">
              {isLeague1 ? 'LEAGUE 1' : 'LEAGUE 2'}
            </h3>
          </div>
          <span
            dir="ltr"
            className="text-[11px] font-mono-numbers font-semibold uppercase tracking-[0.2em] text-[#BFC6E5]/75"
          >
            OFFICIAL STANDINGS
          </span>
        </div>

        {/* Strictly 5 Columns: RANK | TEAM | PLAYED | WINS | POINTS */}
        <div className="overflow-x-auto" dir="ltr">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/15 bg-[#050611] text-[10px] sm:text-xs font-mono-numbers font-bold uppercase tracking-[0.16em] text-[#BFC6E5]">
                <th className="py-3.5 pl-4 sm:pl-6 pr-2 w-16">RANK</th>
                <th className="py-3.5 px-3">TEAM</th>
                <th className="py-3.5 px-3 text-center w-20">PLAYED</th>
                <th className="py-3.5 px-3 text-center w-20">WINS</th>
                <th className="py-3.5 pl-3 pr-4 sm:pr-6 text-center w-24 text-[#F4F2FF]">
                  POINTS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08] text-xs sm:text-sm">
              {rows.map((row) => {
                const isFirst = row.rank === 1;
                return (
                  <tr
                    key={row.team}
                    className={`transition-colors ${
                      isFirst
                        ? 'bg-gradient-to-r from-[#743CFF]/20 via-[#743CFF]/10 to-transparent'
                        : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    {/* RANK */}
                    <td className="py-3.5 pl-4 sm:pl-6 pr-2 font-mono-numbers font-black">
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-md text-xs ${
                          isFirst
                            ? 'bg-gradient-to-b from-[#FFFFFF] to-[#BFC6E5] text-[#050611] shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                            : row.rank <= 3
                            ? 'bg-[#743CFF]/25 text-[#F4F2FF] border border-[#C5A6FF]/40'
                            : 'bg-white/[0.05] text-[#BFC6E5]'
                        }`}
                      >
                        {row.rank}
                      </span>
                    </td>

                    {/* TEAM */}
                    <td className="py-3.5 px-3">
                      <span
                        className={`font-display font-black tracking-[0.06em] text-sm sm:text-base whitespace-nowrap ${
                          isFirst ? 'text-white' : 'text-[#F4F2FF]/95'
                        }`}
                      >
                        {row.team}
                      </span>
                    </td>

                    {/* PLAYED */}
                    <td className="py-3.5 px-3 text-center font-mono-numbers font-semibold text-[#BFC6E5]">
                      {row.played}
                    </td>

                    {/* WINS */}
                    <td className="py-3.5 px-3 text-center font-mono-numbers font-bold text-[#C5A6FF]">
                      {row.wins}
                    </td>

                    {/* POINTS */}
                    <td className="py-3.5 pl-3 pr-4 sm:pr-6 text-center">
                      <span
                        className={`inline-flex items-center justify-center min-w-[2.5rem] px-2.5 py-1 rounded-md font-mono-numbers font-black text-sm ${
                          isFirst
                            ? 'bg-[#743CFF]/45 border border-[#C5A6FF]/70 text-white shadow-[0_0_15px_rgba(116,60,255,0.4)]'
                            : 'bg-white/[0.06] border border-white/15 text-[#F4F2FF]'
                        }`}
                      >
                        {row.points}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  /**
   * OFFICIAL PAIRING RESULT CARD
   * Displays the pairing header (e.g. "FC ADAB vs AVENGERS") and the 2 independent legs
   * ("Match 1: ..." and "Match 2: ...") without merging them.
   * Cleanly responsive on both mobile phones and desktop broadcast screens.
   */
  const renderOfficialPairingCard = (pairing: SuperleaguePairingResult) => (
    <div
      key={pairing.id}
      dir="ltr"
      className="rounded-xl bg-[#070917]/90 border border-[#BFC6E5]/20 hover:border-[#C5A6FF]/50 p-4 space-y-3 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
    >
      {/* Pairing Title Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <h4 className="font-display font-black text-xs sm:text-sm tracking-[0.12em] uppercase text-[#F4F2FF]">
          {pairing.headerTitle}
        </h4>
        <span className="text-[10px] font-mono-numbers uppercase tracking-widest text-[#BFC6E5]/60 shrink-0">
          {pairing.division === 'league1' ? 'LEAGUE 1' : 'LEAGUE 2'}
        </span>
      </div>

      {/* Match 1 & Match 2 Independent Rows */}
      <div className="space-y-2">
        {pairing.legs.map((leg) => (
          <div
            key={leg.legNumber}
            className="px-3 py-2 rounded-lg bg-[#050611]/95 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
          >
            {/* Mobile & Desktop Clean Broadcast Line */}
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <span className="text-[11px] font-mono-numbers font-bold uppercase tracking-wider text-[#C5A6FF] shrink-0">
                Match {leg.legNumber}:
              </span>
              {leg.isForfeit && (
                <span className="sm:hidden px-1.5 py-0.5 rounded bg-white/[0.07] border border-[#BFC6E5]/30 text-[9px] font-mono-numbers font-bold uppercase tracking-wider text-[#BFC6E5]">
                  (FORFEIT)
                </span>
              )}
            </div>

            {/* Symmetrical 3-Column Score Line */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 flex-1 sm:max-w-[340px] sm:ml-auto">
              <span className="font-display font-bold text-xs sm:text-sm text-[#F4F2FF] truncate text-right">
                {leg.teamAName}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#743CFF]/25 border border-[#C5A6FF]/45 font-mono-numbers font-black text-xs sm:text-sm text-white min-w-[52px] text-center">
                {leg.teamAScore}-{leg.teamBScore}
              </span>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-display font-bold text-xs sm:text-sm text-[#F4F2FF] truncate text-left">
                  {leg.teamBName}
                </span>
                {leg.isForfeit && (
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white/[0.07] border border-[#BFC6E5]/30 text-[9px] font-mono-numbers font-bold uppercase tracking-wider text-[#BFC6E5] shrink-0">
                    (FORFEIT)
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  /**
   * OFFICIAL MATCH RESULTS SECTION (LEAGUE 1 RESULTS & LEAGUE 2 RESULTS SEPARATED)
   */
  const renderMatchResultsPosterSection = (filterDivision?: SuperleagueDivisionId) => (
    <div className="space-y-8" dir="ltr">
      {/* Section Header */}
      <div className="text-center space-y-2 border-b border-white/10 pb-6">
        <div className="text-xs font-mono-numbers font-bold uppercase tracking-[0.32em] text-[#C5A6FF]">
          ALL RECORDED RESULTS FROM THE BEGINNING
        </div>
        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-[0.16em] uppercase silver-metallic-text">
          MATCH RESULTS
        </h2>
      </div>

      {/* Two Separate Columns: LEAGUE 1 RESULTS & LEAGUE 2 RESULTS */}
      <div
        className={`grid grid-cols-1 ${
          filterDivision ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
        } gap-8 items-start`}
      >
        {/* LEAGUE 1 RESULTS */}
        {(!filterDivision || filterDivision === 'league1') && (
          <div className="rounded-2xl bg-[#060814]/85 backdrop-blur-md border border-[#BFC6E5]/25 p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-2 w-2 rounded-full bg-[#BFC6E5]" />
                <h3 className="font-display font-black text-lg sm:text-2xl tracking-[0.2em] uppercase silver-metallic-text">
                  LEAGUE 1 RESULTS
                </h3>
              </div>
              <span className="text-xs font-mono-numbers text-[#BFC6E5]/75">
                {SUPERLEAGUE_LEAGUE_1_RESULTS.length} PAIRINGS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {SUPERLEAGUE_LEAGUE_1_RESULTS.map((pairing) =>
                renderOfficialPairingCard(pairing)
              )}
            </div>
          </div>
        )}

        {/* LEAGUE 2 RESULTS */}
        {(!filterDivision || filterDivision === 'league2') && (
          <div className="rounded-2xl bg-[#060814]/85 backdrop-blur-md border border-[#BFC6E5]/25 p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-2 w-2 rounded-full bg-[#C5A6FF]" />
                <h3 className="font-display font-black text-lg sm:text-2xl tracking-[0.2em] uppercase silver-metallic-text">
                  LEAGUE 2 RESULTS
                </h3>
              </div>
              <span className="text-xs font-mono-numbers text-[#BFC6E5]/75">
                {SUPERLEAGUE_LEAGUE_2_RESULTS.length} PAIRINGS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {SUPERLEAGUE_LEAGUE_2_RESULTS.map((pairing) =>
                renderOfficialPairingCard(pairing)
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  /**
   * Reusable Weekly Schedule Browser (Week 1 to Week 7)
   */
  const renderWeeklyScheduleBrowser = (filterDivision?: SuperleagueDivisionId) => {
    const activeWeekObj =
      SUPERLEAGUE_WEEKLY_SCHEDULE.find((w) => w.week === selectedScheduleWeek) ||
      SUPERLEAGUE_WEEKLY_SCHEDULE[0];

    return (
      <div className="rounded-3xl bg-[#060814]/90 border border-[#BFC6E5]/25 p-5 sm:p-8 lg:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-1.5">
            <div
              dir="ltr"
              className="text-xs font-mono-numbers font-bold uppercase tracking-[0.24em] text-[#C5A6FF]"
            >
              OFFICIAL 7-WEEK CALENDAR · LEAGUE 1 & LEAGUE 2
            </div>
            <h3 className="font-display font-black text-2xl sm:text-4xl text-[#F4F2FF] tracking-tight">
              {lang === 'fa'
                ? 'برنامه هفتگی مسابقات (هفته ۱ تا هفته ۷)'
                : 'WEEKLY FIXTURE SCHEDULE (WEEKS 1 – 7)'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() =>
                setLightboxImage({
                  src: OFFICIAL_ASSETS.superleagueSchedulePoster,
                  title: 'SUPERLEAGUE INFINITY — FULL 7-WEEK SCHEDULE POSTER',
                })
              }
              className="px-4 py-2.5 rounded-xl bg-[#050611] hover:bg-white/[0.08] border border-[#C5A6FF]/40 text-xs font-display font-bold text-[#F4F2FF] flex items-center gap-2 cursor-pointer transition-all"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#C5A6FF]" />
              <span>{lang === 'fa' ? 'پوستر برنامه ۷ هفته' : 'Full Schedule Poster'}</span>
            </button>

            <button
              onClick={() =>
                setLightboxImage({
                  src: OFFICIAL_ASSETS.superleagueDivisionsPoster,
                  title: 'SUPERLEAGUE INFINITY — LEAGUE 1 & LEAGUE 2 TEAMS',
                })
              }
              className="px-4 py-2.5 rounded-xl bg-[#050611] hover:bg-white/[0.08] border border-[#BFC6E5]/35 text-xs font-display font-bold text-[#F4F2FF] flex items-center gap-2 cursor-pointer transition-all"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#BFC6E5]" />
              <span>{lang === 'fa' ? 'پوستر تیم‌های لیگ ۱ و ۲' : 'Divisions Poster'}</span>
            </button>
          </div>
        </div>

        {/* 7-Week Pill Selector Bar */}
        <div className="flex items-center gap-2 overflow-x-auto p-1.5 rounded-2xl bg-[#050611] border border-white/15">
          {SUPERLEAGUE_WEEKLY_SCHEDULE.map((w) => {
            const isSelected = w.week === selectedScheduleWeek;
            return (
              <button
                key={w.week}
                onClick={() => setSelectedScheduleWeek(w.week)}
                className={`flex-1 min-w-[100px] px-3.5 py-2.5 rounded-xl font-display font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex flex-col items-center gap-1 ${
                  isSelected
                    ? 'bg-[#743CFF] text-white'
                    : 'text-[#BFC6E5] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span dir="ltr">WEEK {w.week}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Week Pairings Grid */}
        <div
          key={activeWeekObj.week}
          className={`grid grid-cols-1 ${
            filterDivision ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
          } gap-6 animate-panel-enter`}
          dir="ltr"
        >
          {(!filterDivision || filterDivision === 'league1') && (
            <div className="rounded-2xl bg-[#050611]/90 border border-[#BFC6E5]/30 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="font-display font-black text-lg text-white">
                  LEAGUE 1 — WEEK {activeWeekObj.week}
                </h4>
                <span className="px-3 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-xs font-mono-numbers font-bold text-[#BFC6E5]">
                  REST: {activeWeekObj.league1Rest}
                </span>
              </div>
              <div className="space-y-2.5">
                {activeWeekObj.league1Pairings.map((pair) => (
                  <div
                    key={pair.id}
                    className="p-3.5 rounded-xl bg-[#080D22] border border-white/10 grid grid-cols-[1fr_auto_1fr] items-center gap-2"
                  >
                    <span className="font-display font-bold text-sm text-white truncate text-left">
                      {pair.teamAName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#743CFF]/25 text-xs font-mono-numbers font-bold text-[#C5A6FF]">
                      VS
                    </span>
                    <span className="font-display font-bold text-sm text-white truncate text-right">
                      {pair.teamBName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(!filterDivision || filterDivision === 'league2') && (
            <div className="rounded-2xl bg-[#050611]/90 border border-[#BFC6E5]/30 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="font-display font-black text-lg text-white">
                  LEAGUE 2 — WEEK {activeWeekObj.week}
                </h4>
                <span className="px-3 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-xs font-mono-numbers font-bold text-[#BFC6E5]">
                  REST: {activeWeekObj.league2Rest}
                </span>
              </div>
              <div className="space-y-2.5">
                {activeWeekObj.league2Pairings.map((pair) => (
                  <div
                    key={pair.id}
                    className="p-3.5 rounded-xl bg-[#080D22] border border-white/10 grid grid-cols-[1fr_auto_1fr] items-center gap-2"
                  >
                    <span className="font-display font-bold text-sm text-white truncate text-left">
                      {pair.teamAName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#743CFF]/25 text-xs font-mono-numbers font-bold text-[#C5A6FF]">
                      VS
                    </span>
                    <span className="font-display font-bold text-sm text-white truncate text-right">
                      {pair.teamBName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Reusable Division Portal (LEAGUE 1 or LEAGUE 2)
   */
  const renderDivisionPortal = (
    division: SuperleagueDivisionId,
    subTab: DivisionSubTab,
    setSubTab: (t: DivisionSubTab) => void
  ) => {
    const isLeague1 = division === 'league1';
    const standings = isLeague1
      ? SUPERLEAGUE_LEAGUE_1_STANDINGS
      : SUPERLEAGUE_LEAGUE_2_STANDINGS;
    const clubs = isLeague1 ? SUPERLEAGUE_LEAGUE_1_CLUBS : SUPERLEAGUE_LEAGUE_2_CLUBS;

    return (
      <div className="rounded-3xl bg-[#060814]/90 border border-[#BFC6E5]/30 p-6 sm:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <div
              dir="ltr"
              className="text-xs font-mono-numbers font-bold uppercase tracking-[0.24em] text-[#BFC6E5]"
            >
              SUPERLEAGUE INFINITY · OFFICIAL DIVISION
            </div>
            <h3
              dir="ltr"
              className="font-display font-black text-3xl sm:text-5xl silver-metallic-text tracking-widest"
            >
              {isLeague1 ? 'LEAGUE 1' : 'LEAGUE 2'}
            </h3>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto p-1.5 rounded-2xl bg-[#050611] border border-white/10">
            {divisionSubTabs.map((item) => {
              const active = subTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSubTab(item.id)}
                  className={`px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#743CFF] text-white'
                      : 'text-[#BFC6E5] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {item.icon}
                  <span>{lang === 'fa' ? item.labelFa : item.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {subTab === 'standings' && renderOfficialStandingsTable(division, standings)}
        {subTab === 'results' && renderMatchResultsPosterSection(division)}
        {subTab === 'fixtures' && renderWeeklyScheduleBrowser(division)}
        {subTab === 'teams' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="ltr">
            {clubs.map((c, idx) => {
              const st = standings.find((s) => s.team === c.name);
              return (
                <div
                  key={c.id}
                  className="p-5 rounded-2xl bg-[#050611]/90 border border-[#BFC6E5]/25 flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-white/[0.07] font-mono-numbers font-black text-xs text-[#F4F2FF]">
                      #{idx + 1}
                    </span>
                    <span className="text-[11px] font-mono-numbers text-[#BFC6E5]">
                      {isLeague1 ? 'LEAGUE 1' : 'LEAGUE 2'}
                    </span>
                  </div>
                  <div className="font-display font-black text-xl text-white">
                    {c.name}
                  </div>
                  {st && (
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-numbers text-[#BFC6E5]">
                      <span>PLAYED: {st.played}</span>
                      <span className="text-white font-bold">{st.points} PTS</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  /* Reusable Champions Supercup Section */
  const renderSupercupSection = () => {
    const l1Leader = SUPERLEAGUE_LEAGUE_1_STANDINGS[0];
    const l2Leader = SUPERLEAGUE_LEAGUE_2_STANDINGS[0];

    return (
      <div className="relative rounded-3xl overflow-hidden border border-[#BFC6E5]/35 bg-[#050611] shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
        <div className="relative min-h-[480px] flex items-center justify-center p-6 sm:p-12 lg:p-16">
          <img
            src={OFFICIAL_ASSETS.superleagueSupercupStadium}
            alt="Champions Supercup Cosmic Stadium"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050611] via-[#050611]/75 to-[#050611]/60" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8" dir="ltr">
            <div className="flex justify-center">
              <SupercupTrophyGraphic className="w-24 h-24 sm:w-28 sm:h-28" />
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono-numbers font-bold uppercase tracking-[0.3em] text-[#C5A6FF]">
                THE FINAL CHAMPIONSHIP SHOWDOWN
              </div>
              <h3 className="font-display font-black text-4xl sm:text-6xl silver-metallic-text tracking-wider">
                CHAMPIONS SUPERCUP
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pt-4">
              <div className="p-5 rounded-2xl bg-[#080D22]/90 border border-[#BFC6E5]/35 space-y-1">
                <div className="text-[10px] font-mono-numbers uppercase tracking-widest text-[#BFC6E5]">
                  LEAGUE 1 LEADER
                </div>
                <div className="font-display font-black text-lg text-[#F4F2FF]">
                  #1 {l1Leader.team}
                </div>
                <div className="text-xs font-mono-numbers text-[#C5A6FF]">
                  {l1Leader.points} PTS ({l1Leader.wins} WINS)
                </div>
              </div>

              <div className="font-display font-black text-2xl text-[#BFC6E5] tracking-widest">
                VS
              </div>

              <div className="p-5 rounded-2xl bg-[#080D22]/90 border border-[#BFC6E5]/35 space-y-1">
                <div className="text-[10px] font-mono-numbers uppercase tracking-widest text-[#BFC6E5]">
                  LEAGUE 2 LEADER
                </div>
                <div className="font-display font-black text-lg text-[#F4F2FF]">
                  #1 {l2Leader.team}
                </div>
                <div className="text-xs font-mono-numbers text-[#C5A6FF]">
                  {l2Leader.points} PTS ({l2Leader.wins} WINS)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#050611] text-[#F4F2FF] selection:bg-[#743CFF] selection:text-white">
      {/* =====================================================================
          PORTAL NAVIGATION BAR
          ===================================================================== */}
      <div className="sticky top-20 z-30 bg-[#050611]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {navTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl font-display font-extrabold text-xs uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#743CFF] text-white shadow-[0_4px_20px_rgba(116,60,255,0.4)]'
                      : 'text-[#BFC6E5] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {lang === 'fa' ? tab.labelFa : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: OFFICIAL BROADCAST POSTER (STANDINGS & ALL MATCH RESULTS)
          ===================================================================== */}
      {activeTab === 'poster' && (
        <section className="relative overflow-hidden py-10 sm:py-16">
          {/* Realistic Astronomical Photography Background */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={OFFICIAL_ASSETS.superleagueCosmosHero}
              alt="Superleague Infinity Cosmic Background"
              referrerPolicy="no-referrer"
              className="w-full h-[950px] object-cover object-top opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050611]/65 via-[#050611]/92 to-[#050611]" />
          </div>

          {/* Official Broadcast Poster Canvas */}
          <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#050611]/80 backdrop-blur-xl border border-[#BFC6E5]/30 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden">
              {/* Poster Header Banner with Astronomical Key Art */}
              <div className="relative px-6 sm:px-12 pt-12 pb-10 text-center border-b border-white/15 overflow-hidden">
                <img
                  src={OFFICIAL_ASSETS.superleagueCosmosHero}
                  alt="Superleague Infinity Astronomical Header"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050611]/40 via-[#050611]/70 to-[#050611]" />

                <div className="relative z-10 space-y-3" dir="ltr">
                  <div className="text-xs sm:text-sm font-mono-numbers font-bold uppercase tracking-[0.42em] text-[#BFC6E5]">
                    TMPROCLUBS OFFICIAL CHAMPIONSHIP
                  </div>
                  <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-[0.22em] uppercase silver-metallic-text drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
                    SUPERLEAGUE INFINITY
                  </h1>
                  <div className="pt-2 flex flex-col items-center gap-1">
                    <h2 className="font-display font-extrabold text-sm sm:text-xl tracking-[0.26em] uppercase text-[#F4F2FF]">
                      OFFICIAL LEAGUE STANDINGS &amp; MATCH RESULTS
                    </h2>
                    <p className="text-xs font-mono-numbers font-semibold uppercase tracking-[0.28em] text-[#C5A6FF]">
                      ALL RESULTS FROM THE START OF THE LEAGUE
                    </p>
                  </div>
                </div>
              </div>

              {/* Poster Body: 1. Two Separate League Tables | 2. All Match Results */}
              <div className="p-5 sm:p-10 lg:p-12 space-y-14">
                {/* SECTION 1: TWO SEPARATE LEAGUE TABLES (RANK | TEAM | PLAYED | WINS | POINTS) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  {renderOfficialStandingsTable('league1', SUPERLEAGUE_LEAGUE_1_STANDINGS)}
                  {renderOfficialStandingsTable('league2', SUPERLEAGUE_LEAGUE_2_STANDINGS)}
                </div>

                {/* SECTION 2: MATCH RESULTS (ALL RECORDED RESULTS FROM THE BEGINNING) */}
                {renderMatchResultsPosterSection()}
              </div>

              {/* Poster Footer Signature */}
              <div
                dir="ltr"
                className="px-6 sm:px-12 py-5 bg-[#04050E] border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-numbers text-[#BFC6E5]/70"
              >
                <span className="tracking-[0.25em] uppercase font-bold text-[#F4F2FF]">
                  SUPERLEAGUE INFINITY · POWERED BY TMPROCLUBS
                </span>
                <span className="tracking-[0.2em] uppercase">
                  LEAGUE 1 &amp; LEAGUE 2 OFFICIAL RECORD
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          OTHER PORTAL TABS
          ===================================================================== */}
      {activeTab !== 'poster' && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          {activeTab === 'standings' && (
            <div key="standings" className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-panel-enter">
              {renderOfficialStandingsTable('league1', SUPERLEAGUE_LEAGUE_1_STANDINGS)}
              {renderOfficialStandingsTable('league2', SUPERLEAGUE_LEAGUE_2_STANDINGS)}
            </div>
          )}

          {activeTab === 'results' && (
            <div key="results" className="animate-panel-enter">
              {renderMatchResultsPosterSection()}
            </div>
          )}

          {activeTab === 'elite' && (
            <div key="elite" className="animate-panel-enter">
              {renderDivisionPortal('league1', eliteSubTab, setEliteSubTab)}
            </div>
          )}

          {activeTab === 'league2' && (
            <div key="league2" className="animate-panel-enter">
              {renderDivisionPortal('league2', league2SubTab, setLeague2SubTab)}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div key="schedule" className="animate-panel-enter">
              {renderWeeklyScheduleBrowser()}
            </div>
          )}

          {activeTab === 'supercup' && (
            <div key="supercup" className="animate-panel-enter">
              {renderSupercupSection()}
            </div>
          )}

          {activeTab === 'rules' && (
            <div
              key="rules"
              className="rounded-3xl bg-[#060814]/90 border border-[#BFC6E5]/30 p-8 sm:p-10 space-y-8 animate-panel-enter"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                <BookOpen className="w-6 h-6 text-[#C5A6FF]" />
                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#F4F2FF]">
                  {lang === 'fa'
                    ? 'قوانین و ساختار رسمی SUPERLEAGUE INFINITY'
                    : 'SUPERLEAGUE INFINITY — OFFICIAL REGULATIONS'}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    code: '01 · TWO INDEPENDENT MATCHES PER PAIRING',
                    titleEn: 'Match 1 & Match 2 Recorded Independently',
                    titleFa: 'ثبت مستقل بازی اول و بازی دوم در هر رویارویی',
                    descEn:
                      'Each pairing consists of two separate matches (Match 1 and Match 2). Scores are never merged into an aggregate total.',
                    descFa:
                      'هر تقابل شامل دو مسابقه مجزا (Match 1 و Match 2) است که نتایج آن‌ها به صورت کاملاً مستقل ثبت و در جدول محاسبه می‌شوند.',
                  },
                  {
                    code: '02 · FORFEIT RULINGS (3-0)',
                    titleEn: '3-0 Official Forfeit Decisions',
                    titleFa: 'نتایج فنی (FORFEIT 3-0)',
                    descEn:
                      'Matches decided by official forfeit are recorded as 3-0 (FORFEIT).',
                    descFa:
                      'مسابقاتی که با رای فنی اعلام می‌شوند با نتیجه رسمی ۳-۰ (FORFEIT) ثبت می‌گردند.',
                  },
                  {
                    code: '03 · LEAGUE 1 & LEAGUE 2 SEPARATION',
                    titleEn: 'Two Distinct Competitive Divisions',
                    titleFa: 'تفکیک کامل لیگ ۱ و لیگ ۲',
                    descEn:
                      'League 1 and League 2 operate as separate divisions with official standings ranked by Points and Wins.',
                    descFa:
                      'لیگ ۱ و لیگ ۲ به صورت دو جدول کاملاً مجزا بر اساس امتیازات و تعداد برد رده‌بندی می‌شوند.',
                  },
                  {
                    code: '04 · CHAMPIONS SUPERCUP',
                    titleEn: 'The Ultimate Crown Showdown',
                    titleFa: 'دیدار ویژه سوپرکاپ قهرمانان',
                    descEn:
                      'The champions of League 1 and League 2 meet in a special Supercup match at the end of the competition.',
                    descFa:
                      'در پایان مسابقات، قهرمان‌های لیگ ۱ و لیگ ۲ در یک دیدار ویژه سوپرکاپ مقابل یکدیگر قرار می‌گیرند.',
                  },
                ].map((rule) => (
                  <div
                    key={rule.code}
                    className="p-6 rounded-2xl bg-[#050611]/90 border border-white/10 space-y-2"
                  >
                    <div dir="ltr" className="text-xs font-mono-numbers font-bold text-[#C5A6FF]">
                      {rule.code}
                    </div>
                    <h4 className="font-display font-bold text-lg text-[#F4F2FF]">
                      {lang === 'fa' ? rule.titleFa : rule.titleEn}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#BFC6E5] leading-relaxed">
                      {lang === 'fa' ? rule.descFa : rule.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div key="news" className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-panel-enter">
              {news.map((item) => (
                <div
                  key={item.id}
                  onClick={() => openArticle(item)}
                  className="rounded-2xl bg-[#060814]/90 border border-[#BFC6E5]/25 hover:border-[#C5A6FF] p-6 space-y-3 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-xs font-mono-numbers text-[#C5A6FF]">
                    <span dir="ltr">{item.referenceCode}</span>
                    <span>{lang === 'fa' ? item.publishedLabelFa : item.publishedLabelEn}</span>
                  </div>
                  <h4 className="font-display font-black text-xl text-white group-hover:text-[#C5A6FF] transition-colors">
                    {lang === 'fa' ? item.titleFa : item.titleEn}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#BFC6E5] line-clamp-2">
                    {lang === 'fa' ? item.summaryFa : item.summaryEn}
                  </p>
                  <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-[#C5A6FF]">
                    <Newspaper className="w-3.5 h-3.5" />
                    <span>{lang === 'fa' ? 'مشاهده کامل اطلاعیه' : 'Read Full Release'}</span>
                    <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Official Poster Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-3xl bg-[#050611] border border-[#C5A6FF]/50 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span
                dir="ltr"
                className="font-display font-black text-sm sm:text-base text-white tracking-wider"
              >
                {lightboxImage.title}
              </span>
              <button
                onClick={() => setLightboxImage(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 max-h-[82vh] overflow-auto flex justify-center bg-black">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-w-full h-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
