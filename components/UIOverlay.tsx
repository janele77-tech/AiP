
import React from 'react';
import { GameState, Character, Hole, Club, BallState, Player } from '../types';
import { CLUBS, HOLES, CHARACTERS } from '../constants';
import { Play, Swords, ShieldAlert, Award, User } from 'lucide-react';

interface UIOverlayProps {
  gameState: GameState;
  players: Player[];
  activePlayerIndex: number;
  holeIndex: number;
  ballPos: { x: number, y: number } | null;
  power: number;
  isCharging: boolean;
  selectedClub: Club;
  onSelectCharacter: (char: Character) => void;
  onStartGame: () => void;
  onEndGame: () => void;
  onChargeStart: () => void;
  onChargeEnd: (finalPower: number) => void;
  onSelectClub: (club: Club) => void;
}

const UIOverlay: React.FC<UIOverlayProps> = ({
  gameState,
  players,
  activePlayerIndex,
  holeIndex,
  ballPos,
  power,
  isCharging,
  selectedClub,
  onSelectCharacter,
  onStartGame,
  onEndGame,
  onChargeStart,
  onChargeEnd,
  onSelectClub
}) => {
  const currentHole = HOLES[holeIndex];
  const activePlayer = players[activePlayerIndex];

  if (gameState === GameState.MENU) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 z-50">
        <div className="bg-stone-900/90 p-12 text-center border-4 border-amber-600 rounded flex flex-col items-center shadow-2xl">
          <h1 className="text-7xl font-calligraphy gold-text mb-4">武林高尔夫 · 宿命之战</h1>
          <p className="text-amber-200 text-xl font-cursive mb-12 italic">“二人对弈，千岛争锋”</p>
          <button onClick={onStartGame} className="relative group px-12 py-4 text-3xl font-calligraphy text-amber-900 overflow-hidden">
            <div className="absolute inset-0 bg-amber-500 transform skew-x-12"></div>
            <span className="relative z-10 flex items-center gap-4"><Play /> 开启对局</span>
          </button>
        </div>
      </div>
    );
  }

  if (gameState === GameState.P1_SELECT || gameState === GameState.P2_SELECT) {
    const isP1 = gameState === GameState.P1_SELECT;
    return (
      <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-8 z-50">
        <h2 className="text-5xl font-calligraphy gold-text mb-12">{isP1 ? "【玩家一】请选择大侠" : "【玩家二】请选择大侠"}</h2>
        <div className="grid grid-cols-5 gap-6 max-w-7xl">
          {CHARACTERS.map((char) => (
            <div key={char.id} onClick={() => onSelectCharacter(char)} className="cursor-pointer bg-stone-800 border-2 border-amber-900/50 hover:border-amber-500 p-6 rounded transition-all transform hover:-translate-y-2 text-center">
              <div className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-amber-600 flex items-center justify-center text-3xl font-calligraphy text-amber-500">
                {char.name[0]}
              </div>
              <h3 className="text-xl font-calligraphy text-amber-400">{char.name}</h3>
              <p className="text-stone-500 text-[10px] mt-2 italic">{char.ability}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* PK Status Bar */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[600px] flex items-center justify-between bg-stone-900/90 border-2 border-amber-900/50 p-4 rounded-full shadow-2xl">
        {players.map((p, idx) => (
          <div key={idx} className={`flex items-center gap-4 px-6 py-2 rounded-full transition-all ${activePlayerIndex === idx ? 'bg-amber-600/20 ring-2 ring-amber-500' : 'opacity-60'}`}>
            <div className="w-10 h-10 rounded-full border border-amber-500 flex items-center justify-center text-amber-500 font-calligraphy">
              {p.character?.name[0] || '?'}
            </div>
            <div>
              <div className="text-[10px] text-stone-400">玩家 {idx+1}</div>
              <div className="text-lg font-calligraphy text-white">{p.character?.name}</div>
            </div>
            <div className="text-2xl font-mono text-amber-400 font-bold ml-4">{p.strokes}</div>
          </div>
        ))}
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-amber-600 text-[10px] font-cursive tracking-widest bg-black/40 px-4 rounded">
          第 {holeIndex + 1} 洞 (Par {currentHole.par})
        </div>
      </div>

      {/* Minimap (Always top right) */}
      <div className="absolute top-8 right-8 w-48 aspect-[4/3] bg-stone-900/90 border border-amber-900 p-1 rounded overflow-hidden">
        <div className="w-full h-full bg-[#1a2e1a] relative">
          <div className="absolute left-1/2 top-2 w-2 h-2 bg-red-500 rounded-full -translate-x-1/2"></div>
          {players.map((p, i) => (
            <div key={i} className="absolute w-2 h-2 rounded-full -translate-x-1/2 transition-all duration-500"
              style={{ 
                left: '50%', 
                bottom: `${(p.ballState.position[2] / currentHole.distance) * 80 + 10}%`,
                backgroundColor: i === 0 ? '#fbbf24' : '#60a5fa'
              }}></div>
          ))}
        </div>
      </div>

      {/* Projector Power Bar */}
      {ballPos && !activePlayer.ballState.isMoving && (
        <div className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-full mb-8 flex flex-col items-center" style={{ left: ballPos.x, top: ballPos.y }}>
          {isCharging && (
            <div className="w-40 h-4 bg-black/40 border border-amber-500 rounded-full overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.5)]">
               <div className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200" style={{ width: `${power}%` }}></div>
            </div>
          )}
          <div className="w-2 h-2 rounded-full bg-amber-500 mt-2"></div>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-end gap-6">
        <div className="bg-stone-900/90 p-2 rounded border border-amber-900/50 flex gap-2">
          {CLUBS.map(club => (
            <button key={club.id} onClick={() => onSelectClub(club)} className={`w-12 h-12 rounded flex flex-col items-center justify-center text-[10px] transition-all ${selectedClub.id === club.id ? 'bg-amber-600 text-white shadow-lg' : 'bg-stone-800 text-stone-400 hover:bg-stone-700'}`}>
              <span className="font-bold">{club.id}</span>
              <span>{club.range}Y</span>
            </button>
          ))}
        </div>

        <button onMouseDown={onChargeStart} onMouseUp={() => onChargeEnd(power)} disabled={activePlayer.ballState.isMoving} className={`w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center transition-all ${activePlayer.ballState.isMoving ? 'border-stone-800 bg-stone-900 opacity-50' : 'border-amber-600 bg-stone-900 hover:scale-105 active:scale-95'}`}>
          <Swords className="text-amber-500" size={32} />
          <span className="text-[10px] font-calligraphy mt-1 text-amber-600">发劲</span>
        </button>

        <button onClick={onEndGame} className="px-6 py-3 bg-red-900/50 hover:bg-red-800 border border-red-500/50 text-red-200 font-calligraphy rounded">封杆退出</button>
      </div>

      {/* Screens */}
      {gameState === GameState.VICTORY && (
        <div className="absolute inset-0 bg-black/90 z-[60] flex flex-col items-center justify-center p-8">
           <Award className="text-amber-500 mb-6" size={100} />
           <h2 className="text-7xl font-calligraphy gold-text mb-6">高下已分</h2>
           <div className="flex gap-20 text-center">
             {players.map((p, i) => (
               <div key={i}>
                 <div className="text-amber-500 text-sm">玩家 {i+1} ({p.character?.name})</div>
                 <div className="text-5xl text-white font-mono mt-2">{p.totalStrokes} 杆</div>
               </div>
             ))}
           </div>
           <button onClick={() => window.location.reload()} className="mt-12 px-12 py-4 bg-amber-600 text-amber-900 font-calligraphy text-2xl rounded">归隐再见</button>
        </div>
      )}
    </>
  );
};

export default UIOverlay;
