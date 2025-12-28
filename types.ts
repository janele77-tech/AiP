
export enum GameState {
  MENU,
  P1_SELECT,
  P2_SELECT,
  PLAYING,
  HOLE_COMPLETE,
  GAME_OVER,
  VICTORY
}

export type Character = {
  id: string;
  name: string;
  title: string;
  description: string;
  ability: string;
  stats: {
    power: number;
    accuracy: number;
    spin: number;
    putting: number;
  };
  color: string;
};

export type Hole = {
  id: number;
  par: number;
  distance: number;
  greenSpeed: number;
};

export type Club = {
  id: string;
  name: string;
  range: number;
  loft: number;
  enabled: boolean;
};

export interface BallState {
  position: [number, number, number];
  velocity: [number, number, number];
  isMoving: boolean;
  isInHole: boolean;
  isOutOfBounds: boolean;
  isWaterHazard: boolean;
}

export interface Player {
  character: Character | null;
  strokes: number;
  totalStrokes: number;
  ballState: BallState;
  hasFinishedHole: boolean;
}
