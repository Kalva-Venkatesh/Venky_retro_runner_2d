/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { GameHUD } from './components/GameHUD';
import { TitleScreen } from './components/TitleScreen';
import { PauseModal } from './components/PauseModal';
import { VictoryModal } from './components/VictoryModal';
import { GameOverModal } from './components/GameOverModal';
import { TouchControls } from './components/TouchControls';
import { GameEngine } from './game/engine';
import { GameScreen, GameStats } from './types/game';
import { soundManager } from './audio/soundManager';
import { LEVELS } from './game/levels';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(soundManager.getMuted());
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [showTouchControls, setShowTouchControls] = useState<boolean>(true);

  // Engine instance
  const engineRef = useRef<GameEngine | null>(null);

  // Active HUD state (synchronized from engine)
  const [stats, setStats] = useState<GameStats>({
    score: 0,
    coins: 0,
    gems: 0,
    enemiesStomped: 0,
    wavesDone: 0,
    timeSeconds: 0,
    stageStars: 3,
  });

  const [hudData, setHudData] = useState({
    hp: 3,
    maxHp: 3,
    hasShield: false,
    hasMagnet: false,
    magnetTimer: 0,
    hasSpeed: false,
    speedTimer: 0,
    stageTitle: 'Stage 1: Emerald Haven',
  });

  // Detect touch device
  useEffect(() => {
    const checkTouch = () => {
      return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches
      );
    };
    setIsTouchDevice(checkTouch());
  }, []);

  // Sync HUD on stats update
  const handleStatsUpdate = useCallback((newStats: GameStats) => {
    setStats(newStats);
    if (engineRef.current) {
      setHudData(engineRef.current.getPlayerHUD());
    }
  }, []);

  // Global Escape key for Pause / Resume
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (screen === 'PLAYING') {
          if (engineRef.current) engineRef.current.pause();
          setScreen('PAUSED');
        } else if (screen === 'PAUSED') {
          if (engineRef.current) engineRef.current.resume();
          setScreen('PLAYING');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen]);

  // Handle stage start
  const handleStartGame = (stageIndex: number) => {
    setSelectedStage(stageIndex);
    setScreen('PLAYING');
    if (engineRef.current) {
      engineRef.current.loadStage(stageIndex);
      engineRef.current.start();
      setHudData(engineRef.current.getPlayerHUD());
    }
  };

  const handlePause = () => {
    if (engineRef.current) {
      engineRef.current.pause();
    }
    setScreen('PAUSED');
  };

  const handleResume = () => {
    if (engineRef.current) {
      engineRef.current.resume();
    }
    setScreen('PLAYING');
  };

  const handleRestart = () => {
    if (engineRef.current) {
      engineRef.current.restartStage();
    }
    setScreen('PLAYING');
  };

  const handleNextStage = () => {
    const nextIdx = (selectedStage + 1) % LEVELS.length;
    setSelectedStage(nextIdx);
    if (engineRef.current) {
      engineRef.current.nextStage();
    }
    setScreen('PLAYING');
  };

  const handleReturnToTitle = () => {
    if (engineRef.current) {
      engineRef.current.stop();
    }
    setScreen('TITLE');
  };

  const handleVictory = useCallback((finalStats: GameStats) => {
    setStats(finalStats);
    setScreen('VICTORY');
  }, []);

  const handleGameOver = useCallback(() => {
    setScreen('GAME_OVER');
  }, []);

  const handleTouchInput = (
    action: 'left' | 'right' | 'jump' | 'crouch' | 'run' | 'wave',
    isPressed: boolean
  ) => {
    if (engineRef.current) {
      engineRef.current.handleTouchInput(action, isPressed);
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 font-sans select-none">
      {/* 2D Platformer Canvas */}
      <GameCanvas
        onEngineReady={(engine) => {
          engineRef.current = engine;
          engine.loadStage(selectedStage);
        }}
        onStatsUpdate={handleStatsUpdate}
        onVictory={handleVictory}
        onGameOver={handleGameOver}
      />

      {/* Title Screen */}
      {screen === 'TITLE' && (
        <TitleScreen
          selectedStage={selectedStage}
          onSelectStage={setSelectedStage}
          onStart={handleStartGame}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(soundManager.getMuted())}
        />
      )}

      {/* Active Game HUD (During Playing or Paused) */}
      {(screen === 'PLAYING' || screen === 'PAUSED') && (
        <GameHUD
          stats={stats}
          hp={hudData.hp}
          maxHp={hudData.maxHp}
          hasShield={hudData.hasShield}
          hasMagnet={hudData.hasMagnet}
          magnetTimer={hudData.magnetTimer}
          hasSpeed={hudData.hasSpeed}
          speedTimer={hudData.speedTimer}
          stageTitle={hudData.stageTitle}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(soundManager.getMuted())}
          onPause={handlePause}
        />
      )}

      {/* On-Screen Touch Controls (shown on touch devices or always available during play) */}
      {screen === 'PLAYING' && showTouchControls && (
        <TouchControls onInput={handleTouchInput} />
      )}

      {/* Pause Modal */}
      {screen === 'PAUSED' && (
        <PauseModal
          onResume={handleResume}
          onRestart={handleRestart}
          onMainMenu={handleReturnToTitle}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(soundManager.getMuted())}
        />
      )}

      {/* Victory Modal */}
      {screen === 'VICTORY' && (
        <VictoryModal
          stats={stats}
          hasNextStage={selectedStage < LEVELS.length - 1}
          onNextStage={handleNextStage}
          onRestart={handleRestart}
          onMainMenu={handleReturnToTitle}
        />
      )}

      {/* Game Over Modal */}
      {screen === 'GAME_OVER' && (
        <GameOverModal
          stats={stats}
          onRetry={handleRestart}
          onMainMenu={handleReturnToTitle}
        />
      )}
    </div>
  );
}
