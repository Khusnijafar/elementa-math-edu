import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Lang, RoadmapCourse } from '../types/course';
import { UI_STRINGS, t } from '../i18n/ui';
import { MathText } from './MathText';

interface RoadmapViewProps {
  courses: RoadmapCourse[];
  lang: Lang;
  onOpenActiveCourse: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  courses,
  lang,
  onOpenActiveCourse,
}) => {
  const semesters = Array.from(new Set(courses.map((c) => c.semester))).sort((a, b) => a - b);

  const trackClass = (track: RoadmapCourse['track']) => {
    if (track === 'Math Education (MER/PCK)') return 'track-badge track-mer';
    if (track === 'Applied & Computing') return 'track-badge track-comp';
    return 'track-badge';
  };

  return (
    <main className="vault-container">
      <div className="section-kicker">
        {lang === 'id'
          ? 'ARSITEKTUR PROGRAM SARJANA S1 PENDIDIKAN MATEMATIKA'
          : 'B.ED. / B.SC. MATHEMATICS EDUCATION ARCHITECTURE'}
      </div>
      <h1 className="syllabus-heading">{t(UI_STRINGS.roadmapTitle, lang)}</h1>
      <p className="syllabus-desc" style={{ maxWidth: '800px', marginBottom: '2.4rem' }}>
        {t(UI_STRINGS.roadmapSubtitle, lang)}
      </p>

      {semesters.map((sem) => {
        const semCourses = courses.filter((c) => c.semester === sem);
        const totalCredits = semCourses.reduce((acc, c) => acc + c.credits, 0);
        return (
          <section key={sem} className="roadmap-sem-group">
            <div className="sem-banner">
              <span>{`SEMESTER ${sem}`}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#dfc594' }}>
                {totalCredits} {lang === 'id' ? 'SKS INTI' : 'CORE CREDITS'}
              </span>
            </div>
            <div className="roadmap-grid">
              {semCourses.map((course) => {
                const isLive = course.status === 'active';
                return (
                  <article key={course.code} className={`roadmap-card ${isLive ? 'is-live' : ''}`}>
                    <div className="card-top-row" style={{ marginBottom: 0 }}>
                      <span className="section-weeks-label">
                        {course.code} · {course.credits} {lang === 'id' ? 'SKS' : 'CR'}
                      </span>
                      {isLive ? (
                        <span className="status-pill-done">
                          <CheckCircle2 size={12} />
                          {t(UI_STRINGS.statusLive, lang)}
                        </span>
                      ) : (
                        <span className="ref-chip-light" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={11} />
                          {t(UI_STRINGS.statusPlanned, lang)}
                        </span>
                      )}
                    </div>

                    <span className={trackClass(course.track)}>{course.track}</span>

                    <h3 className="card-title" style={{ fontSize: '1.3rem', margin: '0.15rem 0 0' }}>
                      {t(course.title, lang)}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-gold)' }}>
                      {course.benchmark}
                    </div>
                    <MathText text={t(course.description, lang)} as="p" className="card-subtitle" />

                    {isLive && (
                      <div style={{ marginTop: '0.6rem' }}>
                        <button type="button" className="btn-gold" onClick={onOpenActiveCourse}>
                          <span>{lang === 'id' ? 'Buka Mata Kuliah PM1101' : 'Enter PM1101 Course'}</span>
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </main>
  );
};
