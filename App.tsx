
import React, { useState, useCallback, useRef } from 'react';
import { GameState, Character, BallState, Club, Player } from './types';
import { CHARACTERS, HOLES, CLUBS } from './constants';
import GameScene from './components/GameScene';
import UIOverlay from './components/UIOverlay';

const INITIAL_BALL_STATE: BallState = {
  position: [0, 0, 0],
  velocity: [0, 0, 0],
  isMoving: false,
  isInHole: false,
  isOutOfBounds: false,
  isWaterHazard: false
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [players, setPlayers] = useState<Player[]>([
    { character: null, strokes: 0, totalStrokes: 0, ballState: { ...INITIAL_BALL_STATE }, hasFinishedHole: false },
    { character: null, strokes: 0, totalStrokes: 0, ballState: { ...INITIAL_BALL_STATE }, hasFinishedHole: false }
  ]);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);
  const [holeIndex, setHoleIndex] = useState(0);
  const [selectedClub, setSelectedClub] = useState<Club>(CLUBS[0]);
  const [ballScreenPos, setBallScreenPos] = useState<{ x: number, y: number } | null>(null);
  const [power, setPower] = useState(0);
  const [isCharging, setIsCharging] = useState(false);
  
  const chargeInterval = useRef<number | null>(null);

  const startCharging = useCallback(() => {
    const activePlayer = players[activePlayerIndex];
    if (activePlayer.ballState.isMoving || activePlayer.hasFinishedHole) return;
    setIsCharging(true);
    setPower(0);
    let direction = 1;
    chargeInterval.current = window.setInterval(() => {
      setPower(p => {
        if (p >= 100) direction = -1;
        if (p <= 0) direction = 1;
        return p + (2.5 * direction);
      });
    }, 20);
  }, [players, activePlayerIndex]);

  const endCharging = useCallback((finalPower: number) => {
    if (!isCharging) return;
    setIsCharging(false);
    if (chargeInterval.current) window.clearInterval(chargeInterval.current);

    const activePlayer = players[activePlayerIndex];
    if (activePlayer.character) {
      const p = finalPower / 100;
      const characterPower = activePlayer.character.stats.power;
      const impulse = p * selectedClub.range * 0.012 * characterPower;
      const rad = selectedClub.loft * Math.PI / 180;
      
      const newVelocity: [number, number, number] = [
        (Math.random() - 0.5) * 0.05 * impulse,
        Math.sin(rad) * impulse * 1.5,
        Math.cos(rad) * impulse
      ];

      setPlayers(prev => {
        const next = [...prev];
        next[activePlayerIndex].ballState = {
          ...next[activePlayerIndex].ballState,
          isMoving: true,
          velocity: newVelocity
        };
        next[activePlayerIndex].strokes += 1;
        return next;
      });
    }
  }, [isCharging, players, activePlayerIndex, selectedClub]);

  const handleBallStopped = useCallback(() => {
    const p = players[activePlayerIndex];
    if (p.ballState.isInHole) {
      setPlayers(prev => {
        const next = [...prev];
        next[activePlayerIndex].hasFinishedHole = true;
        return next;
      });
    }

    // Switch turns
    const nextIdx = (activePlayerIndex + 1) % 2;
    if (!players[nextIdx].hasFinishedHole) {
      setActivePlayerIndex(nextIdx);
    } else if (players[activePlayerIndex].hasFinishedHole) {
      // Both finished
      checkHoleCompletion();
    }
  }, [players, activePlayerIndex]);

  const checkHoleCompletion = () => {
    const allFinished = players.every(p => p.hasFinishedHole);
    if (allFinished) {
      if (holeIndex < HOLES.length - 1) {
        setGameState(GameState.HOLE_COMPLETE);
      } else {
        setGameState(GameState.VICTORY);
      }
    }
  };

  const handleSelectCharacter = (char: Character) => {
    if (gameState === GameState.P1_SELECT) {
      setPlayers(prev => {
        const next = [...prev];
        next[0].character = char;
        return next;
      });
      setGameState(GameState.P2_SELECT);
    } else {
      setPlayers(prev => {
        const next = [...prev];
        next[1].character = char;
        return next;
      });
      setGameState(GameState.PLAYING);
    }
  };

  const nextHole = () => {
    setPlayers(prev => prev.map(p => ({
      ...p,
      totalStrokes: p.totalStrokes + p.strokes,
      strokes: 0,
      ballState: { ...INITIAL_BALL_STATE },
      hasFinishedHole: false
    })));
    setHoleIndex(prev => prev + 1);
    setActivePlayerIndex(0);
    setGameState(GameState.PLAYING);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-stone-950 select-none">
      {players[activePlayerIndex].character && (
        <GameScene 
          ballState={players[activePlayerIndex].ballState}
          setBallState={(val) => {
            const newVal = typeof val === 'function' ? val(players[activePlayerIndex].ballState) : val;
            setPlayers(prev => {
              const next = [...prev];
              next[activePlayerIndex].ballState = newVal;
              return next;
            });
          }}
          hole={HOLES[holeIndex]}
          character={players[activePlayerIndex].character!}
          onBallStopped={handleBallStopped}
          updateScreenPos={setBallScreenPos}
        />
      )}

      <UIOverlay 
        gameState={gameState}
        players={players}
        activePlayerIndex={activePlayerIndex}
        holeIndex={holeIndex}
        ballPos={ballScreenPos}
        power={power}
        isCharging={isCharging}
        selectedClub={selectedClub}
        onSelectCharacter={handleSelectCharacter}
        onStartGame={() => setGameState(GameState.P1_SELECT)}
        onEndGame={() => setGameState(GameState.MENU)}
        onChargeStart={startCharging}
        onChargeEnd={endCharging}
        onSelectClub={setSelectedClub}
      />

      {gameState === GameState.HOLE_COMPLETE && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-[70]">
          <h2 className="text-5xl font-calligraphy gold-text mb-8">此洞已收</h2>
          <div className="flex gap-12 mb-12">
            {players.map((p, i) => (
              <div key={i} className="text-center">
                <div className="text-stone-400">玩家 {i+1}</div>
                <div className="text-4xl text-white">{p.strokes} 杆</div>
              </div>
            ))}
          </div>
          <button onClick={nextHole} className="px-12 py-4 bg-green-600 text-white font-calligraphy text-2xl rounded">前往下一洞</button>
        </div>
      )}
    </div>
  );
};

export default App;
