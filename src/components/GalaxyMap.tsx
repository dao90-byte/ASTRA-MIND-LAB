import { useEffect, useRef, useState } from 'react';
import { RadioGroup, Toggle } from 'radix-ui';
import {
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  Lock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  STAGE_DESCRIPTORS,
  TOTAL_STAGES,
  hasEarnedMedal,
  isStageUnlocked,
} from '../game/progression';
import { AgeGroup, AllProgress, StageNumber } from '../game/types';
import { CosmicMedalEmblem, PillarIcon } from './CosmicMedals';

const ARROW_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
const STAGES_PER_SECTOR = 16;
const TOTAL_SECTORS = Math.ceil(TOTAL_STAGES / STAGES_PER_SECTOR); // 8 exact sectors: 1-16 through 113-128

interface GalaxyMapProps {
  selectedAge: AgeGroup;
  progress: AllProgress;
  onSelectAge: (age: AgeGroup) => void;
  onSelectStage: (stage: StageNumber) => void;
  onBackTitle: () => void;
  onOpenVault: () => void;
  onToggleMute: () => void;
}

// Spacious 16-node 3-row serpentine constellation (6 + 5 + 5) per Cosmic Sector
const SECTOR_NODE_POSITIONS: Array<{ x: number; y: number }> = [
  // Row 1: 6 nodes (Left -> Right)
  { x: 9, y: 17 },
  { x: 25.4, y: 11 },
  { x: 41.8, y: 18 },
  { x: 58.2, y: 11 },
  { x: 74.6, y: 18 },
  { x: 91, y: 14 },
  // Row 2: 5 nodes (Right -> Left)
  { x: 89, y: 50 },
  { x: 69.5, y: 56 },
  { x: 50, y: 48 },
  { x: 30.5, y: 56 },
  { x: 11, y: 50 },
  // Row 3: 5 nodes (Left -> Right)
  { x: 11, y: 84 },
  { x: 30.5, y: 89 },
  { x: 50, y: 82 },
  { x: 69.5, y: 89 },
  { x: 89, y: 84 },
];

function sectorForStage(stage: number): number {
  return Math.min(
    TOTAL_SECTORS - 1,
    Math.max(0, Math.floor((stage - 1) / STAGES_PER_SECTOR))
  );
}

