import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, BookMarked, Search } from 'lucide-react';
import { CourseSection, GlossaryEntry, Lang } from '../types/course';
import { STATEMENT_LABELS, UI_STRINGS, t } from '../i18n/ui';
import { MathText } from './MathText';

interface TheoremVaultProps {
  sections: CourseSection[];
  glossary: GlossaryEntry[];
  lang: Lang;
  bookmarkedStatements: string[];
  onToggleBookmark: (id: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

export const TheoremVault: React.FC<TheoremVaultProps> = ({
  sections,
  glossary,
  lang,
  bookmarkedStatements,
  onToggleBookmark,
  onJumpToSection,
}) => {
  const [subTab, setSubTab] = useState<'theorems' | 'glossary'>('theorems');
  const [query, setQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [savedOnly, setSavedOnly] = useState(false);

  const allStatements = useMemo(
    () =>
      sections.flatMap((sec) =>
        sec.statements.map((stmt) => ({
          stmt,
          sectionId: sec.id,
          sectionNumber: sec.number,
          sectionTitle: sec.title,
        }))
      ),
    [sections]
  );

  const filteredStatements = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStatements.filter(({ stmt, sectionId }) => {
      if (sectionFilter !== 'all' && sectionId !== sectionFilter) return false;
      if (savedOnly && !bookmarkedStatements.includes(stmt.id)) return false;
      if (!q) return true;
      const hay = `${stmt.code} ${stmt.title.id} ${stmt.title.en} ${stmt.statement.id} ${stmt.statement.en} ${stmt.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allStatements, bookmarkedStatements, query, savedOnly, sectionFilter]);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary.filter((g) => {
      if (sectionFilter !== 'all' && g.sectionId !== sectionFilter) return false;
      if (!q) return true;
      const hay = `${g.termEn} ${g.termId} ${g.definition.id} ${g.definition.en}`.toLowerCase();
      return hay.includes(q);
    });
  }, [glossary, query, sectionFilter]);

  return (
    <main className="vault-container">
      <div className="section-kicker">
        {lang === 'id' ? 'REFERENSI CEPAT · PM1101 DASAR-DASAR MATEMATIKA' : 'QUICK REFERENCE · PM1101 FOUNDATIONS OF MATHEMATICS'}
      </div>
      <h1 className="syllabus-heading">{t(UI_STRINGS.navVault, lang)}</h1>
      <p className="syllabus-desc" style={{ maxWidth: '780px' }}>
        {lang === 'id'
          ? 'Telusuri seluruh aksioma, definisi formal, teorema berbukti, kerangka MER/PCK (Tall & Vinner, APOS, Harel–Sowder), dan glosarium istilah Pendidikan Matematika dwibahasa (Indonesia ↔ Inggris).'
          : 'Search every axiom, formal definition, proved theorem, MER/PCK framework (Tall & Vinner, APOS, Harel–Sowder), and bilingual Mathematics Education glossary (English ↔ Indonesian).'}
      </p>

      <div className="section-tabs" style={{ marginTop: '1.5rem', marginBottom: 0 }}>
        <button
          type="button"
          className={`tab-btn ${subTab === 'theorems' ? 'active' : ''}`}
          onClick={() => setSubTab('theorems')}
        >
          <BookMarked size={14} />
          <span>{t(UI_STRINGS.vaultTheoremsTab, lang)}</span>
          <span className="tab-count">{allStatements.length}</span>
        </button>
        <button
          type="button"
          className={`tab-btn ${subTab === 'glossary' ? 'active' : ''}`}
          onClick={() => setSubTab('glossary')}
        >
          <span>{t(UI_STRINGS.vaultGlossaryTab, lang)}</span>
          <span className="tab-count">{glossary.length}</span>
        </button>
      </div>

      <div className="vault-controls">
        <div className="search-input-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_STRINGS.searchPlaceholder, lang)}
            className="atelier-input"
          />
        </div>

        <select
          value={sectionFilter}
          onChange={(e) => setSectionFilter(e.target.value)}
          className="atelier-input"
          style={{ flex: '0 1 260px', paddingLeft: '0.9rem' }}
          aria-label="Filter by section"
        >
          <option value="all">{t(UI_STRINGS.allSections, lang)}</option>
          {sections.map((sec) => (
            <option key={sec.id} value={sec.id}>
              § {sec.roman} · {t(sec.title, lang)}
            </option>
          ))}
        </select>

        {subTab === 'theorems' && (
          <button
            type="button"
            className={`bookmark-btn ${savedOnly ? 'saved' : ''}`}
            style={{ padding: '0.68rem 1rem', fontSize: '0.82rem' }}
            onClick={() => setSavedOnly((v) => !v)}
          >
            <Bookmark size={14} />
            <span>
              {t(UI_STRINGS.savedOnly, lang)} ({bookmarkedStatements.length})
            </span>
          </button>
        )}
      </div>

      {subTab === 'theorems' ? (
        filteredStatements.length === 0 ? (
          <div className="prose-card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            {t(UI_STRINGS.noResults, lang)}
          </div>
        ) : (
          <div className="statement-stack">
            {filteredStatements.map(({ stmt, sectionId, sectionNumber }) => {
              const saved = bookmarkedStatements.includes(stmt.id);
              return (
                <article key={stmt.id} className={`statement-card kind-${stmt.kind}`}>
                  <div className="statement-header">
                    <div className="statement-title-wrap">
                      <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <span className="statement-badge">
                          {STATEMENT_LABELS[stmt.kind][lang]} · {stmt.code}
                        </span>
                        <span className="ref-chip-light">Section {sectionNumber}</span>
                      </div>
                      <h3 className="statement-title">
                        <MathText text={t(stmt.title, lang)} />
                      </h3>
                    </div>
                    <div style={{ display: 'flex', gap: '0.45rem' }}>
                      <button
                        type="button"
                        className={`bookmark-btn ${saved ? 'saved' : ''}`}
                        onClick={() => onToggleBookmark(stmt.id)}
                      >
                        <Bookmark size={13} />
                        <span>{saved ? t(UI_STRINGS.bookmarked, lang) : t(UI_STRINGS.bookmark, lang)}</span>
                      </button>
                      <button
                        type="button"
                        className="bookmark-btn"
                        onClick={() => onJumpToSection(sectionId)}
                      >
                        <span>{t(UI_STRINGS.jumpToSection, lang)}</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                  <MathText text={t(stmt.statement, lang)} as="div" className="statement-body" />
                </article>
              );
            })}
          </div>
        )
      ) : filteredGlossary.length === 0 ? (
        <div className="prose-card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          {t(UI_STRINGS.noResults, lang)}
        </div>
      ) : (
        <div className="glossary-grid">
          {filteredGlossary.map((entry) => (
            <article key={entry.id} className="glossary-card">
              <div className="glossary-head">
                <h3 className="glossary-term">{lang === 'id' ? entry.termId : entry.termEn}</h3>
                <span className="glossary-alt">{lang === 'id' ? entry.termEn : entry.termId}</span>
              </div>
              {entry.symbol && (
                <div style={{ marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>
                  <MathText text={`$${entry.symbol}$`} />
                </div>
              )}
              <div style={{ marginBottom: '0.85rem' }}>
                <MathText text={t(entry.definition, lang)} as="p" className="card-subtitle" />
              </div>
              <button
                type="button"
                className="bookmark-btn"
                onClick={() => onJumpToSection(entry.sectionId)}
              >
                <span>{t(UI_STRINGS.jumpToSection, lang)}</span>
                <ArrowUpRight size={13} />
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};
