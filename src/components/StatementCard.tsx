import React, { useState } from 'react';
import { Bookmark, BookmarkCheck, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { FormalStatement, Lang } from '../types/course';
import { STATEMENT_LABELS, UI_STRINGS, t } from '../i18n/ui';
import { MathText } from './MathText';

interface StatementCardProps {
  statement: FormalStatement;
  lang: Lang;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export const StatementCard: React.FC<StatementCardProps> = ({
  statement,
  lang,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [proofOpen, setProofOpen] = useState(false);

  return (
    <article id={statement.id} className={`statement-card kind-${statement.kind}`}>
      <div className="statement-header">
        <div className="statement-title-wrap">
          <span className="statement-badge">
            {STATEMENT_LABELS[statement.kind][lang]} · {statement.code}
          </span>
          <h3 className="statement-title">
            <MathText text={t(statement.title, lang)} />
          </h3>
        </div>
        <button
          type="button"
          className={`bookmark-btn ${isBookmarked ? 'saved' : ''}`}
          onClick={() => onToggleBookmark(statement.id)}
          aria-pressed={isBookmarked}
        >
          {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          <span>{isBookmarked ? t(UI_STRINGS.bookmarked, lang) : t(UI_STRINGS.bookmark, lang)}</span>
        </button>
      </div>

      <MathText text={t(statement.statement, lang)} as="div" className="statement-body" />

      {statement.intuition && (
        <div className="intuition-box">
          <span className="intuition-label">{t(UI_STRINGS.intuitionLabel, lang)}</span>
          <MathText text={t(statement.intuition, lang)} as="div" />
        </div>
      )}

      {statement.pedagogicalTip && (
        <div className="pck-callout">
          <span className="pck-label">
            <GraduationCap size={13} />
            <span>{t(UI_STRINGS.pedagogyTipLabel, lang)}</span>
          </span>
          <MathText text={t(statement.pedagogicalTip, lang)} as="div" />
        </div>
      )}

      {statement.proof && statement.proof.length > 0 && (
        <div>
          <button
            type="button"
            className="proof-toggle-btn"
            onClick={() => setProofOpen((v) => !v)}
            aria-expanded={proofOpen}
          >
            {proofOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            <span>{proofOpen ? t(UI_STRINGS.hideProof, lang) : t(UI_STRINGS.showProof, lang)}</span>
          </button>

          {proofOpen && (
            <div className="proof-body">
              <div className="proof-heading">{t(UI_STRINGS.proofLabel, lang)}.</div>
              {statement.proof.map((step, idx) => (
                <MathText key={idx} text={t(step, lang)} as="p" className="proof-step" />
              ))}
              <div className="qed-row">Q.E.D. ∎</div>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
