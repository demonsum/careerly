export type Position =
  | 'GK' | 'CB' | 'LB' | 'RB'
  | 'CDM' | 'CM' | 'CAM'
  | 'LW' | 'RW' | 'ST';

export type TransferInterval = 1 | 2 | 3 | 5;
export type TrainingFocus = 'FINISHING' | 'PLAYMAKING' | 'PHYSICAL' | 'DEFENSIVE';
export type PlayingStyle = 'ATTACKING' | 'BALANCED' | 'DEFENSIVE';
export type SeasonAmbition = 'REGULAR_STARTER' | 'BECOME_STAR' | 'WIN_TROPHIES';

export interface SeasonDecisions {
  trainingFocus: TrainingFocus;
  playingStyle: PlayingStyle;
  seasonAmbition: SeasonAmbition;
}

export interface CareerStats {
  appearances: number;
  cleanSheets: number;
  assists: number;
  goals: number;
  yellowCards: number;
  redCards: number;
  leagueTitles: number;
  championsLeagueTitles: number;
  worldCupTitles: number;
  ballonDors: number;
}