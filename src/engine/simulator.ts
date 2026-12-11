import { SeededRNG } from './rng';
import {
  Position,
  SeasonDecisions,
} from '@/types/game';

export interface SimulationInput {
  seed: string;
  seasonNumber: number;
  age: number;
  position: Position;
  overallRating: number;
  potentialRating: number;
  formRating: number;
  clubTier: number; // 1 (Dev) - 5 (Alt Lig)
  clubAttack: number;
  clubMidfield: number;
  clubDefense: number;
  nationalTeamRating: number;
  decisions: SeasonDecisions;
}

export interface SeasonOutcome {
  appearances: number;
  cleanSheets: number;
  assists: number;
  goals: number;
  yellowCards: number;
  redCards: number;
  leaguePosition: number;
  wonLeague: boolean;
  wonChampionsLeague: boolean;
  wonWorldCup: boolean;
  wonBallonDor: boolean;
  injuryWeeks: number;
  newOverallRating: number;
  newFormRating: number;
  reputationDelta: number;
  internationalCaps: number;
  internationalGoals: number;
  internationalAssists: number;
}

const POSITION_PROFILES: Record<
  Position,
  { goalFactor: number; assistFactor: number; cardFactor: number }
> = {
  GK: { goalFactor: 0.002, assistFactor: 0.015, cardFactor: 0.05 },
  CB: { goalFactor: 0.07, assistFactor: 0.04, cardFactor: 0.22 },
  LB: { goalFactor: 0.06, assistFactor: 0.14, cardFactor: 0.18 },
  RB: { goalFactor: 0.06, assistFactor: 0.14, cardFactor: 0.18 },
  CDM: { goalFactor: 0.08, assistFactor: 0.13, cardFactor: 0.24 },
  CM: { goalFactor: 0.14, assistFactor: 0.22, cardFactor: 0.16 },
  CAM: { goalFactor: 0.26, assistFactor: 0.34, cardFactor: 0.11 },
  LW: { goalFactor: 0.34, assistFactor: 0.28, cardFactor: 0.10 },
  RW: { goalFactor: 0.34, assistFactor: 0.28, cardFactor: 0.10 },
  ST: { goalFactor: 0.52, assistFactor: 0.18, cardFactor: 0.12 },
};

