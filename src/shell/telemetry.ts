export interface LiveTelemetry {
  calcBankMastered: number;
  calcBankTotal: number;
  calcPacketDone: number;
  calcPacketTotal: number;
  calcBestExam: number | null;
  calcUnitTestsTaken: number;
  physicsLabsDone: number;
  physicsLabsTotal: number;
  physicsFlashcardsMastered: number;
}

export function readLiveTelemetry(): LiveTelemetry {
  let calcBankMastered = 0;
  let calcPacketDone = 0;
  let calcBestExam: number | null = null;
  let calcUnitTestsTaken = 0;
  let physicsLabsDone = 0;
  let physicsFlashcardsMastered = 0;

  try {
    const bankRaw = localStorage.getItem('ap-calc-sem1-practice-bank-v1');
    if (bankRaw) {
      const parsed = JSON.parse(bankRaw) as { results?: Record<string, string> };
      if (parsed.results) {
        calcBankMastered = Object.values(parsed.results).filter((v) => v === 'correct').length;
      }
    }
  } catch {
    // ignore
  }

  try {
    const studyRaw = localStorage.getItem('ap-calc-sem1-study-progress-v1');
    if (studyRaw) {
      const parsed = JSON.parse(studyRaw) as {
        completedPacket?: number[];
        bestExamScore?: number | null;
      };
      if (Array.isArray(parsed.completedPacket)) {
        calcPacketDone = parsed.completedPacket.length;
      }
      if (typeof parsed.bestExamScore === 'number') {
        calcBestExam = parsed.bestExamScore;
      }
    }
  } catch {
    // ignore
  }

  try {
    const unitRaw = localStorage.getItem('ap-calc-sem1-unit-tests-v1');
    if (unitRaw) {
      const parsed = JSON.parse(unitRaw) as Record<string, { attempts?: number }>;
      calcUnitTestsTaken = Object.values(parsed).reduce(
        (sum, s) => sum + (typeof s?.attempts === 'number' ? s.attempts : 0),
        0,
      );
    }
  } catch {
    // ignore
  }

  try {
    const physRaw = localStorage.getItem('ib_phys_sl_calc_progress_v1');
    if (physRaw) {
      const parsed = JSON.parse(physRaw) as {
        completedProblems?: number[];
        masteredFlashcards?: string[];
      };
      if (Array.isArray(parsed.completedProblems)) {
        physicsLabsDone = parsed.completedProblems.length;
      }
      if (Array.isArray(parsed.masteredFlashcards)) {
        physicsFlashcardsMastered = parsed.masteredFlashcards.length;
      }
    }
  } catch {
    // ignore
  }

  return {
    calcBankMastered,
    calcBankTotal: 936,
    calcPacketDone,
    calcPacketTotal: 29,
    calcBestExam,
    calcUnitTestsTaken,
    physicsLabsDone,
    physicsLabsTotal: 10,
    physicsFlashcardsMastered,
  };
}
