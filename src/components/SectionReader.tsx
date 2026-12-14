import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  PenTool,
  PlaySquare,
  Sparkles,
} from 'lucide-react';
import { CourseSection, Lang } from '../types/course';
import { UI_STRINGS, t } from '../i18n/ui';
import { MathText } from './MathText';
import { StatementCard } from './StatementCard';
import { InteractiveMathLab } from './InteractiveMathLab';
import { VideoLectureCard } from './VideoLectureCard';
import { ProblemCard } from './ProblemCard';

export type SectionTab = 'all' | 'theory' | 'examples' | 'lab' | 'videos' | 'problems';

interface SectionReaderProps {
  sections: CourseSection[];
  activeSection: CourseSection;
  initialTab?: SectionTab;
  lang: Lang;
  completedSections: string[];
  bookmarkedStatements: string[];
  solvedProblems: string[];
  onSelectSection: (sectionId: string, tab?: SectionTab) => void;
  onBackToOverview: () => void;
  onToggleComplete: (sectionId: string) => void;
  onToggleBookmark: (statementId: string) => void;
  onToggleSolved: (problemId: string) => void;
}

export const SectionReader: React.FC<SectionReaderProps> = ({
  sections,
  activeSection,
  initialTab = 'all',
  lang,
  completedSections,
  bookmarkedStatements,
  solvedProblems,
  onSelectSection,
  onBackToOverview,
  onToggleComplete,
  onToggleBookmark,
  onToggleSolved,
}) => {
  const [tab, setTab] = useState<SectionTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [activeSection.id, initialTab]);

  const idx = sections.findIndex((s) => s.id === activeSection.id);
  const prevSec = idx > 0 ? sections[idx - 1] : null;
  const nextSec = idx < sections.length - 1 ? sections[idx + 1] : null;
  const isCompleted = completedSections.includes(activeSection.id);
  const completionPct = Math.round((completedSections.length / sections.length) * 100);

  const showTheory = tab === 'all' || tab === 'theory';
  const showExamples = tab === 'all' || tab === 'examples';
  const showLab = Boolean(activeSection.labId) && (tab === 'all' || tab === 'lab');
  const showVideos = tab === 'all' || tab === 'videos';
  const showProblems = tab === 'all' || tab === 'problems';

  return (
    <div className="reader-layout">
      <aside className="syllabus-rail" aria-label="Course Sections">
        <button type="button" className="rail-back-btn" onClick={onBackToOverview}>
          <ArrowLeft size={14} />
          <span>{t(UI_STRINGS.backToSyllabus, lang)}</span>
        </button>

        <div className="rail-heading">{t(UI_STRINGS.onThisPage, lang)}</div>
        <ul className="rail-list">
          {sections.map((sec) => {
            const active = sec.id === activeSection.id;
            const done = completedSections.includes(sec.id);
            return (
              <li key={sec.id}>
                <button
                  type="button"
                  className={`rail-item-btn ${active ? 'active' : ''}`}
                  onClick={() => onSelectSection(sec.id, 'all')}
                >
                  <span className="rail-num">{sec.number}</span>
                  <span className="rail-title">{t(sec.title, lang)}</span>
                  {done && <CheckCircle2 size={14} className="rail-check" />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="rail-progress-box">
          <div className="rail-progress-top">
            <span>{t(UI_STRINGS.progressLabel, lang)}</span>
            <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-gold)' }}>
              {completedSections.length}/{sections.length} ({completionPct}%)
            </strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${completionPct}%` }} />
          </div>
        </div>
      </aside>

      <main className="article-canvas">
        <header className="section-masthead">
          <div className="masthead-meta">
            <span>
              § {activeSection.roman} · SECTION {activeSection.number}
            </span>
            <span className="masthead-dot">•</span>
            <span>{t(activeSection.weeksLabel, lang)}</span>
            <span className="masthead-dot">•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={12} />
              {activeSection.estimatedMinutes} {t(UI_STRINGS.readingTime, lang)}
            </span>
          </div>

          <h1 className="masthead-title">{t(activeSection.title, lang)}</h1>
          <MathText text={t(activeSection.subtitle, lang)} as="p" className="masthead-subtitle" />

          <div className="ref-chips" aria-label={t(UI_STRINGS.textbookAlignment, lang)}>
            {activeSection.references.map((ref) => (
              <span key={ref} className="ref-chip">
                {lang === 'en' ? ref.replace('Bab ', 'Ch. ') : ref}
              </span>
            ))}
          </div>

          <div className="objectives-panel">
            <div className="objectives-title">
              <Compass size={14} />
              <span>{t(UI_STRINGS.objectivesTitle, lang)}</span>
            </div>
            <ul className="objectives-list">
              {activeSection.objectives.map((obj, i) => (
                <li key={i}>
                  <MathText text={t(obj, lang)} />
                </li>
              ))}
            </ul>
          </div>
        </header>

        <nav className="section-tabs" aria-label="Section content filter">
          <button type="button" className={`tab-btn ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
            <Layers size={14} />
            <span>{t(UI_STRINGS.tabAll, lang)}</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'theory' ? 'active' : ''}`}
            onClick={() => setTab('theory')}
          >
            <BookOpen size={14} />
            <span>{t(UI_STRINGS.tabTheory, lang)}</span>
            <span className="tab-count">{activeSection.statements.length}</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'examples' ? 'active' : ''}`}
            onClick={() => setTab('examples')}
          >
            <Sparkles size={14} />
            <span>{t(UI_STRINGS.tabExamples, lang)}</span>
            <span className="tab-count">{activeSection.workedExamples.length}</span>
          </button>
          {activeSection.labId && (
            <button type="button" className={`tab-btn ${tab === 'lab' ? 'active' : ''}`} onClick={() => setTab('lab')}>
              <FlaskConical size={14} />
              <span>{t(UI_STRINGS.tabLab, lang)}</span>
            </button>
          )}
          <button
            type="button"
            className={`tab-btn ${tab === 'videos' ? 'active' : ''}`}
            onClick={() => setTab('videos')}
          >
            <PlaySquare size={14} />
            <span>{t(UI_STRINGS.tabVideos, lang)}</span>
            <span className="tab-count">{activeSection.videos.length}</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === 'problems' ? 'active' : ''}`}
            onClick={() => setTab('problems')}
          >
            <PenTool size={14} />
            <span>{t(UI_STRINGS.tabProblems, lang)}</span>
            <span className="tab-count">{activeSection.problems.length}</span>
          </button>
        </nav>

        {showTheory && (
          <section className="chapter-block">
            <div className="prose-card" style={{ marginBottom: '1.65rem' }}>
              {activeSection.overview.map((para, i) => (
                <MathText key={i} text={t(para, lang)} as="p" className="prose-paragraph" />
              ))}
            </div>

            <div className="block-heading-row">
              <h2 className="block-heading">
                <BookOpen size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>{t(UI_STRINGS.tabTheory, lang)}</span>
              </h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {activeSection.statements.length} {lang === 'id' ? 'butir formal & MER' : 'formal & MER items'}
              </span>
            </div>

            <div className="statement-stack">
              {activeSection.statements.map((stmt) => (
                <StatementCard
                  key={stmt.id}
                  statement={stmt}
                  lang={lang}
                  isBookmarked={bookmarkedStatements.includes(stmt.id)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {showExamples && (
          <section className="chapter-block">
            <div className="block-heading-row">
              <h2 className="block-heading">
                <Sparkles size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>{t(UI_STRINGS.tabExamples, lang)}</span>
              </h2>
            </div>
            <p className="block-lead">{t(UI_STRINGS.examplesSectionLead, lang)}</p>

            {activeSection.workedExamples.map((ex) => (
              <article key={ex.id} className="example-card">
                <div className="example-header">
                  <span className="example-code">{ex.code}</span>
                  <h3 className="example-title">
                    <MathText text={t(ex.title, lang)} />
                  </h3>
                </div>

                <div className="example-problem">
                  <MathText text={t(ex.problem, lang)} as="div" />
                </div>

                <div className="example-strategy">
                  <strong
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.73rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: 'var(--accent-gold)',
                      display: 'block',
                      marginBottom: '0.2rem',
                    }}
                  >
                    {t(UI_STRINGS.strategyLabel, lang)}
                  </strong>
                  <MathText text={t(ex.strategy, lang)} as="div" />
                </div>

                <ol className="steps-list">
                  {ex.steps.map((step, i) => (
                    <li key={i}>
                      <MathText text={t(step, lang)} />
                    </li>
                  ))}
                </ol>

                <div className="takeaway-pill">
                  <strong
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: 'var(--accent-emerald)',
                      marginRight: '0.45rem',
                    }}
                  >
                    {t(UI_STRINGS.takeawayLabel, lang)}:
                  </strong>
                  <MathText text={t(ex.takeaway, lang)} />
                </div>
              </article>
            ))}
          </section>
        )}

        {showLab && activeSection.labId && (
          <section className="chapter-block">
            <InteractiveMathLab labId={activeSection.labId} lang={lang} />
          </section>
        )}

        {showVideos && (
          <section className="chapter-block">
            <div className="block-heading-row">
              <h2 className="block-heading">
                <PlaySquare size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>{t(UI_STRINGS.tabVideos, lang)}</span>
              </h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {activeSection.videos.length} {lang === 'id' ? 'video kuliah' : 'lectures'}
              </span>
            </div>
            <p className="block-lead">{t(UI_STRINGS.videoSectionLead, lang)}</p>

            <div className="videos-grid">
              {activeSection.videos.map((vid) => (
                <VideoLectureCard key={vid.id} video={vid} lang={lang} />
              ))}
            </div>
          </section>
        )}

        {showProblems && (
          <section className="chapter-block">
            <div className="block-heading-row">
              <h2 className="block-heading">
                <GraduationCap size={21} style={{ color: 'var(--accent-gold)' }} />
                <span>{t(UI_STRINGS.tabProblems, lang)}</span>
              </h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {activeSection.problems.filter((p) => solvedProblems.includes(p.id)).length}/
                {activeSection.problems.length} {t(UI_STRINGS.solvedDone, lang).toLowerCase()}
              </span>
            </div>
            <p className="block-lead">{t(UI_STRINGS.problemSectionLead, lang)}</p>

            {activeSection.problems.map((prob) => (
              <ProblemCard
                key={prob.id}
                problem={prob}
                lang={lang}
                isSolved={solvedProblems.includes(prob.id)}
                onToggleSolved={onToggleSolved}
              />
            ))}
          </section>
        )}

        <footer className="section-footer-bar">
          <div className="complete-banner">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--accent-gold)',
                  letterSpacing: '0.08em',
                }}
              >
                SECTION {activeSection.number} · {t(activeSection.title, lang).toUpperCase()}
              </div>
              <div style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                {isCompleted
                  ? lang === 'id'
                    ? 'Luar biasa! Bagian ini telah tercatat selesai dalam arsip studi Anda.'
                    : 'Well done — this section is recorded complete in your study archive.'
                  : lang === 'id'
                    ? 'Sudah menguasai teorema, bukti formal, catatan MER, dan latihan bagian ini?'
                    : 'Mastered the theorems, formal proofs, MER diagnostics, and problem set for this section?'}
              </div>
            </div>
            <button
              type="button"
              className={`complete-toggle-btn ${isCompleted ? 'done' : ''}`}
              onClick={() => onToggleComplete(activeSection.id)}
            >
              <CheckCircle2 size={16} />
              <span>{isCompleted ? t(UI_STRINGS.markedCompleted, lang) : t(UI_STRINGS.markCompleted, lang)}</span>
            </button>
          </div>

          <div className="prev-next-row">
            {prevSec ? (
              <button
                type="button"
                className="nav-pager-btn"
                onClick={() => onSelectSection(prevSec.id, 'all')}
              >
                <span className="pager-dir">← {t(UI_STRINGS.prevSection, lang)}</span>
                <span className="pager-title">
                  § {prevSec.roman}. {t(prevSec.title, lang)}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextSec && (
              <button
                type="button"
                className="nav-pager-btn next"
                onClick={() => onSelectSection(nextSec.id, 'all')}
              >
                <span className="pager-dir">{t(UI_STRINGS.nextSection, lang)} →</span>
                <span className="pager-title">
                  § {nextSec.roman}. {t(nextSec.title, lang)}
                </span>
              </button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
};