export function simulateSeason(input: SimulationInput): SeasonOutcome {
  const rng = new SeededRNG(`${input.seed}-S${input.seasonNumber}`);
  const profile = POSITION_PROFILES[input.position];

  // 1. Sakatlık Hesaplaması (Yaş ve fiziksel antrenman etkili)
  let injuryRisk = 0.12 + Math.max(0, input.age - 29) * 0.025;
  if (input.decisions.trainingFocus === 'PHYSICAL') injuryRisk *= 0.75;
  if (input.decisions.seasonAmbition === 'WIN_TROPHIES') injuryRisk *= 1.1;

  let injuryWeeks = 0;
  if (rng.chance(injuryRisk)) {
    injuryWeeks = rng.nextInt(2, input.age > 32 ? 14 : 9);
  }

  // 2. Maç Sayısı (Appearances)
  const clubStrength = (input.clubAttack + input.clubMidfield + input.clubDefense) / 3;
  const ratingDiff = input.overallRating - clubStrength;
  let baseApps = 34 + Math.round(ratingDiff * 0.6);
  if (input.decisions.seasonAmbition === 'REGULAR_STARTER') baseApps += 4;
  baseApps -= Math.round(injuryWeeks * 0.85);
  const appearances = Math.max(4, Math.min(54, baseApps + rng.nextInt(-3, 4)));

  // 3. Karar Çarpanları
  let goalMult = 1.0;
  let assistMult = 1.0;
  let cardMult = 1.0;
  let cleanSheetMult = 1.0;

  if (input.decisions.trainingFocus === 'FINISHING') goalMult += 0.22;
  if (input.decisions.trainingFocus === 'PLAYMAKING') assistMult += 0.22;
  if (input.decisions.trainingFocus === 'DEFENSIVE') {
    cleanSheetMult += 0.18;
    cardMult += 0.12;
  }

  if (input.decisions.playingStyle === 'ATTACKING') {
    goalMult += 0.15;
    assistMult += 0.12;
    cleanSheetMult -= 0.15;
  } else if (input.decisions.playingStyle === 'DEFENSIVE') {
    goalMult -= 0.15;
    cleanSheetMult += 0.20;
    cardMult += 0.15;
  }

  const performanceScalar =
    (input.overallRating / 75) * (0.85 + input.formRating / 300);

  // 4. İstatistik Üretimi
  let goals = 0;
  let assists = 0;
  let yellowCards = 0;
  let redCards = 0;
  let cleanSheets = 0;

  for (let m = 0; m < appearances; m++) {
    if (rng.chance(Math.min(0.85, profile.goalFactor * goalMult * performanceScalar))) {
      goals += rng.chance(0.14) ? 2 : 1;
    }
    if (rng.chance(Math.min(0.80, profile.assistFactor * assistMult * performanceScalar))) {
      assists += 1;
    }
    if (rng.chance(Math.min(0.45, profile.cardFactor * cardMult))) {
      yellowCards += 1;
      if (rng.chance(0.06)) redCards += 1;
    }
    if (input.position === 'GK') {
      const csProb = Math.min(0.65, (input.clubDefense / 190) * cleanSheetMult);
      if (rng.chance(csProb)) cleanSheets += 1;
    }
  }

  // 5. Kulüp Başarısı ve Kupalar
  const teamTotal = clubStrength + (input.overallRating - clubStrength) * 0.25 + rng.nextInt(-6, 7);
  const leaguePosition = Math.max(1, Math.min(20, Math.round((95 - teamTotal) / 2.2)));
  const wonLeague = leaguePosition === 1;

  let wonChampionsLeague = false;
  if (input.clubTier <= 2 && leaguePosition <= 4) {
    const clProb = Math.max(0.03, (teamTotal - 78) * 0.018);
    wonChampionsLeague = rng.chance(clProb);
  }

  // 6. Milli Takım & Dünya Kupası (4 yılda bir: Sezon 3, 7, 11, 15, 19)
  let internationalCaps = 0;
  let internationalGoals = 0;
  let internationalAssists = 0;
  let wonWorldCup = false;

  if (input.overallRating >= input.nationalTeamRating - 6) {
    internationalCaps = rng.nextInt(4, 12);
    internationalGoals = Math.round(internationalCaps * profile.goalFactor * 0.8);
    internationalAssists = Math.round(internationalCaps * profile.assistFactor * 0.8);

    const isWorldCupYear = (input.seasonNumber + 1) % 4 === 0;
    if (isWorldCupYear && internationalCaps >= 5) {
      const wcProb = Math.max(0.01, (input.nationalTeamRating - 76) * 0.016);
      wonWorldCup = rng.chance(wcProb);
    }
  }

  // 7. Ballon d'Or Hesaplaması
  const dominanceScore =
    goals * 1.6 +
    assists * 1.2 +
    cleanSheets * 1.5 +
    (wonLeague ? 15 : 0) +
    (wonChampionsLeague ? 30 : 0) +
    (wonWorldCup ? 35 : 0) +
    (input.overallRating - 80) * 2;

  const wonBallonDor =
    input.overallRating >= 85 &&
    dominanceScore >= 85 &&
    rng.chance(Math.min(0.85, (dominanceScore - 75) * 0.025));

  // 8. Oyuncu Gelişimi & Yaşlanma (Age Decline)
  let ratingDelta = 0;
  if (input.age <= 24 && input.overallRating < input.potentialRating) {
    ratingDelta = rng.nextInt(1, 3);
  } else if (input.age >= 25 && input.age <= 30) {
    ratingDelta = rng.chance(0.35) ? 1 : 0;
  } else if (input.age >= 31) {
    ratingDelta = -rng.nextInt(1, input.age >= 35 ? 3 : 2);
  }

  const newOverallRating = Math.max(50, Math.min(99, input.overallRating + ratingDelta));
  const newFormRating = Math.max(
    45,
    Math.min(99, Math.round(65 + (goals + assists + cleanSheets) * 0.6 - injuryWeeks))
  );

  const reputationDelta =
    Math.round((goals + assists + cleanSheets) * 0.25) +
    (wonLeague ? 5 : 0) +
    (wonChampionsLeague ? 10 : 0) +
    (wonBallonDor ? 15 : 0);

  return {
    appearances,
    cleanSheets,
    assists,
    goals,
    yellowCards,
    redCards,
    leaguePosition,
    wonLeague,
    wonChampionsLeague,
    wonWorldCup,
    wonBallonDor,
    injuryWeeks,
    newOverallRating,
    newFormRating,
    reputationDelta,
    internationalCaps,
    internationalGoals,
    internationalAssists,
  };
}