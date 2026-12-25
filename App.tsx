import React, { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { CourtyardCanvas } from "./components/CourtyardCanvas";
import { Layout } from "./components/Layout";
import { StartStage } from "./components/StartStage";
import { RoundIntroStage } from "./components/RoundIntroStage";
import { DrawingStage } from "./components/DrawingStage";
import { IntermediateResultsStage } from "./components/IntermediateResultsStage";
import { FinalBlessingStage } from "./components/FinalBlessingStage";
import { ResultsStage } from "./components/ResultsStage";
import { ConfigDrawer } from "./components/ConfigDrawer";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { ConfirmResetModal } from "./components/ConfirmResetModal";
import { AppStage, ScenePhase, Winner } from "./types";
import {
  PRIZES,
  MEMBER_LIST,
  STORAGE_KEY,
  CUSTOM_MEMBERS_KEY,
} from "./constants";
import { shuffleArray } from "./utils/lottery";
import { audioEngine } from "./utils/audio";
import { downloadResultsTxt } from "./utils/resultsExport";

interface SavedState {
  stage: AppStage;
  remainingMembers: string[];
  winners: Winner[];
  currentPrizeIndex: number;
  lastBatchWinners: string[];
  drawnBatches?: Record<number, string[]>;
}

function deriveBatchesFromWinners(winners: Winner[]): Record<number, string[]> {
  const map: Record<number, string[]> = {};
  for (const w of winners) {
    const idx = PRIZES.findIndex((p) => p.id === w.prizeId);
    if (idx < 0) continue;
    if (!map[idx]) map[idx] = [];
    map[idx].push(w.name);
  }
  return map;
}

function loadInitialMembers(): string[] {
  try {
    const raw = localStorage.getItem(CUSTOM_MEMBERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter((x): x is string => typeof x === "string" && x.trim().length > 0);
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return MEMBER_LIST;
}

const App: React.FC = () => {
  const [members, setMembers] = useState<string[]>(() => loadInitialMembers());
  const [stage, setStage] = useState<AppStage>(AppStage.START);
  const [remainingMembers, setRemainingMembers] = useState<string[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [currentPrizeIndex, setCurrentPrizeIndex] = useState(0);
  const [hasSavedSession, setHasSavedSession] = useState(false);
  const [lastBatchWinners, setLastBatchWinners] = useState<string[]>([]);
  const [drawnBatches, setDrawnBatches] = useState<Record<number, string[]>>({});
  const [reviewingPrizeIndex, setReviewingPrizeIndex] = useState<number | null>(null);

  // 3D choreography states
  const [isOpeningGate, setIsOpeningGate] = useState(false);
  const [drawStatus, setDrawStatus] = useState<"idle" | "charging" | "flying">("idle");
  const [drawToken, setDrawToken] = useState(0);
  const [flyingWinners, setFlyingWinners] = useState<string[]>([]);
  const [flyingCandidates, setFlyingCandidates] = useState<string[]>([]);

  // Global UI states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [configOpen, setConfigOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    | null
    | { type: "reset" }
    | { type: "replace_members"; nextMembers: string[]; resetCustomKey?: boolean }
  >(null);

  const chargeTimerRef = useRef<number | null>(null);
  const gateFallbackTimerRef = useRef<number | null>(null);
  const drawFallbackTimerRef = useRef<number | null>(null);
  const pendingDrawRef = useRef<string[] | null>(null);
  const lastLockSoundRef = useRef(0);

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) setHasSavedSession(true);
  }, []);

  useEffect(() => {
    audioEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHistoryOpen(false);
        setConfigOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const clearTimers = () => {
    if (chargeTimerRef.current) window.clearTimeout(chargeTimerRef.current);
    if (gateFallbackTimerRef.current) window.clearTimeout(gateFallbackTimerRef.current);
    if (drawFallbackTimerRef.current) window.clearTimeout(drawFallbackTimerRef.current);
    chargeTimerRef.current = null;
    gateFallbackTimerRef.current = null;
    drawFallbackTimerRef.current = null;
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const saveProgress = useCallback(
    (
      newStage: AppStage,
      newRemaining: string[],
      newWinners: Winner[],
      newPrizeIndex: number,
      newLastBatchWinners: string[],
      newDrawnBatches: Record<number, string[]>,
    ) => {
      try {
        const stateToSave: SavedState = {
          stage: newStage,
          remainingMembers: newRemaining,
          winners: newWinners,
          currentPrizeIndex: newPrizeIndex,
          lastBatchWinners: newLastBatchWinners,
          drawnBatches: newDrawnBatches,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
      } catch {
        // Ignore quota failures
      }
    },
    [],
  );

  const finalizeOpeningGate = useCallback(() => {
    if (gateFallbackTimerRef.current) {
      window.clearTimeout(gateFallbackTimerRef.current);
      gateFallbackTimerRef.current = null;
    }
    setIsOpeningGate(false);
    setStage(AppStage.ROUND_INTRO);
  }, []);

  const startLottery = useCallback(() => {
    clearTimers();
    const shuffled = shuffleArray(members);
    setRemainingMembers(shuffled);
    setWinners([]);
    setLastBatchWinners([]);
    setDrawnBatches({});
    setReviewingPrizeIndex(null);
    setCurrentPrizeIndex(0);
    setDrawStatus("idle");
    setFlyingWinners([]);
    setFlyingCandidates([]);
    setHasSavedSession(true);
    saveProgress(AppStage.ROUND_INTRO, shuffled, [], 0, [], {});

    audioEngine.playGateOpen();
    setIsOpeningGate(true);

    // Fallback ensures smooth progression even in very slow/software WebGL environments
    gateFallbackTimerRef.current = window.setTimeout(() => {
      finalizeOpeningGate();
    }, 3900);
  }, [members, saveProgress, finalizeOpeningGate]);

  const handleResume = useCallback(() => {
    clearTimers();
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (!savedData) return;
      const parsed: SavedState = JSON.parse(savedData);
      const loadedWinners = parsed.winners || [];
      const loadedBatches =
        parsed.drawnBatches && Object.keys(parsed.drawnBatches).length > 0
          ? parsed.drawnBatches
          : deriveBatchesFromWinners(loadedWinners);
      setRemainingMembers(parsed.remainingMembers || []);
      setWinners(loadedWinners);
      setDrawnBatches(loadedBatches);
      setReviewingPrizeIndex(null);
      setCurrentPrizeIndex(
        Math.max(0, Math.min(PRIZES.length - 1, parsed.currentPrizeIndex || 0)),
      );
      setLastBatchWinners(parsed.lastBatchWinners || []);
      setDrawStatus("idle");
      setIsOpeningGate(false);
      setStage(parsed.stage || AppStage.ROUND_INTRO);
      audioEngine.playCameraSweep();
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      setHasSavedSession(false);
    }
  }, []);

  const commitDrawWinners = useCallback(
    (roundWinners: string[]) => {
      if (drawFallbackTimerRef.current) {
        window.clearTimeout(drawFallbackTimerRef.current);
        drawFallbackTimerRef.current = null;
      }
      pendingDrawRef.current = null;
      if (roundWinners.length === 0) {
        setDrawStatus("idle");
        return;
      }

      const currentPrize = PRIZES[currentPrizeIndex];
      const newWinnersList: Winner[] = roundWinners.map((name) => ({
        name,
        prizeName: currentPrize.name,
        prizeId: currentPrize.id,
      }));

      const updatedWinners = [...winners, ...newWinnersList];
      const updatedBatches: Record<number, string[]> = {
        ...drawnBatches,
        [currentPrizeIndex]: [...roundWinners],
      };
      const winnerSet = new Set(roundWinners);
      const updatedRemaining = remainingMembers.filter((m) => !winnerSet.has(m));

      setWinners(updatedWinners);
      setDrawnBatches(updatedBatches);
      setRemainingMembers(updatedRemaining);
      setLastBatchWinners(roundWinners);
      setReviewingPrizeIndex(null);
      setDrawStatus("idle");
      setStage(AppStage.INTERMEDIATE_RESULTS);
      audioEngine.playFinaleChord();

      saveProgress(
        AppStage.INTERMEDIATE_RESULTS,
        updatedRemaining,
        updatedWinners,
        currentPrizeIndex,
        roundWinners,
        updatedBatches,
      );
    },
    [currentPrizeIndex, winners, drawnBatches, remainingMembers, saveProgress],
  );

  const handleStartDraw = useCallback(() => {
    if (drawStatus !== "idle") return;
    const currentPrize = PRIZES[currentPrizeIndex];
    const count = Math.min(currentPrize.count, remainingMembers.length);
    if (count === 0) return;

    const batchWinners = remainingMembers.slice(0, count);
    const candidatePool = shuffleArray(remainingMembers.slice(0, Math.max(count, 24)));
    pendingDrawRef.current = batchWinners;

    audioEngine.playDrawBurst();
    setDrawStatus("charging");

    chargeTimerRef.current = window.setTimeout(() => {
      setFlyingWinners(batchWinners);
      setFlyingCandidates(candidatePool);
      setDrawToken((t) => t + 1);
      setDrawStatus("flying");

      // Safe fallback duration in case software WebGL throttles frames
      const maxDurationMs = Math.max(3600, batchWinners.length * 110 + 2400);
      drawFallbackTimerRef.current = window.setTimeout(() => {
        if (pendingDrawRef.current) {
          commitDrawWinners(pendingDrawRef.current);
        }
      }, maxDurationMs);
    }, 820);
  }, [drawStatus, currentPrizeIndex, remainingMembers, commitDrawWinners]);

  const handleDrawAnimationComplete = useCallback(() => {
    if (pendingDrawRef.current) {
      window.setTimeout(() => {
        if (pendingDrawRef.current) {
          commitDrawWinners(pendingDrawRef.current);
        }
      }, 450);
    }
  }, [commitDrawWinners]);

  const handleCardLock = useCallback((idx: number) => {
    const now = performance.now();
    if (now - lastLockSoundRef.current > 75) {
      lastLockSoundRef.current = now;
      audioEngine.playCardLock(idx);
    }
  }, []);

  const goToNextStep = useCallback(() => {
    clearTimers();
    const isLastPrize = currentPrizeIndex === PRIZES.length - 1;

    if (isLastPrize) {
      audioEngine.playFinaleChord();
      setStage(AppStage.FINAL_BLESSING);
      saveProgress(
        AppStage.FINAL_BLESSING,
        remainingMembers,
        winners,
        currentPrizeIndex,
        [],
        drawnBatches,
      );
      return;
    }

    const nextIndex = currentPrizeIndex + 1;
    const nextPrize = PRIZES[nextIndex];
    const currentPrizeObj = PRIZES[currentPrizeIndex];

    audioEngine.playCameraSweep();
    setReviewingPrizeIndex(null);
    setCurrentPrizeIndex(nextIndex);
    setDrawStatus("idle");
    setFlyingWinners([]);

    if (nextPrize.round !== currentPrizeObj.round) {
      setStage(AppStage.ROUND_INTRO);
      saveProgress(
        AppStage.ROUND_INTRO,
        remainingMembers,
        winners,
        nextIndex,
        [],
        drawnBatches,
      );
    } else {
      setStage(AppStage.DRAWING);
      saveProgress(
        AppStage.DRAWING,
        remainingMembers,
        winners,
        nextIndex,
        [],
        drawnBatches,
      );
    }
  }, [currentPrizeIndex, remainingMembers, winners, drawnBatches, saveProgress]);

  const applyMembersAndReset = useCallback(
    (nextMembers: string[], resetCustomKey = false) => {
      setMembers(nextMembers);
      try {
        if (resetCustomKey) {
          localStorage.removeItem(CUSTOM_MEMBERS_KEY);
        } else {
          localStorage.setItem(CUSTOM_MEMBERS_KEY, JSON.stringify(nextMembers));
        }
      } catch {
        // Ignore storage error
      }
      clearTimers();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage error
      }
      setHasSavedSession(false);
      setRemainingMembers(shuffleArray(nextMembers));
      setWinners([]);
      setDrawnBatches({});
      setReviewingPrizeIndex(null);
      setHistoryOpen(false);
      setConfigOpen(false);
      setLastBatchWinners([]);
      setCurrentPrizeIndex(0);
      setDrawStatus("idle");
      setIsOpeningGate(false);
      setStage(AppStage.START);
    },
    [],
  );

  const executeConfirmedReset = useCallback(() => {
    if (!confirmAction) return;
    if (confirmAction.type === "reset") {
      clearTimers();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage error
      }
      setHasSavedSession(false);
      setIsOpeningGate(false);
      setDrawStatus("idle");
      setFlyingWinners([]);
      setFlyingCandidates([]);
      setWinners([]);
      setLastBatchWinners([]);
      setDrawnBatches({});
      setReviewingPrizeIndex(null);
      setHistoryOpen(false);
      setConfigOpen(false);
      setCurrentPrizeIndex(0);
      setStage(AppStage.START);
    } else {
      applyMembersAndReset(confirmAction.nextMembers, confirmAction.resetCustomKey);
    }
    setConfirmAction(null);
  }, [confirmAction, applyMembersAndReset]);

  const handleRequestReset = useCallback(() => {
    setConfirmAction({ type: "reset" });
  }, []);

  const handleSaveMembers = useCallback(
    (nextMembers: string[]) => {
      if (hasSavedSession || winners.length > 0) {
        setConfirmAction({ type: "replace_members", nextMembers });
      } else {
        applyMembersAndReset(nextMembers, false);
      }
    },
    [hasSavedSession, winners.length, applyMembersAndReset],
  );

  const handleResetDefaultMembers = useCallback(() => {
    if (hasSavedSession || winners.length > 0) {
      setConfirmAction({
        type: "replace_members",
        nextMembers: MEMBER_LIST,
        resetCustomKey: true,
      });
    } else {
      applyMembersAndReset(MEMBER_LIST, true);
    }
  }, [hasSavedSession, winners.length, applyMembersAndReset]);

  const currentPrize = PRIZES[currentPrizeIndex];
  const isLastPrize = currentPrizeIndex === PRIZES.length - 1;
  const nextPrizeObj = !isLastPrize ? PRIZES[currentPrizeIndex + 1] : null;
  const isNextNewRound = Boolean(nextPrizeObj && nextPrizeObj.round !== currentPrize.round);

  const drawnIndices = useMemo(
    () =>
      Object.keys(drawnBatches)
        .map(Number)
        .filter((idx) => (drawnBatches[idx]?.length || 0) > 0)
        .sort((a, b) => a - b),
    [drawnBatches],
  );

  const isReviewing = reviewingPrizeIndex !== null && (drawnBatches[reviewingPrizeIndex]?.length || 0) > 0;
  const activeReviewPos = isReviewing ? drawnIndices.indexOf(reviewingPrizeIndex!) : -1;
  const reviewPrize = isReviewing ? PRIZES[reviewingPrizeIndex!] : currentPrize;
  const reviewWinners = isReviewing ? drawnBatches[reviewingPrizeIndex!] : [];

  const handleOpenReplay = useCallback((idx: number) => {
    if ((drawnBatches[idx]?.length || 0) === 0) return;
    setHistoryOpen(false);
    setReviewingPrizeIndex(idx);
    audioEngine.playCameraSweep();
  }, [drawnBatches]);

  const handleExitReview = useCallback(() => {
    setReviewingPrizeIndex(null);
    audioEngine.playCameraSweep();
  }, []);

  const handleExportResults = useCallback(() => downloadResultsTxt(winners), [winners]);

  // Map AppStage + local animation/review state -> 3D scene choreography phase
  const scenePhase: ScenePhase = useMemo(() => {
    if (isReviewing) return "draw_settled";
    if (isOpeningGate) return "gate_opening";
    if (stage === AppStage.START) return "gate_closed";
    if (stage === AppStage.ROUND_INTRO) return "round_overview";
    if (stage === AppStage.DRAWING) {
      if (drawStatus === "charging") return "draw_charging";
      if (drawStatus === "flying") return "draw_flying";
      return "stage_idle";
    }
    if (stage === AppStage.INTERMEDIATE_RESULTS) return "draw_settled";
    if (stage === AppStage.FINAL_BLESSING) return "finale";
    return "results_overview";
  }, [isReviewing, isOpeningGate, stage, drawStatus]);

  const sceneState = useMemo(
    () => ({
      phase: scenePhase,
      prizeIndex: isReviewing ? reviewingPrizeIndex! : currentPrizeIndex,
      drawToken,
      candidates: flyingCandidates,
      winners: isReviewing
        ? reviewWinners
        : stage === AppStage.INTERMEDIATE_RESULTS
          ? lastBatchWinners
          : flyingWinners,
    }),
    [
      scenePhase,
      isReviewing,
      reviewingPrizeIndex,
      reviewWinners,
      currentPrizeIndex,
      drawToken,
      flyingCandidates,
      flyingWinners,
      stage,
      lastBatchWinners,
    ],
  );

  const sceneCallbacks = useMemo(
    () => ({
      onGateOpened: () => {
        if (isOpeningGate) finalizeOpeningGate();
      },
      onCardLock: handleCardLock,
      onDrawAnimationComplete: handleDrawAnimationComplete,
    }),
    [isOpeningGate, finalizeOpeningGate, handleCardLock, handleDrawAnimationComplete],
  );

  const headerRight = (
    <>
      {isReviewing ? (
        <span className="text-[#ffd985]">
          回看 · 第 {reviewPrize.round} 轮 · {reviewPrize.stageName}
        </span>
      ) : (
        stage !== AppStage.START &&
        !isOpeningGate && (
          <>
            <span>
              第 {currentPrize.round} 轮 · {currentPrize.stageName}
            </span>
            <span aria-hidden="true">·</span>
            <span>余 {remainingMembers.length} 人</span>
          </>
        )
      )}
    </>
  );

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#241219]">
      {/* Persistent full-viewport 3D Oriental courtyard scene */}
      <CourtyardCanvas sceneState={sceneState} callbacks={sceneCallbacks} />

      {/* Semantic UI overlay: NO persistent bottom dock text, top-right icons, edge-hover history trigger */}
      <Layout
        headerRight={headerRight}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenConfig={() => setConfigOpen(true)}
        onOpenHistory={() => setHistoryOpen(true)}
        activePrizeIndex={isReviewing ? reviewingPrizeIndex! : currentPrizeIndex}
        showHistoryTrigger={!isOpeningGate && winners.length > 0}
        showProgress={
          !isReviewing &&
          (stage === AppStage.ROUND_INTRO ||
            stage === AppStage.DRAWING ||
            stage === AppStage.INTERMEDIATE_RESULTS)
        }
      >
        {isOpeningGate && (
          <div className="flex flex-col items-center justify-end h-full pb-10 gap-3 pointer-events-auto">
            <p className="text-sm md:text-base tracking-[0.28em] text-[#f4dca2] font-serif hero-title-shadow pointer-events-none">
              祥门启瑞 · 灵羊入庭
            </p>
            <button
              type="button"
              onClick={finalizeOpeningGate}
              className="px-4 py-1.5 text-xs text-[#f4dca2]/85 hover:text-white transition-colors cursor-pointer rounded-full"
            >
              跳过开场
            </button>
          </div>
        )}

        {isReviewing && (
          <IntermediateResultsStage
            prize={reviewPrize}
            winners={reviewWinners}
            reviewMode
            onExitReview={handleExitReview}
            hasPrevReviewed={activeReviewPos > 0}
            hasNextReviewed={activeReviewPos >= 0 && activeReviewPos < drawnIndices.length - 1}
            onPrevReviewed={() => {
              if (activeReviewPos > 0) handleOpenReplay(drawnIndices[activeReviewPos - 1]);
            }}
            onNextReviewed={() => {
              if (activeReviewPos >= 0 && activeReviewPos < drawnIndices.length - 1) {
                handleOpenReplay(drawnIndices[activeReviewPos + 1]);
              }
            }}
          />
        )}

        {!isReviewing && !isOpeningGate && stage === AppStage.START && (
          <StartStage
            hasSavedSession={hasSavedSession}
            onStart={startLottery}
            onResume={handleResume}
            onRequestReset={handleRequestReset}
          />
        )}

        {!isReviewing && !isOpeningGate && stage === AppStage.ROUND_INTRO && (
          <RoundIntroStage
            round={currentPrize.round}
            stageName={currentPrize.stageName}
            prizeName={currentPrize.name}
            onContinue={() => {
              audioEngine.playCameraSweep();
              setStage(AppStage.DRAWING);
              saveProgress(
                AppStage.DRAWING,
                remainingMembers,
                winners,
                currentPrizeIndex,
                [],
                drawnBatches,
              );
            }}
          />
        )}

        {!isReviewing && !isOpeningGate && stage === AppStage.DRAWING && (
          <DrawingStage
            key={currentPrize.id}
            currentPrize={currentPrize}
            remainingCount={remainingMembers.length}
            status={drawStatus}
            onStartDraw={handleStartDraw}
          />
        )}

        {!isReviewing && !isOpeningGate && stage === AppStage.INTERMEDIATE_RESULTS && (
          <IntermediateResultsStage
            prize={currentPrize}
            winners={lastBatchWinners}
            onNext={goToNextStep}
            isLast={isLastPrize}
            isNextNewRound={isNextNewRound}
            nextStageName={nextPrizeObj?.stageName}
          />
        )}

        {!isReviewing && !isOpeningGate && stage === AppStage.FINAL_BLESSING && (
          <FinalBlessingStage
            totalWinners={winners.length}
            onReview={() => setStage(AppStage.RESULTS)}
            onExport={handleExportResults}
          />
        )}

        {!isReviewing && !isOpeningGate && stage === AppStage.RESULTS && (
          <ResultsStage
            winners={winners}
            onReplayGroup={handleOpenReplay}
            onExport={handleExportResults}
          />
        )}
      </Layout>

      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        drawnBatches={drawnBatches}
        reviewingPrizeIndex={reviewingPrizeIndex}
        onSelectPrizeReplay={handleOpenReplay}
        onOpenOverview={() => {
          setReviewingPrizeIndex(null);
          setStage(AppStage.RESULTS);
        }}
        totalWinners={winners.length}
      />

      <ConfigDrawer
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        currentMembers={members}
        hasSavedSession={hasSavedSession || winners.length > 0}
        onSaveMembers={handleSaveMembers}
        onResetDefaultMembers={handleResetDefaultMembers}
        onRequestReset={handleRequestReset}
      />

      <ConfirmResetModal
        open={confirmAction !== null}
        title={
          confirmAction?.type === "replace_members"
            ? "确认更换名单并重置？"
            : "确认重置抽奖？"
        }
        description={
          confirmAction?.type === "replace_members"
            ? "当前已有保存的抽奖进度，更换或恢复名单将清空已抽结果并重新开始，此操作无法撤销。"
            : "重置后将清空当前已保存的全部抽奖进度与获奖名单，此操作无法撤销。"
        }
        confirmLabel={
          confirmAction?.type === "replace_members" ? "确认更换并重置" : "确认重置"
        }
        onCancel={() => setConfirmAction(null)}
        onConfirm={executeConfirmedReset}
      />
    </div>
  );
};

export default App;
