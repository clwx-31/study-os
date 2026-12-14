import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  XCircle,
  HelpCircle,
  RotateCw,
  Award,
  Sparkles,
} from 'lucide-react';
import { ProblemData } from '../types';
import { RichMathText, MathBlock } from './MathText';

interface Props {
  problem: ProblemData;
  quizAnswers: Record<string, number>;
  masteredFlashcards: string[];
  onAnswerQuiz: (key: string, optionIdx: number) => void;
  onToggleFlashcardMastered: (cardId: string) => void;
}

export const QuizAndFlashcards: React.FC<Props> = ({
  problem,
  quizAnswers,
  masteredFlashcards,
  onAnswerQuiz,
  onToggleFlashcardMastered,
}) => {
  const [tab, setTab] = useState<'quiz' | 'flashcards'>('quiz');
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const correctCount = problem.quiz.filter(
    (q) => quizAnswers[`${problem.id}-${q.id}`] === q.correctIndex
  ).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="h-5 w-5 text-emerald-500" />
            Self-Check Quiz & Calculus Flashcards
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Verify conceptual mastery and rapid-fire integral setups for Problem {problem.id}.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 p-1">
          <button
            onClick={() => setTab('quiz')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              tab === 'quiz'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Concept Quiz ({correctCount}/{problem.quiz.length})
          </button>
          <button
            onClick={() => setTab('flashcards')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              tab === 'flashcards'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Flashcard Drill ({problem.flashcards.length})
          </button>
        </div>
      </div>

      {tab === 'quiz' ? (
        <div className="space-y-4">
          {problem.quiz.map((q, qIdx) => {
            const key = `${problem.id}-${q.id}`;
            const chosen = quizAnswers[key];
            const answered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      {qIdx + 1}
                    </span>
                    <p className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white leading-relaxed">
                      <RichMathText text={q.question} />
                    </p>
                  </div>
                  {!answered && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-indigo-200 dark:border-indigo-500/35 bg-indigo-50/80 dark:bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {openSolutions[key] ? 'Hide Solution' : 'Worked Solution'}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2 pl-8">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const rightOpt = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-950/60 hover:border-indigo-400 dark:hover:border-indigo-500 text-slate-800 dark:text-slate-200';
                    if (answered) {
                      if (rightOpt) {
                        cls =
                          'border-emerald-400 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-950 dark:text-emerald-200';
                      } else if (selected && !rightOpt) {
                        cls =
                          'border-rose-400 dark:border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-950 dark:text-rose-200';
                      } else {
                        cls =
                          'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 text-slate-500 dark:text-slate-500 opacity-70';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => onAnswerQuiz(key, optIdx)}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${cls}`}
                      >
                        <span className="leading-relaxed">
                          <span className="mr-2 font-mono text-xs font-bold opacity-70">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <RichMathText text={opt} />
                        </span>
                        {answered && rightOpt && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {answered && selected && !rightOpt && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`ml-8 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-500/10 text-emerald-950 dark:text-emerald-200'
                        : 'border-rose-200 dark:border-rose-500/30 bg-rose-50/70 dark:bg-rose-500/10 text-rose-950 dark:text-rose-200'
                    }`}
                  >
                    <strong className="mr-1.5">
                      {isCorrect ? 'Correct!' : 'Not quite — review the worked derivation below.'}
                    </strong>
                    {!q.steps?.length && <RichMathText text={q.explanation} />}
                  </div>
                )}

                {(answered || openSolutions[key]) && (
                  <div className="ml-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/85 dark:bg-slate-950/60 p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Full Calculus Worked Solution</span>
                    </div>
                    {q.steps && q.steps.length > 0 ? (
                      <ol className="space-y-2">
                        {q.steps.map((step, sIdx) => (
                          <li
                            key={sIdx}
                            className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3.5 py-2.5"
                          >
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded bg-indigo-100 dark:bg-indigo-500/20 px-1.5 font-mono text-[10px] text-indigo-700 dark:text-indigo-300">
                                {sIdx + 1}
                              </span>
                              <span>
                                <RichMathText text={step.label} />
                              </span>
                            </div>
                            <p className="mt-1 pl-7 text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                              <RichMathText text={step.content} />
                            </p>
                            {step.equation && (
                              <div className="pl-7 mt-1">
                                <MathBlock tex={step.equation} className="my-1!" />
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                        <RichMathText text={q.explanation} />
                      </p>
                    )}
                    <div className="flex items-start gap-2 rounded-lg border border-emerald-200/80 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-500/10 px-3 py-2 text-xs text-emerald-950 dark:text-emerald-200">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <strong>Correct Choice ({String.fromCharCode(65 + q.correctIndex)}): </strong>
                        <RichMathText text={q.options[q.correctIndex]} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {problem.flashcards.map((card) => {
            const isFlipped = !!flipped[card.id];
            const isMastered = masteredFlashcards.includes(card.id);
            return (
              <div
                key={card.id}
                onClick={() => setFlipped((prev) => ({ ...prev, [card.id]: !prev[card.id] }))}
                className="group relative flex min-h-[210px] flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-xs hover:border-indigo-400 dark:hover:border-indigo-500/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                  <span
                    className={
                      isFlipped
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-indigo-600 dark:text-indigo-400'
                    }
                  >
                    {isFlipped ? 'Calculus Derivation / Result' : 'Prompt — Click to Flip'}
                  </span>
                  <RotateCw className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-500 transition" />
                </div>

                <div className="my-3">
                  {!isFlipped ? (
                    <p className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      <RichMathText text={card.front} />
                    </p>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <RichMathText text={card.back} />
                      </p>
                      {card.equation && <MathBlock tex={card.equation} className="my-1!" />}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-400">Click card to flip</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFlashcardMastered(card.id);
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      isMastered
                        ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isMastered ? 'Mastered' : 'Mark Mastered'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
