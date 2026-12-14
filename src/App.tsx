import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  FlaskConical,
  GraduationCap,
  Map,
  Moon,
  PlaySquare,
  Sun,
} from 'lucide-react';
import { Lang, Theme } from './types/course';
import { UI_STRINGS, t } from './i18n/ui';
import {
  BILINGUAL_GLOSSARY,
  CANONICAL_TEXTBOOKS,
  CHIAROSCURO_SPLIT,
  COURSE_PILLARS,
  EVALUATION_COMPONENTS,
  MATH_EDU_ROADMAP,
  MATH_FOUNDATIONS_SECTIONS,
  SIXTEEN_WEEK_CURRICULUM,
} from './data/courseMeta';
import { SectionReader, SectionTab } from './components/SectionReader';
import { TheoremVault } from './components/TheoremVault';
import { RoadmapView } from './components/RoadmapView';
import { VideoLectureCard } from './components/VideoLectureCard';
import { MathText } from './components/MathText';
import {
  ClassicalEmblem,
  DiamondChain,
  FlourishDivider,
  RenaissanceCorners,
} from './components/RenaissanceOrnaments';

type AppView = 'overview' | 'section' | 'vault' | 'roadmap' | 'videos';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(() => loadStored<Lang>('elementa_lang', 'id'));
  const [theme, setTheme] = useState<Theme>(() => loadStored<Theme>('elementa_theme', 'light'));
  const [view, setView] = useState<AppView>('overview');
  const [activeSectionId, setActiveSectionId] = useState<string>(MATH_FOUNDATIONS_SECTIONS[0].id);
  const [activeTab, setActiveTab] = useState<SectionTab>('all');

  const [completedSections, setCompletedSections] = useState<string[]>(() =>
    loadStored<string[]>('elementa_completed', [])
  );
  const [bookmarkedStatements, setBookmarkedStatements] = useState<string[]>(() =>
    loadStored<string[]>('elementa_bookmarks', [])
  );
  const [solvedProblems, setSolvedProblems] = useState<string[]>(() =>
    loadStored<string[]>('elementa_solved', [])
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
    document.title =
      lang === 'id'
        ? 'ELEMENTA · Pendidikan Matematika S1 — PM1101 Dasar-Dasar Matematika'
        : 'ELEMENTA · Undergraduate Mathematics Education — PM1101 Foundations of Mathematics';
    localStorage.setItem('elementa_theme', JSON.stringify(theme));
    localStorage.setItem('elementa_lang', JSON.stringify(lang));
  }, [theme, lang]);

  useEffect(() => {
    localStorage.setItem('elementa_completed', JSON.stringify(completedSections));
  }, [completedSections]);

  useEffect(() => {
    localStorage.setItem('elementa_bookmarks', JSON.stringify(bookmarkedStatements));
  }, [bookmarkedStatements]);

  useEffect(() => {
    localStorage.setItem('elementa_solved', JSON.stringify(solvedProblems));
  }, [solvedProblems]);

  const activeSection = useMemo(
    () => MATH_FOUNDATIONS_SECTIONS.find((s) => s.id === activeSectionId) ?? MATH_FOUNDATIONS_SECTIONS[0],
    [activeSectionId]
  );

  const stats = useMemo(() => {
    const theorems = MATH_FOUNDATIONS_SECTIONS.reduce((acc, s) => acc + s.statements.length, 0);
    const videos = MATH_FOUNDATIONS_SECTIONS.reduce((acc, s) => acc + s.videos.length, 0);
    const problems = MATH_FOUNDATIONS_SECTIONS.reduce((acc, s) => acc + s.problems.length, 0);
    return { sections: MATH_FOUNDATIONS_SECTIONS.length, theorems, videos, problems };
  }, []);

  const openSection = (sectionId: string, tab: SectionTab = 'all') => {
    setActiveSectionId(sectionId);
    setActiveTab(tab);
    setView('section');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleInList = (setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const nextUnreadSection =
    MATH_FOUNDATIONS_SECTIONS.find((s) => !completedSections.includes(s.id)) ?? MATH_FOUNDATIONS_SECTIONS[0];

  const completionPct = Math.round((completedSections.length / MATH_FOUNDATIONS_SECTIONS.length) * 100);
  const firstHalfWeeks = SIXTEEN_WEEK_CURRICULUM.slice(0, 8);
  const secondHalfWeeks = SIXTEEN_WEEK_CURRICULUM.slice(8, 16);

  return (
    <div className="app-shell">
      {/* Sticky Obsidian Renaissance Gallery Header */}
      <header className="museum-header">
        <div className="header-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => {
              setView('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="brand-seal" aria-hidden="true">
              Σ
            </div>
            <div className="brand-text">
              <span className="brand-name">ELEMENTA</span>
              <span className="brand-sub">{t(UI_STRINGS.brandSubtitle, lang)}</span>
            </div>
          </button>

          <nav className="header-nav" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-pill ${view === 'overview' || view === 'section' ? 'active' : ''}`}
              onClick={() => {
                setView('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <BookOpen size={15} />
              <span>{t(UI_STRINGS.navCourseOverview, lang)}</span>
            </button>
            <button
              type="button"
              className={`nav-pill ${view === 'videos' ? 'active' : ''}`}
              onClick={() => {
                setView('videos');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <PlaySquare size={15} />
              <span>{t(UI_STRINGS.exploreVideos, lang)}</span>
            </button>
            <button
              type="button"
              className={`nav-pill ${view === 'vault' ? 'active' : ''}`}
              onClick={() => {
                setView('vault');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <BookMarked size={15} />
              <span>{t(UI_STRINGS.navVault, lang)}</span>
            </button>
            <button
              type="button"
              className={`nav-pill ${view === 'roadmap' ? 'active' : ''}`}
              onClick={() => {
                setView('roadmap');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Map size={15} />
              <span>{t(UI_STRINGS.navRoadmap, lang)}</span>
            </button>
          </nav>

          <div className="header-actions">
            <div className="progress-chip" title={t(UI_STRINGS.progressLabel, lang)}>
              <span className="progress-dot" />
              <span>PM1101 · {completionPct}%</span>
            </div>

            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'id' ? 'active' : ''}`}
                onClick={() => setLang('id')}
              >
                ID
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Nocturne Atelier (Dark)' : 'Renaissance Gallery (Light)'}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* VIEW 1: RENAISSANCE CHIAROSCURO SYLLABUS OVERVIEW */}
      {view === 'overview' && (
        <main className="overview-container">
          {/* PLATE 1: MONUMENTAL SCHOOL OF ATHENS HERO (SLIDE 1 REFERENCE) */}
          <section className="renaissance-hero">
            <img
              src="/art/hero-school.jpg"
              alt="Renaissance Academy of Mathematics"
              className="hero-bg-img"
            />
            <div className="hero-vignette" aria-hidden="true" />
            <div className="hero-frame-border" aria-hidden="true" />
            <DiamondChain count={4} className="hero-corner-gems left" />
            <DiamondChain count={4} className="hero-corner-gems right" />

            <div className="hero-inner">
              <div className="hero-kicker">{t(UI_STRINGS.heroScriptTag, lang)}</div>
              <h1 className="hero-monument-title">{t(UI_STRINGS.heroTitle, lang)}</h1>

              <FlourishDivider variant="ivory" />

              <p className="hero-meta-line">{t(UI_STRINGS.heroMetaLine, lang)}</p>
              <p className="hero-subtitle">{t(UI_STRINGS.heroSubtitle, lang)}</p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => openSection(nextUnreadSection.id, 'all')}
                >
                  <span>
                    {completedSections.length > 0
                      ? `${t(UI_STRINGS.continueReading, lang)} (§ ${nextUnreadSection.roman})`
                      : t(UI_STRINGS.startReading, lang)}
                  </span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn-ghost-ivory"
                  onClick={() => {
                    setView('videos');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <PlaySquare size={15} />
                  <span>
                    {t(UI_STRINGS.exploreVideos, lang)} ({stats.videos})
                  </span>
                </button>
              </div>

              <div className="hero-metrics">
                <div className="metric-item">
                  <span className="metric-value">0{stats.sections}</span>
                  <span className="metric-label">{t(UI_STRINGS.sectionsCount, lang)}</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">{stats.theorems}</span>
                  <span className="metric-label">{t(UI_STRINGS.theoremsCount, lang)}</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">{stats.videos}</span>
                  <span className="metric-label">{t(UI_STRINGS.videosCount, lang)}</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">{stats.problems}</span>
                  <span className="metric-label">{t(UI_STRINGS.problemsCount, lang)}</span>
                </div>
              </div>
            </div>
          </section>

          {/* PLATE 2: CHIAROSCURO CORINTHIAN COLUMN SPLIT (SLIDE 4 REFERENCE) */}
          <section className="chiaroscuro-split-plate">
            <div className="chiaroscuro-header-bar">
              <div className="plate-kicker-gold">{t(UI_STRINGS.chiaroscuroKicker, lang)}</div>
              <h2 className="chiaroscuro-title">{t(UI_STRINGS.chiaroscuroHeading, lang)}</h2>
            </div>

            <div className="chiaroscuro-grid">
              <div className="chiaroscuro-dark-pane">
                {CHIAROSCURO_SPLIT.darkSide.map((pt) => (
                  <div key={pt.title.en} className="chiaroscuro-point">
                    <ClassicalEmblem size={20} />
                    <div>
                      <h3>{t(pt.title, lang)}</h3>
                      <p>{t(pt.desc, lang)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="chiaroscuro-column-center">
                <img
                  src="/art/marble-column.jpg"
                  alt="Classical Fluted Corinthian Marble Column"
                  loading="lazy"
                />
              </div>

              <div className="chiaroscuro-light-pane">
                {CHIAROSCURO_SPLIT.lightSide.map((pt) => (
                  <div key={pt.title.en} className="chiaroscuro-point">
                    <ClassicalEmblem size={20} />
                    <div>
                      <h3>{t(pt.title, lang)}</h3>
                      <p>{t(pt.desc, lang)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PLATE 3: THREE PILLARS MUSEUM TRIPTYCH */}
          <section className="pillars-plate">
            <div className="pillars-top-band">
              <div className="plate-kicker-gold">{t(UI_STRINGS.pillarsKicker, lang)}</div>
              <h2 className="pillars-heading">{t(UI_STRINGS.pillarsHeading, lang)}</h2>
              <FlourishDivider variant="gold" />
            </div>

            <div className="pillars-grid">
              {COURSE_PILLARS.map((pillar) => (
                <article key={pillar.num} className="pillar-item">
                  <div className="pillar-art-frame">
                    <img src={pillar.image} alt={t(pillar.title, lang)} loading="lazy" />
                  </div>
                  <span className="pillar-numeral-badge">{pillar.num}</span>
                  <h3 className="pillar-title">{t(pillar.title, lang)}</h3>
                  <p className="pillar-desc">{t(pillar.desc, lang)}</p>
                </article>
              ))}
            </div>
          </section>

          {/* PLATE 4: CONTENTS — 6 MONOGRAPH SECTIONS WITH OVAL MEDALLIONS (SLIDE 2 & 3 REFERENCE) */}
          <section className="contents-plate">
            <div className="contents-banner-dark">
              <div className="contents-banner-copy">
                <div className="plate-kicker-gold">{t(UI_STRINGS.contentsKicker, lang)}</div>
                <h2 className="contents-title">{t(UI_STRINGS.contentsHeading, lang)}</h2>
                <p className="contents-desc">{t(UI_STRINGS.contentsDesc, lang)}</p>
              </div>
              <div className="units-progress-pill">
                <CheckCircle2 size={14} />
                <span>
                  {completedSections.length} / {MATH_FOUNDATIONS_SECTIONS.length} {t(UI_STRINGS.completedLabel, lang)}
                </span>
              </div>
            </div>

            <div className="sections-grid-wrap">
              <div className="sections-grid">
                {MATH_FOUNDATIONS_SECTIONS.map((sec) => {
                  const done = completedSections.includes(sec.id);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      className={`section-card ${done ? 'is-complete' : ''}`}
                      onClick={() => openSection(sec.id, 'all')}
                    >
                      <RenaissanceCorners />
                      <div>
                        <div className="card-top-row">
                          <span className="oval-medallion-wrap">
                            <span className="oval-medallion">{sec.number}</span>
                            <span className="section-weeks-label">
                              § {sec.roman} · {t(sec.weeksLabel, lang)}
                            </span>
                          </span>
                          {done && (
                            <span className="status-pill-done">
                              <CheckCircle2 size={12} />
                              {t(UI_STRINGS.completedLabel, lang)}
                            </span>
                          )}
                        </div>

                        <h3 className="card-title">{t(sec.title, lang)}</h3>
                        <MathText text={t(sec.subtitle, lang)} as="p" className="card-subtitle" />
                      </div>

                      <div className="card-meta-row">
                        <div className="card-stats">
                          <span className="card-stat">
                            <Clock size={13} />
                            {sec.estimatedMinutes}m
                          </span>
                          <span className="card-stat">
                            <BookOpen size={13} />
                            {sec.statements.length}
                          </span>
                          <span className="card-stat">
                            <PlaySquare size={13} />
                            {sec.videos.length} EN
                          </span>
                          <span className="card-stat">
                            <GraduationCap size={13} />
                            {sec.problems.length}
                          </span>
                          {sec.labId && (
                            <span className="card-stat lab-pill">
                              <FlaskConical size={13} />
                              Lab
                            </span>
                          )}
                        </div>

                        <span className="card-arrow">
                          <span>{lang === 'id' ? 'Pelajari' : 'Study'}</span>
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PLATE 5: 16-WEEK COURSE CURRICULUM TIMELINE */}
          <section className="curriculum-plate">
            <div className="curriculum-header-dark">
              <div className="plate-kicker-gold">{t(UI_STRINGS.timelineKicker, lang)}</div>
              <h2 className="curriculum-header-title">{t(UI_STRINGS.timelineHeading, lang)}</h2>
              <FlourishDivider variant="gold" />
            </div>

            <div className="curriculum-halves-grid">
              <div className="filigree-frame">
                <RenaissanceCorners />
                <h3 className="curriculum-half-heading">{t(UI_STRINGS.timelineFirstHalf, lang)}</h3>
                <div className="weeks-grid">
                  {firstHalfWeeks.map((item) => (
                    <button
                      key={item.week}
                      type="button"
                      className={`week-row ${item.milestone ? 'is-milestone' : ''}`}
                      onClick={() => item.sectionId && openSection(item.sectionId, 'all')}
                    >
                      <span className="week-num">
                        {lang === 'id' ? `Minggu ${item.week}` : `Week ${item.week}`}
                      </span>
                      <span className="week-arrow">→</span>
                      <span className="week-topic">{t(item.topic, lang)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="filigree-frame">
                <RenaissanceCorners />
                <h3 className="curriculum-half-heading">{t(UI_STRINGS.timelineSecondHalf, lang)}</h3>
                <div className="weeks-grid">
                  {secondHalfWeeks.map((item) => (
                    <button
                      key={item.week}
                      type="button"
                      className={`week-row ${item.milestone ? 'is-milestone' : ''}`}
                      onClick={() => item.sectionId && openSection(item.sectionId, 'all')}
                    >
                      <span className="week-num">
                        {lang === 'id' ? `Minggu ${item.week}` : `Week ${item.week}`}
                      </span>
                      <span className="week-arrow">→</span>
                      <span className="week-topic">{t(item.topic, lang)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* PLATE 6: EVALUATION BREAKDOWN (40% / 45% / 15%) */}
          <section aria-label={t(UI_STRINGS.assessmentHeading, lang)}>
            <div className="evaluation-grid">
              {EVALUATION_COMPONENTS.map((block) => (
                <article key={block.percent} className="eval-plate">
                  <div className="eval-top-alabaster">
                    <div className="eval-kicker">{t(block.kicker, lang)}</div>
                    <h3 className="eval-title">{t(block.title, lang)}</h3>
                  </div>

                  <div className="eval-bottom-dark">
                    <div className="filigree-frame-dark eval-numeral-box">
                      <RenaissanceCorners />
                      <div className="eval-percent">{block.percent}</div>
                      <div className="eval-of-grade">
                        {lang === 'id' ? 'dari nilai akhir' : 'of final grade'}
                      </div>
                    </div>

                    <ul className="eval-breakdown-list">
                      {block.items.map((sub) => (
                        <li key={sub.title.en} className="eval-breakdown-item">
                          <span className="eval-sub-pct">{sub.pct}</span>
                          <div>
                            <div className="eval-sub-title">{t(sub.title, lang)}</div>
                            <div className="eval-sub-desc">{t(sub.desc, lang)}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PLATE 7: REQUIRED MATERIALS & FLORENTINE LIBRARY */}
          <section className="materials-plate">
            <div className="materials-art-col">
              <img
                src="/art/materials-library.jpg"
                alt="Florentine Humanist Mathematics Library"
                loading="lazy"
              />
            </div>

            <div className="materials-content-col">
              <div className="materials-header-dark">
                <div className="plate-kicker-gold">{t(UI_STRINGS.materialsKicker, lang)}</div>
                <h2 className="curriculum-header-title">{t(UI_STRINGS.materialsHeading, lang)}</h2>
              </div>
              <div className="materials-ribbon">
                {lang === 'id'
                  ? 'Rujukan Utama Fondasi Matematika (ITB / UI / MIT 6.042J / Stanford) & Kanon Riset Pendidikan Matematika (MER)'
                  : 'Core Mathematical Foundations References (ITB / UI / MIT 6.042J / Stanford) & Mathematics Education Research Canon'}
              </div>
              <div className="materials-body">
                <div className="filigree-frame">
                  <RenaissanceCorners />
                  <div className="textbooks-grid">
                    {CANONICAL_TEXTBOOKS.map((book) => (
                      <article key={book.title} className="textbook-card">
                        <div className="textbook-role">{t(book.role, lang)}</div>
                        <div className="textbook-title">{book.title}</div>
                        <div className="textbook-author">{book.author}</div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* VIEW 2: SECTION MONOGRAPH READER */}
      {view === 'section' && (
        <SectionReader
          sections={MATH_FOUNDATIONS_SECTIONS}
          activeSection={activeSection}
          initialTab={activeTab}
          lang={lang}
          completedSections={completedSections}
          bookmarkedStatements={bookmarkedStatements}
          solvedProblems={solvedProblems}
          onSelectSection={openSection}
          onBackToOverview={() => {
            setView('overview');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onToggleComplete={(id) => toggleInList(setCompletedSections, id)}
          onToggleBookmark={(id) => toggleInList(setBookmarkedStatements, id)}
          onToggleSolved={(id) => toggleInList(setSolvedProblems, id)}
        />
      )}

      {/* VIEW 3: CURATED ENGLISH YOUTUBE VIDEO ARCHIVE */}
      {view === 'videos' && (
        <main className="vault-container">
          <div className="section-kicker">
            {lang === 'id'
              ? 'LAMPIRAN KULIAH INTERNASIONAL · BAHASA INGGRIS'
              : 'CURATED SUPPLEMENTARY LECTURES · ENGLISH'}
          </div>
          <h1 className="syllabus-heading">{t(UI_STRINGS.exploreVideos, lang)}</h1>
          <p className="syllabus-desc" style={{ maxWidth: '800px', marginBottom: '2.2rem' }}>
            {t(UI_STRINGS.videoSectionLead, lang)}
          </p>

          {MATH_FOUNDATIONS_SECTIONS.map((sec) => (
            <section key={sec.id} className="roadmap-sem-group">
              <div className="sem-banner">
                <span>
                  § {sec.roman} · {t(sec.title, lang)}
                </span>
                <button
                  type="button"
                  className="bookmark-btn"
                  style={{ background: 'rgba(247,243,234,0.1)', color: '#faf6ed', borderColor: 'rgba(209,181,126,0.45)' }}
                  onClick={() => openSection(sec.id, 'all')}
                >
                  {lang === 'id' ? 'Buka Materi' : 'Open Section'}
                </button>
              </div>
              <div className="videos-grid">
                {sec.videos.map((vid) => (
                  <VideoLectureCard key={vid.id} video={vid} lang={lang} />
                ))}
              </div>
            </section>
          ))}
        </main>
      )}

      {/* VIEW 4: THEOREM VAULT & BILINGUAL GLOSSARY */}
      {view === 'vault' && (
        <TheoremVault
          sections={MATH_FOUNDATIONS_SECTIONS}
          glossary={BILINGUAL_GLOSSARY}
          lang={lang}
          bookmarkedStatements={bookmarkedStatements}
          onToggleBookmark={(id) => toggleInList(setBookmarkedStatements, id)}
          onJumpToSection={(sectionId) => openSection(sectionId, 'theory')}
        />
      )}

      {/* VIEW 5: S1 PENDIDIKAN MATEMATIKA ROADMAP */}
      {view === 'roadmap' && (
        <RoadmapView
          courses={MATH_EDU_ROADMAP}
          lang={lang}
          onOpenActiveCourse={() => {
            setView('overview');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Footer */}
      <footer className="museum-footer">
        <div className="footer-inner">
          <div>
            <strong style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.16em', color: '#f9f5eb' }}>
              ELEMENTA
            </strong>{' '}
            ·{' '}
            {lang === 'id'
              ? 'Arsip Pendidikan Matematika S1 — Standar ITB, UI, UPI/UNY, MIT 6.042J, Stanford & Cambridge IA'
              : 'Undergraduate Mathematics Education Archive — ITB, UI, UPI/UNY, MIT 6.042J, Stanford & Cambridge IA Standard'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: '#d1b57e' }}>
            PM1101 · Bilingual ID / EN · KaTeX &amp; MER Atelier
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
