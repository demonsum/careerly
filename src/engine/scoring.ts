import { SCORING_COEFFICIENTS } from '@/config/scoring';
import { CareerStats, Position } from '@/types/game';

export interface ScoreBreakdown {
  appearancesPoints: number;
  cleanSheetsPoints: number;
  assistsPoints: number;
  goalsPoints: number;
  yellowCardsPoints: number;
  redCardsPoints: number;
  leagueTitlesPoints: number;
  championsLeagueTitlesPoints: number;
  worldCupTitlesPoints: number;
  ballonDorsPoints: number;
  totalScore: number;
}

export function calculateCareerScore(
  stats: CareerStats,
  position: Position
): ScoreBreakdown {
  const effectiveCleanSheets = position === 'GK' ? stats.cleanSheets : 0;

  const appearancesPoints = stats.appearances * SCORING_COEFFICIENTS.APPEARANCE;
  const cleanSheetsPoints = effectiveCleanSheets * SCORING_COEFFICIENTS.CLEAN_SHEET;
  const assistsPoints = stats.assists * SCORING_COEFFICIENTS.ASSIST;
  const goalsPoints = stats.goals * SCORING_COEFFICIENTS.GOAL;
  const yellowCardsPoints = stats.yellowCards * SCORING_COEFFICIENTS.YELLOW_CARD;
  const redCardsPoints = stats.redCards * SCORING_COEFFICIENTS.RED_CARD;
  const leagueTitlesPoints = stats.leagueTitles * SCORING_COEFFICIENTS.LEAGUE_TITLE;
  const championsLeagueTitlesPoints = stats.championsLeagueTitles * SCORING_COEFFICIENTS.CHAMPIONS_LEAGUE_TITLE;
  const worldCupTitlesPoints = stats.worldCupTitles * SCORING_COEFFICIENTS.WORLD_CUP_TITLE;
  const ballonDorsPoints = stats.ballonDors * SCORING_COEFFICIENTS.BALLON_DOR;

  const totalScore =
    appearancesPoints +
    cleanSheetsPoints +
    assistsPoints +
    goalsPoints +
    yellowCardsPoints +
    redCardsPoints +
    leagueTitlesPoints +
    championsLeagueTitlesPoints +
    worldCupTitlesPoints +
    ballonDorsPoints;

  return {
    appearancesPoints,
    cleanSheetsPoints,
    assistsPoints,
    goalsPoints,
    yellowCardsPoints,
    redCardsPoints,
    leagueTitlesPoints,
    championsLeagueTitlesPoints,
    worldCupTitlesPoints,
    ballonDorsPoints,
    totalScore,
  };
}