export function GalaxyMap({
  selectedAge,
  progress,
  onSelectAge,
  onSelectStage,
  onBackTitle,
  onOpenVault,
  onToggleMute,
}: GalaxyMapProps) {
  const ageProgress = progress[selectedAge];
  const lastArrowAtRef = useRef(0);
  const [hoveredStage, setHoveredStage] = useState<StageNumber | null>(null);
  const [activeSector, setActiveSector] = useState<number>(() =>
    sectorForStage(ageProgress.highestUnlocked)
  );
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  // Focus the sector containing the active unlocked frontier when switching age or unlocking a new sector
  useEffect(() => {
    setActiveSector(sectorForStage(ageProgress.highestUnlocked));
  }, [selectedAge, ageProgress.highestUnlocked]);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const sectorStartIdx = activeSector * STAGES_PER_SECTOR;
  const sectorDescriptors = STAGE_DESCRIPTORS.slice(
    sectorStartIdx,
    sectorStartIdx + STAGES_PER_SECTOR
  );

  return (
    <div className="relative z-10 h-full w-full flex flex-col justify-between p-3 sm:p-4 md:p-6">
      {/* Crisp Header Instruments */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackTitle}
          aria-label="Back to Title"
          className="w-11 h-11 rounded-xl cosmo-panel border border-[#22EBFF]/35 hover:border-[#22EBFF] text-[#22EBFF] flex items-center justify-center transition-all cursor-pointer cosmo-btn-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22EBFF]"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        {/* Age 7 / Age 9 Crystalline Track Switcher */}
        <RadioGroup.Root
          orientation="horizontal"
          value={String(selectedAge)}
          onValueChange={(val) => {
            if (val === '7' || val === '9') {
              onSelectAge(Number(val) as AgeGroup);
            }
          }}
          onKeyDownCapture={(e) => {
            if (ARROW_KEYS.includes(e.key)) {
              lastArrowAtRef.current = Date.now();
            }
          }}
          aria-label="Age Track Selector"
          className="flex items-center gap-1 p-1 rounded-xl cosmo-panel border border-indigo-300/25"
        >
          {([7, 9] as const).map((age) => {
            const isAge9 = age === 9;
            return (
              <RadioGroup.Item
                key={age}
                value={String(age)}
                aria-label={`Select Age ${age}`}
                onFocus={() => {
                  if (Date.now() - lastArrowAtRef.current < 250 && selectedAge !== age) {
                    onSelectAge(age);
                  }
                }}
                className={`h-9 px-4.5 rounded-lg text-sm font-extrabold tabular-nums transition-all cursor-pointer flex items-center gap-2 text-indigo-200/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22EBFF] ${
                  isAge9
                    ? 'data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#FFD23F] data-[state=checked]:to-[#FF8A3D] data-[state=checked]:text-[#050819] data-[state=checked]:shadow-[0_0_24px_oklch(0.89_0.17_84_/_0.5)]'
                    : 'data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#22EBFF] data-[state=checked]:to-[#2DF59A] data-[state=checked]:text-[#050819] data-[state=checked]:shadow-[0_0_24px_oklch(0.87_0.16_196_/_0.5)]'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" aria-hidden="true">
                  <polygon
                    points="10,2 16,6.5 16,13.5 10,18 4,13.5 4,6.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  {isAge9 && <polygon points="10,6 13,10 10,14 7,10" fill="currentColor" />}
                </svg>
                <span>{age}</span>
              </RadioGroup.Item>
            );
          })}
        </RadioGroup.Root>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenVault}
            aria-label="Open Medal Vault"
            className="h-11 px-4 rounded-xl cosmo-panel border border-[#FFD23F]/45 hover:border-[#FFD23F] text-[#FFD23F] flex items-center gap-2.5 transition-all cursor-pointer cosmo-btn-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD23F]"
          >
            <Award className="w-4.5 h-4.5" />
            <span className="tabular-nums text-sm font-extrabold text-white">
              {ageProgress.earnedMedals.length}
              <span className="text-indigo-300/50 mx-0.5">/</span>
              <span className="text-indigo-200">{TOTAL_STAGES}</span>
            </span>
          </button>
          <Toggle.Root
            pressed={progress.muted}
            onPressedChange={() => onToggleMute()}
            aria-label={progress.muted ? 'Unmute audio' : 'Mute audio'}
            className="w-11 h-11 rounded-xl cosmo-panel border border-[#22EBFF]/35 hover:border-[#22EBFF] data-[state=on]:border-[#FF4EC6] data-[state=on]:text-[#FF4EC6] text-[#22EBFF] flex items-center justify-center transition-all cursor-pointer cosmo-btn-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22EBFF]"
          >
            {progress.muted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
          </Toggle.Root>
        </div>
      </div>

      {/* Zero-Text Cosmic Sector Switcher (7 Exact Sectors: 1-14 through 85-98) */}
      <div className="flex items-center justify-center gap-2 mt-2">
        <button
          type="button"
          onClick={() => setActiveSector((s) => Math.max(0, s - 1))}
          disabled={activeSector === 0}
          aria-label="Previous Sector"
          className="w-9 h-9 shrink-0 rounded-xl cosmo-panel border border-indigo-300/30 hover:border-[#22EBFF] disabled:opacity-30 text-[#22EBFF] flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4.5 h-4.5" />
        </button>

        <div
          role="tablist"
          aria-label="Cosmic Sectors"
          className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl cosmo-panel border border-indigo-300/25"
        >
          {Array.from({ length: TOTAL_SECTORS }, (_, sectorIdx) => {
            const startStage = sectorIdx * STAGES_PER_SECTOR + 1;
            const endStage = Math.min(TOTAL_STAGES, (sectorIdx + 1) * STAGES_PER_SECTOR);
            const isSelected = activeSector === sectorIdx;
            const sectorUnlocked = ageProgress.highestUnlocked >= startStage;
            const sectorComplete = STAGE_DESCRIPTORS.slice(
              sectorIdx * STAGES_PER_SECTOR,
              endStage
            ).every((d) => hasEarnedMedal(progress, selectedAge, d.stage));

            return (
              <button
                key={sectorIdx}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Sector ${sectorIdx + 1}: ${startStage} to ${endStage}`}
                onClick={() => setActiveSector(sectorIdx)}
                className={`h-8 px-3 sm:px-3.5 rounded-lg text-xs font-extrabold tabular-nums transition-all cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22EBFF] ${
                  isSelected
                    ? sectorComplete
                      ? 'bg-[#FFD23F] text-[#050819] shadow-[0_0_18px_oklch(0.89_0.17_84_/_0.5)]'
                      : 'bg-[#22EBFF] text-[#050819] shadow-[0_0_18px_oklch(0.87_0.16_196_/_0.5)]'
                    : sectorUnlocked
                    ? 'bg-[#101846] text-indigo-100 hover:bg-[#192566] border border-indigo-300/25'
                    : 'bg-[#090D28] text-indigo-300/50 hover:text-indigo-200 border border-indigo-300/10'
                }`}
              >
                {!sectorUnlocked && <Lock className="w-3 h-3 opacity-70" />}
                <span>
                  {startStage}–{endStage}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setActiveSector((s) => Math.min(TOTAL_SECTORS - 1, s + 1))}
          disabled={activeSector === TOTAL_SECTORS - 1}
          aria-label="Next Sector"
          className="w-9 h-9 shrink-0 rounded-xl cosmo-panel border border-indigo-300/30 hover:border-[#22EBFF] disabled:opacity-30 text-[#22EBFF] flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Sharp Crystalline Refraction Constellation Map (16 Spacious Nodes per Sector) */}
      <div className="relative flex-1 flex items-center justify-center my-1 min-h-0">
        {isDesktop ? (
          <div className="relative w-full max-w-5xl h-full max-h-[min(500px,calc(100dvh-185px))]">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="auroraRainbow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22EBFF" />
                  <stop offset="30%" stopColor="#FFD23F" />
                  <stop offset="55%" stopColor="#B378FF" />
                  <stop offset="78%" stopColor="#FF4EC6" />
                  <stop offset="100%" stopColor="#2DF59A" />
                </linearGradient>
              </defs>

              <polygon
                points="50,3 95,10 98,50 95,90 50,97 5,90 2,50 5,10"
                fill="none"
                stroke="#4F5A9E"
                strokeOpacity="0.28"
                strokeWidth="0.24"
                strokeDasharray="1.2 1.8"
              />

              {sectorDescriptors.slice(0, -1).map((desc, idx) => {
                const pos = SECTOR_NODE_POSITIONS[idx];
                const next = SECTOR_NODE_POSITIONS[idx + 1];
                if (!pos || !next) return null;
                const nextStageNum = sectorDescriptors[idx + 1].stage;
                const unlocked = isStageUnlocked(progress, selectedAge, nextStageNum);
                const highlighted =
                  hoveredStage !== null && nextStageNum <= hoveredStage && unlocked;
                const isTurn = idx === 5 || idx === 10;
                const mx = isTurn ? (idx === 10 ? 3.5 : 96.5) : (pos.x + next.x) / 2;
                const my = isTurn
                  ? (pos.y + next.y) / 2
                  : (pos.y + next.y) / 2 + (idx % 2 === 0 ? -2.8 : 2.8);
                const d = `M ${pos.x} ${pos.y} L ${mx} ${my} L ${next.x} ${next.y}`;

                return (
                  <g key={desc.stage}>
                    {unlocked && (
                      <path
                        d={d}
                        fill="none"
                        stroke="url(#auroraRainbow)"
                        strokeOpacity={highlighted ? 0.48 : 0.24}
                        strokeWidth={highlighted ? '1.8' : '1.2'}
                        strokeLinejoin="miter"
                      />
                    )}
                    <path
                      d={d}
                      fill="none"
                      stroke={unlocked ? 'url(#auroraRainbow)' : '#353E75'}
                      strokeOpacity={highlighted ? 1 : unlocked ? 0.95 : 0.45}
                      strokeWidth={highlighted ? '0.68' : unlocked ? '0.45' : '0.32'}
                      strokeDasharray={unlocked ? undefined : '1 1.3'}
                      strokeLinejoin="miter"
                    />
                    {unlocked && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity={highlighted ? 0.85 : 0.45}
                        strokeWidth="0.16"
                        strokeLinejoin="miter"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {sectorDescriptors.map((desc, idx) => {
              const pos = SECTOR_NODE_POSITIONS[idx] ?? { x: 50, y: 50 };
              const unlocked = isStageUnlocked(progress, selectedAge, desc.stage);
              const earned = hasEarnedMedal(progress, selectedAge, desc.stage);
              const isCurrent =
                unlocked && !earned && desc.stage === ageProgress.highestUnlocked;

              return (
                <div
                  key={desc.stage}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5"
                >
                  <div className="relative flex items-center justify-center">
                    {unlocked && (
                      <span
                        className="absolute -inset-4 rounded-full pointer-events-none"
                        style={{
                          background: `radial-gradient(circle, ${
                            earned ? 'rgba(255,210,63,0.34)' : `${desc.accentHex}3B`
                          } 0%, transparent 68%)`,
                        }}
                        aria-hidden="true"
                      />
                    )}
                    {isCurrent && (
                      <span
                        className="absolute -inset-2.5 rounded-xl border-2 rotate-45 animate-beacon-ring pointer-events-none"
                        style={{ borderColor: desc.accentHex }}
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      disabled={!unlocked}
                      onMouseEnter={() => unlocked && setHoveredStage(desc.stage)}
                      onMouseLeave={() => setHoveredStage(null)}
                      onFocus={() => unlocked && setHoveredStage(desc.stage)}
                      onBlur={() => setHoveredStage(null)}
                      onClick={() => onSelectStage(desc.stage)}
                      aria-label={`Stage ${desc.stage}${unlocked ? '' : ' Locked'}${
                        earned ? ' Completed' : ''
                      }`}
                      style={
                        unlocked
                          ? {
                              borderColor: earned ? '#FFD23F' : desc.accentHex,
                              boxShadow: isCurrent
                                ? `0 0 38px -2px ${desc.accentHex}99, 0 14px 28px -6px rgba(0,0,0,0.92), inset 0 1px 0 rgba(255,255,255,0.28)`
                                : `0 0 24px -4px ${desc.accentHex}66, 0 12px 24px -6px rgba(0,0,0,0.88), inset 0 1px 0 rgba(255,255,255,0.2)`,
                            }
                          : undefined
                      }
                      className={`relative w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        !unlocked
                          ? 'bg-[#090D28]/92 border border-[#2C356E] text-indigo-300/45 cursor-not-allowed'
                          : earned
                          ? 'bg-[#12194A] border hover:scale-108 cursor-pointer'
                          : isCurrent
                          ? 'bg-[#15225E] border-2 hover:scale-108 cursor-pointer'
                          : 'bg-[#0F1744] border hover:scale-108 cursor-pointer'
                      }`}
                    >
                      {!unlocked && (
                        <span
                          className="absolute inset-2 border border-indigo-400/15 rotate-45 pointer-events-none"
                          aria-hidden="true"
                        />
                      )}
                      {!unlocked ? (
                        <Lock className="w-4 h-4 opacity-75" />
                      ) : earned ? (
                        <CosmicMedalEmblem
                          shape={desc.medalShape}
                          accentHex={desc.accentHex}
                          earned={true}
                          size={44}
                        />
                      ) : (
                        <PillarIcon
                          pillar={desc.pillar}
                          className="w-6 h-6"
                          color={desc.accentHex}
                        />
                      )}
                    </button>
                  </div>

                  <span
                    className={`tabular-nums text-[11px] font-extrabold tracking-tight px-2 py-0.5 rounded-md ${
                      earned
                        ? 'bg-[#211B45] text-[#FFD23F] border border-[#FFD23F]/60'
                        : unlocked
                        ? 'bg-[#0E1338] text-white border border-indigo-300/35'
                        : 'text-indigo-300/55'
                    }`}
                  >
                    {desc.stage}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 w-full max-w-xl max-h-full overflow-y-auto py-1">
            {sectorDescriptors.map((desc) => {
              const unlocked = isStageUnlocked(progress, selectedAge, desc.stage);
              const earned = hasEarnedMedal(progress, selectedAge, desc.stage);
              const isCurrent =
                unlocked && !earned && desc.stage === ageProgress.highestUnlocked;
              return (
                <button
                  key={desc.stage}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelectStage(desc.stage)}
                  aria-label={`Stage ${desc.stage}${unlocked ? '' : ' Locked'}`}
                  style={
                    unlocked
                      ? { borderColor: earned ? '#FFD23F' : desc.accentHex }
                      : undefined
                  }
                  className={`h-20 rounded-xl flex flex-col items-center justify-center gap-1 border transition-all cosmo-tile ${
                    !unlocked
                      ? 'bg-[#090D26]/92 border-[#252C5C] text-indigo-400/45 cursor-not-allowed'
                      : isCurrent
                      ? 'bg-[#141E54] cursor-pointer shadow-[0_0_24px_oklch(0.87_0.16_196_/_0.4)]'
                      : 'bg-[#0E143B] cursor-pointer'
                  }`}
                >
                  {!unlocked ? (
                    <Lock className="w-4 h-4" />
                  ) : earned ? (
                    <CosmicMedalEmblem
                      shape={desc.medalShape}
                      accentHex={desc.accentHex}
                      earned={true}
                      size={36}
                    />
                  ) : (
                    <PillarIcon
                      pillar={desc.pillar}
                      className="w-5 h-5"
                      color={desc.accentHex}
                    />
                  )}
                  <span className="tabular-nums text-[11px] font-extrabold text-white">
                    {desc.stage}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Crystalline Pillar Key */}
      <div className="flex items-center justify-center gap-8 py-1" aria-hidden="true">
        <PillarIcon pillar="system" className="w-5.5 h-5.5" color="#22EBFF" />
        <PillarIcon pillar="inhibitory" className="w-5.5 h-5.5" color="#FFD23F" />
        <PillarIcon pillar="memory" className="w-5.5 h-5.5" color="#B378FF" />
        <PillarIcon pillar="spatial3d" className="w-5.5 h-5.5" color="#FF4EC6" />
        <PillarIcon pillar="sandbox" className="w-5.5 h-5.5" color="#2DF59A" />
      </div>
    </div>
  );
}
