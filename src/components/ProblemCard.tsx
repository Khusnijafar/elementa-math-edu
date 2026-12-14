import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2, Circle, Lightbulb } from 'lucide-react';
import { Lang, ProblemItem } from '../types/course';
import { UI_STRINGS, t } from '../i18n/ui';
import { MathText } from './MathText';

interface ProblemCardProps {
  problem: ProblemItem;
  lang: Lang;
  isSolved: boolean;
  onToggleSolved: (id: string) => void;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  lang,
  isSolved,
  onToggleSolved,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <article className={`problem-card ${isSolved ? 'is-solved' : ''}`}>
      <div className="problem-top">
        <div className="problem-tags">
          <span className="prob-code">{problem.code}</span>
          <span className={`diff-badge diff-${problem.difficulty}`}>{problem.difficulty}</span>
          <span className="ref-chip-light">{problem.category}</span>
          <span className="prob-source">{problem.source}</span>
        </div>

        <button
          type="button"
          className={`subtle-btn ${isSolved ? 'solved' : ''}`}
          onClick={() => onToggleSolved(problem.id)}
        >
          {isSolved ? <CheckCircle2 size={14} /> : <Circle size={14} />}
          <span>{isSolved ? t(UI_STRINGS.solvedDone, lang) : t(UI_STRINGS.solvedLabel, lang)}</span>
        </button>
      </div>

      <MathText text={t(problem.prompt, lang)} as="div" className="problem-prompt" />

      <div className="problem-actions">
        <button type="button" className="subtle-btn" onClick={() => setShowHint((v) => !v)}>
          <Lightbulb size={14} />
          <span>{showHint ? t(UI_STRINGS.hideHint, lang) : t(UI_STRINGS.showHint, lang)}</span>
        </button>
        <button type="button" className="subtle-btn" onClick={() => setShowSolution((v) => !v)}>
          <BookOpenCheck size={14} />
          <span>{showSolution ? t(UI_STRINGS.hideSolution, lang) : t(UI_STRINGS.showSolution, lang)}</span>
        </button>
      </div>

      {showHint && (
        <div className="hint-box">
          <MathText text={t(problem.hint, lang)} as="div" />
        </div>
      )}

      {showSolution && (
        <div className="solution-box">
          {problem.solution.map((step, idx) => (
            <MathText key={idx} text={t(step, lang)} as="p" className="proof-step" />
          ))}
          <div className="qed-row">∎</div>
        </div>
      )}
    </article>
  );
};
