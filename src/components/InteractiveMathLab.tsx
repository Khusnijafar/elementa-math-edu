import React, { useMemo, useState } from 'react';
import { CheckCircle2, FlaskConical, RefreshCw, Sparkles } from 'lucide-react';
import { LabType, Lang } from '../types/course';
import { MathText } from './MathText';

interface InteractiveMathLabProps {
  labId: LabType;
  lang: Lang;
}

/* ==================== LAB 1: LOGIC TRUTH-TABLE & WASON SELECTION LAB ==================== */
interface FormulaPreset {
  id: string;
  label: { id: string; en: string };
  lhsTex: string;
  rhsTex: string;
  evalLhs: (p: boolean, q: boolean) => boolean;
  evalRhs: (p: boolean, q: boolean) => boolean;
  note: { id: string; en: string };
}

const FORMULA_PRESETS: FormulaPreset[] = [
  {
    id: 'contrapositive',
    label: { id: 'Implikasi vs. Kontraposisi', en: 'Implication vs. Contrapositive' },
    lhsTex: 'P \\to Q',
    rhsTex: '\\neg Q \\to \\neg P',
    evalLhs: (p, q) => !p || q,
    evalRhs: (p, q) => q || !p,
    note: {
      id: 'Identik di seluruh 4 baris! Baris emas menandai **kebenaran kosong (vacuous truth)** ketika hipotesis $P = F$.',
      en: 'Identical across all 4 rows! Gold-framed rows highlight **vacuous truth** when antecedent $P = F$.',
    },
  },
  {
    id: 'converse',
    label: { id: 'Implikasi vs. Konvers (Jebakan!)', en: 'Implication vs. Converse (Trap!)' },
    lhsTex: 'P \\to Q',
    rhsTex: 'Q \\to P',
    evalLhs: (p, q) => !p || q,
    evalRhs: (p, q) => !q || p,
    note: {
      id: 'Tidak ekuivalen! Perhatikan baris $(P=T, Q=F)$ dan $(P=F, Q=T)$ yang berlawanan nilai — inilah akar kesesatan *Affirming the Consequent*.',
      en: 'NOT equivalent! Notice rows $(P=T, Q=F)$ and $(P=F, Q=T)$ disagree — the exact root of the *Affirming the Consequent* fallacy.',
    },
  },
  {
    id: 'demorgan-1',
    label: { id: 'Hukum De Morgan I', en: 'De Morgan Law I' },
    lhsTex: '\\neg(P \\land Q)',
    rhsTex: '\\neg P \\lor \\neg Q',
    evalLhs: (p, q) => !(p && q),
    evalRhs: (p, q) => !p || !q,
    note: {
      id: 'Ekuivalen secara logis! Menegasikan konjungsi membalik $\\land$ menjadi $\\lor$.',
      en: 'Logically equivalent! Negating a conjunction flips $\\land$ into $\\lor$.',
    },
  },
  {
    id: 'neg-imp',
    label: { id: 'Negasi Implikasi (Counterexample)', en: 'Negation of Conditional' },
    lhsTex: '\\neg(P \\to Q)',
    rhsTex: 'P \\land \\neg Q',
    evalLhs: (p, q) => !(!p || q),
    evalRhs: (p, q) => p && !q,
    note: {
      id: 'Negasi implikasi bukanlah implikasi lain, melainkan **satu contoh penyangkal** di mana $P$ benar tetapi $Q$ salah!',
      en: 'The negation of a conditional is not another conditional, but a **single counterexample** where $P$ holds while $Q$ fails!',
    },
  },
  {
    id: 'peirce',
    label: { id: 'Hukum Peirce (Tautologi)', en: 'Peirce’s Law (Tautology)' },
    lhsTex: '((P \\to Q) \\to P) \\to P',
    rhsTex: 'T',
    evalLhs: (p, q) => !(!(!p || q) || p) || p,
    evalRhs: () => true,
    note: {
      id: 'Tautologi klasik (benar di seluruh 4 valuasi), sebagaimana dibuktikan secara aljabar pada Contoh 1.2.',
      en: 'A classical tautology (true on all 4 rows), proven algebraically in Worked Proof Ex 1.2.',
    },
  },
];

const LogicWasonLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [subMode, setSubMode] = useState<'table' | 'wason'>('wason');
  const [presetId, setPresetId] = useState<string>('contrapositive');
  const [wasonContext, setWasonContext] = useState<'abstract' | 'rme'>('abstract');
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [checkedWason, setCheckedWason] = useState(false);

  const preset = FORMULA_PRESETS.find((p) => p.id === presetId) ?? FORMULA_PRESETS[0];
  const rows = [
    { p: true, q: true },
    { p: true, q: false },
    { p: false, q: true },
    { p: false, q: false },
  ];
  const isEquivalent = rows.every((r) => preset.evalLhs(r.p, r.q) === preset.evalRhs(r.p, r.q));

  const cards =
    wasonContext === 'abstract'
      ? [
          { id: 'P', face: 'A', role: lang === 'id' ? 'Vokal (P)' : 'Vowel (P)' },
          { id: 'notP', face: 'K', role: lang === 'id' ? 'Konsonan (¬P)' : 'Consonant (¬P)' },
          { id: 'Q', face: '4', role: lang === 'id' ? 'Genap (Q)' : 'Even (Q)' },
          { id: 'notQ', face: '7', role: lang === 'id' ? 'Ganjil (¬Q)' : 'Odd (¬Q)' },
        ]
      : [
          { id: 'P', face: '🔬', role: lang === 'id' ? 'Pakai Laser (P)' : 'Uses Laser (P)' },
          { id: 'notP', face: '📖', role: lang === 'id' ? 'Baca Buku (¬P)' : 'Reads Book (¬P)' },
          { id: 'Q', face: '🪪', role: lang === 'id' ? 'Punya Lisensi (Q)' : 'Has License (Q)' },
          { id: 'notQ', face: '🚫', role: lang === 'id' ? 'Tanpa Lisensi (¬Q)' : 'No License (¬Q)' },
        ];

  const toggleCard = (id: string) => {
    setCheckedWason(false);
    setSelectedCards((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };

  const isExactWasonCorrect =
    selectedCards.length === 2 && selectedCards.includes('P') && selectedCards.includes('notQ');

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <div className="lab-kicker">
            <FlaskConical size={12} style={{ verticalAlign: '-1px', marginRight: '5px' }} />
            {lang === 'id' ? 'LABORATORIUM INTERAKTIF § I · LOGIKA & KOGNISI' : 'INTERACTIVE LAB § I · LOGIC & COGNITION'}
          </div>
          <h3 className="lab-title">
            {lang === 'id'
              ? 'Simulator Eksperimen Wason & Verifikator Tabel Kebenaran'
              : 'Wason Selection Experiment & Truth-Table Equivalence Studio'}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button
            type="button"
            className={`lab-pill-btn ${subMode === 'wason' ? 'active' : ''}`}
            onClick={() => setSubMode('wason')}
          >
            {lang === 'id' ? '1. Eksperimen Wason' : '1. Wason Selection Task'}
          </button>
          <button
            type="button"
            className={`lab-pill-btn ${subMode === 'table' ? 'active' : ''}`}
            onClick={() => setSubMode('table')}
          >
            {lang === 'id' ? '2. Tabel Kebenaran' : '2. Truth Table Studio'}
          </button>
        </div>
      </div>

      <div className="lab-body">
        {subMode === 'wason' ? (
          <div>
            <div className="lab-mode-row">
              <button
                type="button"
                className={`lab-pill-btn ${wasonContext === 'abstract' ? 'active' : ''}`}
                onClick={() => {
                  setWasonContext('abstract');
                  setSelectedCards([]);
                  setCheckedWason(false);
                }}
              >
                {lang === 'id' ? 'Mode Abstrak (Wason 1966)' : 'Abstract Mode (Wason 1966)'}
              </button>
              <button
                type="button"
                className={`lab-pill-btn ${wasonContext === 'rme' ? 'active' : ''}`}
                onClick={() => {
                  setWasonContext('rme');
                  setSelectedCards([]);
                  setCheckedWason(false);
                }}
              >
                {lang === 'id' ? 'Mode Konteks Realistik (Freudenthal RME)' : 'Realistic Context (Freudenthal RME)'}
              </button>
            </div>

            <div className="example-problem" style={{ marginBottom: '0.85rem' }}>
              {wasonContext === 'abstract' ? (
                <MathText
                  text={
                    lang === 'id'
                      ? '**Aturan ($P \\to Q$):** *"Jika sebuah kartu memiliki **huruf vokal** di satu sisi, maka sisi baliknya memiliki **bilangan genap**."* Pilih **tepat kartu-kartu minimum** yang WAJIB Anda balik untuk menguji apakah aturan dilanggar!'
                      : '**Rule ($P \\to Q$):** *"If a card displays a **vowel** on one side, then its reverse side displays an **even number**."* Select the **exact minimal cards** you MUST flip to verify the rule!'
                  }
                />
              ) : (
                <MathText
                  text={
                    lang === 'id'
                      ? '**Aturan Konteks RME ($P \\to Q$):** *"Jika seorang mahasiswa **mengoperasikan laser optik** ($P$), maka ia wajib **memiliki lisensi keselamatan** ($Q$)."* Pilih kartu/mahasiswa mana saja yang WAJIB diperiksa agar tidak ada pelanggaran!'
                      : '**Realistic RME Rule ($P \\to Q$):** *"If a student **operates the optical laser** ($P$), they must **hold a safety license** ($Q$)."* Select the exact cards you MUST inspect to catch any violation!'
                  }
                />
              )}
            </div>

            <div className="wason-cards-grid">
              {cards.map((card) => {
                const active = selectedCards.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`wason-card ${active ? 'selected' : ''}`}
                    onClick={() => toggleCard(card.id)}
                  >
                    <span className="wason-face">{card.face}</span>
                    <span className="wason-sub">{card.role}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn-gold" onClick={() => setCheckedWason(true)}>
                <CheckCircle2 size={15} />
                <span>{lang === 'id' ? 'Verifikasi Pilihan' : 'Verify Selection'}</span>
              </button>
              <button
                type="button"
                className="subtle-btn"
                onClick={() => {
                  setSelectedCards([]);
                  setCheckedWason(false);
                }}
              >
                <RefreshCw size={14} />
                <span>Reset</span>
              </button>
            </div>

            {checkedWason && (
              <div className="lab-verdict-box">
                {isExactWasonCorrect ? (
                  <MathText
                    text={
                      lang === 'id'
                        ? '**Tepat Sempurna! ($P$ dan $\\neg Q$)** — Anda memilih kartu pertama ($P$: wajib dicek agar baliknya bukan $\\neg Q$, *Modus Ponens*) dan kartu keempat ($\\neg Q$: wajib dicek agar baliknya bukan $P$, **Modus Tollens / Kontraposisi**)! Kartu $K$ ($\\neg P$) bersifat *vacuously true*, sedangkan kartu $4$ ($Q$) tidak dapat melanggar $P \\to Q$ apa pun baliknya.'
                        : '**Exact Logical Match! ($P$ and $\\neg Q$)** — You flipped the $P$ card (to verify its back is not $\\neg Q$, *Modus Ponens*) and the $\\neg Q$ card (to verify its back is not $P$, **Modus Tollens / Contrapositive**)! The $\\neg P$ card is vacuously safe, and the $Q$ card can never falsify $P \\to Q$.'
                    }
                  />
                ) : (
                  <MathText
                    text={
                      lang === 'id'
                        ? '**Diagnosis Kognitif MER:** Ingat bahwa $P \\to Q$ **hanya bisa dilanggar** oleh pasangan $(P = T \\land Q = F)$. Karena itu, Anda wajib memeriksa **$P$** (kartu ke-1) dan **$\\neg Q$** (kartu ke-4). Memilih kartu ke-3 ($Q$) adalah bias konfirmasi (*Affirming the Consequent*) — coba ganti ke **Mode Konteks Realistik (RME)** untuk merasakan betapa intuisi Anda langsung mengenali kartu ke-4!'
                        : '**MER Cognitive Diagnostic:** Remember $P \\to Q$ is **falsified solely** by $(P = T \\land Q = F)$. Hence you must test **$P$** (card 1) and **$\\neg Q$** (card 4). Picking card 3 ($Q$) reflects confirmation bias (*Affirming the Consequent*) — switch to **Realistic Context (RME)** to experience how contextual framing unlocks Modus Tollens instantly!'
                    }
                  />
                )}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="lab-mode-row">
              {FORMULA_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`lab-pill-btn ${presetId === p.id ? 'active' : ''}`}
                  onClick={() => setPresetId(p.id)}
                >
                  {p.label[lang]}
                </button>
              ))}
            </div>

            <table className="truth-table">
              <thead>
                <tr>
                  <th>P</th>
                  <th>Q</th>
                  <th>
                    <MathText text={`$${preset.lhsTex}$`} />
                  </th>
                  <th>
                    <MathText text={`$${preset.rhsTex}$`} />
                  </th>
                  <th>{lang === 'id' ? 'Cocok?' : 'Match?'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => {
                  const l = preset.evalLhs(r.p, r.q);
                  const rh = preset.evalRhs(r.p, r.q);
                  const match = l === rh;
                  const highlightVacuous = (presetId === 'contrapositive' || presetId === 'converse') && !r.p;
                  return (
                    <tr key={idx} className={highlightVacuous ? 'row-vacuous' : ''}>
                      <td className={r.p ? 'val-t' : 'val-f'}>{r.p ? 'T' : 'F'}</td>
                      <td className={r.q ? 'val-t' : 'val-f'}>{r.q ? 'T' : 'F'}</td>
                      <td className={l ? 'val-t' : 'val-f'}>{l ? 'T' : 'F'}</td>
                      <td className={rh ? 'val-t' : 'val-f'}>{rh ? 'T' : 'F'}</td>
                      <td>{match ? '✓' : '✗'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="lab-verdict-box">
              <strong style={{ color: isEquivalent ? 'var(--accent-emerald)' : 'var(--accent-crimson)' }}>
                {isEquivalent
                  ? lang === 'id'
                    ? '✓ EKUIVALEN SECARA LOGIS (≡) — '
                    : '✓ LOGICALLY EQUIVALENT (≡) — '
                  : lang === 'id'
                    ? '✗ TIDAK EKUIVALEN (≢) — '
                    : '✗ NOT EQUIVALENT (≢) — '}
              </strong>
              <MathText text={preset.note[lang]} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== LAB 2: VENN DIAGRAM & POWER SET STUDIO ==================== */
const SET_U = [1, 2, 3, 4, 5, 6, 7, 8];
const SET_A = new Set([1, 2, 3, 4]);
const SET_B = new Set([3, 4, 5, 6]);

type VennOp = 'union' | 'inter' | 'diff' | 'symdiff' | 'demorgan1' | 'demorgan2';

const VENN_OPS: Record<
  VennOp,
  {
    label: string;
    tex: string;
    test: (inA: boolean, inB: boolean) => boolean;
    note: { id: string; en: string };
  }
> = {
  union: {
    label: 'A ∪ B',
    tex: 'A \\cup B = \\{x \\in U \\mid x \\in A \\lor x \\in B\\}',
    test: (a, b) => a || b,
    note: {
      id: 'Gabungan inklusif: semua elemen yang berada di $A$, di $B$, atau di keduanya.',
      en: 'Inclusive union: all elements belonging to $A$, $B$, or both.',
    },
  },
  inter: {
    label: 'A ∩ B',
    tex: 'A \\cap B = \\{x \\in U \\mid x \\in A \\land x \\in B\\}',
    test: (a, b) => a && b,
    note: {
      id: 'Irisan: hanya elemen yang memenuhi keanggotaan di kedua himpunan sekaligus.',
      en: 'Intersection: solely elements belonging simultaneously to both sets.',
    },
  },
  diff: {
    label: 'A \\ B',
    tex: 'A \\setminus B = A \\cap B^c',
    test: (a, b) => a && !b,
    note: {
      id: 'Selisih relatif: elemen di $A$ yang tidak termasuk $B$ (perhatikan $A \\setminus B \\neq B \\setminus A$).',
      en: 'Relative difference: elements in $A$ outside $B$ (non-commutative).',
    },
  },
  symdiff: {
    label: 'A △ B',
    tex: 'A \\triangle B = (A \\setminus B) \\cup (B \\setminus A) = (A \\cup B) \\setminus (A \\cap B)',
    test: (a, b) => a !== b,
    note: {
      id: 'Selisih simetris (XOR himpunan): tepat di salah satu dari $A$ atau $B$, tidak di irisannya.',
      en: 'Symmetric difference (set XOR): in exactly one of $A$ or $B$, excluding their overlap.',
    },
  },
  demorgan1: {
    label: '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ',
    tex: '(A \\cup B)^c = A^c \\cap B^c',
    test: (a, b) => !(a || b),
    note: {
      id: 'Hukum De Morgan I: wilayah luar kedua lingkaran tepat merupakan irisan dari luar $A$ dan luar $B$.',
      en: 'De Morgan Law I: the region outside both circles equals the intersection of outside-$A$ and outside-$B$.',
    },
  },
  demorgan2: {
    label: '(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ',
    tex: '(A \\cap B)^c = A^c \\cup B^c',
    test: (a, b) => !(a && b),
    note: {
      id: 'Hukum De Morgan II: seluruh semesta $U$ kecuali wilayah irisan tengah $A \\cap B$.',
      en: 'De Morgan Law II: the entire universe $U$ minus the central overlap $A \\cap B$.',
    },
  },
};

const VennAlgebraLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [subMode, setSubMode] = useState<'venn' | 'powerset'>('venn');
  const [op, setOp] = useState<VennOp>('symdiff');
  const [baseElems, setBaseElems] = useState<string[]>(['a', 'b', 'c']);

  const curOp = VENN_OPS[op];
  const resultElements = SET_U.filter((x) => curOp.test(SET_A.has(x), SET_B.has(x)));

  // 4 mutually exclusive atomic Venn regions:
  const regOut = curOp.test(false, false);
  const regOnlyA = curOp.test(true, false);
  const regBoth = curOp.test(true, true);
  const regOnlyB = curOp.test(false, true);

  const subsets = useMemo(() => {
    const out: string[][] = [[]];
    for (const el of baseElems) {
      const len = out.length;
      for (let i = 0; i < len; i++) {
        out.push([...out[i], el]);
      }
    }
    return out.sort((x, y) => x.length - y.length);
  }, [baseElems]);

  const toggleElem = (el: string) => {
    setBaseElems((prev) => (prev.includes(el) ? prev.filter((x) => x !== el) : [...prev, el].sort()));
  };

  const activeFill = 'rgba(201, 169, 110, 0.56)';
  const idleFill = 'rgba(201, 169, 110, 0.06)';

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <div className="lab-kicker">
            <FlaskConical size={12} style={{ verticalAlign: '-1px', marginRight: '5px' }} />
            {lang === 'id' ? 'LABORATORIUM INTERAKTIF § II · ALJABAR HIMPUNAN' : 'INTERACTIVE LAB § II · SET ALGEBRA'}
          </div>
          <h3 className="lab-title">
            {lang === 'id'
              ? 'Studio Diagram Venn Boolean & Pembangkit Himpunan Kuasa P(S)'
              : 'Boolean Venn Studio & Live Power Set P(S) Explorer'}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button
            type="button"
            className={`lab-pill-btn ${subMode === 'venn' ? 'active' : ''}`}
            onClick={() => setSubMode('venn')}
          >
            {lang === 'id' ? '1. Aljabar Venn' : '1. Venn Algebra'}
          </button>
          <button
            type="button"
            className={`lab-pill-btn ${subMode === 'powerset' ? 'active' : ''}`}
            onClick={() => setSubMode('powerset')}
          >
            {lang === 'id' ? '2. Himpunan Kuasa P(S)' : '2. Power Set P(S)'}
          </button>
        </div>
      </div>

      <div className="lab-body">
        {subMode === 'venn' ? (
          <div>
            <div className="lab-mode-row">
              {(Object.keys(VENN_OPS) as VennOp[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`lab-pill-btn ${op === key ? 'active' : ''}`}
                  onClick={() => setOp(key)}
                >
                  {VENN_OPS[key].label}
                </button>
              ))}
            </div>

            <div className="venn-grid">
              <div className="venn-svg-stage">
                <svg viewBox="0 0 360 220" width="100%" role="img" aria-label="Interactive Venn Diagram">
                  <defs>
                    <clipPath id="clipA">
                      <circle cx="140" cy="112" r="70" />
                    </clipPath>
                    <clipPath id="clipB">
                      <circle cx="220" cy="112" r="70" />
                    </clipPath>
                    <mask id="maskOnlyA">
                      <rect width="360" height="220" fill="white" />
                      <circle cx="220" cy="112" r="70" fill="black" />
                    </mask>
                    <mask id="maskOnlyB">
                      <rect width="360" height="220" fill="white" />
                      <circle cx="140" cy="112" r="70" fill="black" />
                    </mask>
                    <mask id="maskOutside">
                      <rect width="360" height="220" fill="white" />
                      <circle cx="140" cy="112" r="70" fill="black" />
                      <circle cx="220" cy="112" r="70" fill="black" />
                    </mask>
                  </defs>

                  {/* Universe box */}
                  <rect
                    x="10"
                    y="10"
                    width="340"
                    height="200"
                    rx="8"
                    fill={regOut ? activeFill : idleFill}
                    mask="url(#maskOutside)"
                  />
                  <rect
                    x="10"
                    y="10"
                    width="340"
                    height="200"
                    rx="8"
                    fill="none"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.6"
                  />

                  {/* Only A */}
                  <circle
                    cx="140"
                    cy="112"
                    r="70"
                    fill={regOnlyA ? activeFill : idleFill}
                    mask="url(#maskOnlyA)"
                  />
                  {/* Only B */}
                  <circle
                    cx="220"
                    cy="112"
                    r="70"
                    fill={regOnlyB ? activeFill : idleFill}
                    mask="url(#maskOnlyB)"
                  />
                  {/* A intersect B */}
                  <g clipPath="url(#clipA)">
                    <circle cx="220" cy="112" r="70" fill={regBoth ? activeFill : idleFill} />
                  </g>

                  {/* Circle strokes */}
                  <circle cx="140" cy="112" r="70" fill="none" stroke="var(--text-primary)" strokeWidth="1.8" />
                  <circle cx="220" cy="112" r="70" fill="none" stroke="var(--text-primary)" strokeWidth="1.8" />

                  {/* Labels & Concrete Elements */}
                  <text x="24" y="32" fontSize="13" fontWeight="700" fill="var(--accent-gold)">
                    U
                  </text>
                  <text x="92" y="64" fontSize="14" fontWeight="700" fill="var(--text-primary)">
                    A
                  </text>
                  <text x="258" y="64" fontSize="14" fontWeight="700" fill="var(--text-primary)">
                    B
                  </text>
                  <text x="108" y="116" fontSize="13" fontFamily="monospace" fill="var(--text-primary)">
                    1, 2
                  </text>
                  <text x="167" y="116" fontSize="13" fontFamily="monospace" fontWeight="700" fill="var(--text-primary)">
                    3, 4
                  </text>
                  <text x="234" y="116" fontSize="13" fontFamily="monospace" fill="var(--text-primary)">
                    5, 6
                  </text>
                  <text x="296" y="194" fontSize="13" fontFamily="monospace" fill="var(--text-muted)">
                    7, 8
                  </text>
                </svg>
              </div>

              <div>
                <div style={{ marginBottom: '0.85rem' }}>
                  <MathText text={`$$${curOp.tex}$$`} />
                </div>
                <div className="intuition-box" style={{ marginTop: 0 }}>
                  <span className="intuition-label">
                    {lang === 'id' ? 'Evaluasi Konkret pada U = {1..8}' : 'Concrete Evaluation on U = {1..8}'}
                  </span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', marginBottom: '0.45rem' }}>
                    A = {'{1, 2, 3, 4}'}, &nbsp; B = {'{3, 4, 5, 6}'}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.94rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                    ⇒ {resultElements.length ? `{ ${resultElements.join(', ')} }` : '∅'} &nbsp; (|·| = {resultElements.length})
                  </div>
                </div>
                <div className="lab-verdict-box">
                  <MathText text={curOp.note[lang]} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
              {lang === 'id'
                ? 'Aktifkan atau nonaktifkan elemen himpunan dasar S untuk mengamati pertumbuhan eksponensial |P(S)| = 2^|S|:'
                : 'Toggle elements in the base set S to observe the exponential growth |P(S)| = 2^|S|:'}
            </p>
            <div className="lab-mode-row">
              {['a', 'b', 'c', 'd'].map((el) => {
                const on = baseElems.includes(el);
                return (
                  <button
                    key={el}
                    type="button"
                    className={`lab-pill-btn ${on ? 'active' : ''}`}
                    onClick={() => toggleElem(el)}
                  >
                    {on ? `✓ ${el} ∈ S` : `+ ${el}`}
                  </button>
                );
              })}
            </div>

            <div className="lab-verdict-box" style={{ marginTop: 0 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', marginBottom: '0.7rem', color: 'var(--accent-gold)' }}>
                S = {baseElems.length ? `{ ${baseElems.join(', ')} }` : '∅'} &nbsp;·&nbsp; |S| = {baseElems.length} &nbsp;·&nbsp; |P(S)| = 2^{baseElems.length} = {subsets.length}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {subsets.map((sub, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      padding: '0.26rem 0.62rem',
                      borderRadius: '4px',
                      border: '1px solid var(--border-gold)',
                      background: 'var(--bg-surface)',
                    }}
                  >
                    {sub.length ? `{${sub.join(', ')}}` : '∅'}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== LAB 3: BIJECTION STUDIO & CANTOR DIAGONALIZATION ==================== */
const INITIAL_CANTOR_GRID: number[][] = [
  [3, 1, 4, 1, 5, 9],
  [5, 5, 0, 2, 8, 1],
  [7, 2, 5, 8, 3, 6],
  [0, 9, 1, 4, 7, 2],
  [8, 6, 3, 5, 5, 0],
  [2, 4, 7, 1, 9, 3],
];

const BijectionCantorLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [subMode, setSubMode] = useState<'mapping' | 'cantor'>('mapping');
  const [codomainSize, setCodomainSize] = useState<3 | 4 | 5>(4);
  const [mapping, setMapping] = useState<number[]>([0, 1, 2, 3]); // domain {1,2,3,4} -> codomain index
  const [grid, setGrid] = useState<number[][]>(INITIAL_CANTOR_GRID);

  const domainLabels = ['1', '2', '3', '4'];
  const codomainLabels = ['a', 'b', 'c', 'd', 'e'].slice(0, codomainSize);

  const safeMap = mapping.map((v) => Math.min(v, codomainSize - 1));
  const counts = Array.from({ length: codomainSize }, (_, idx) => safeMap.filter((v) => v === idx).length);
  const isInjective = counts.every((c) => c <= 1);
  const isSurjective = counts.every((c) => c >= 1);
  const isBijective = isInjective && isSurjective;

  const setPresetMap = (kind: 'bij' | 'inj' | 'surj' | 'const') => {
    if (kind === 'bij') {
      setCodomainSize(4);
      setMapping([0, 2, 1, 3]);
    } else if (kind === 'inj') {
      setCodomainSize(5);
      setMapping([0, 1, 3, 4]);
    } else if (kind === 'surj') {
      setCodomainSize(3);
      setMapping([0, 1, 2, 1]);
    } else {
      setCodomainSize(4);
      setMapping([1, 1, 1, 1]);
    }
  };

  const diagonalDigits = grid.map((row, idx) => row[idx]);
  const counterDigits = diagonalDigits.map((d) => (d === 5 ? 4 : 5));

  const cycleDigit = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((val, ci) => (ci === c ? (val + 1) % 10 : val)) : row))
    );
  };

  const randomizeGrid = () => {
    setGrid(
      Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)))
    );
  };

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <div className="lab-kicker">
            <FlaskConical size={12} style={{ verticalAlign: '-1px', marginRight: '5px' }} />
            {lang === 'id' ? 'LABORATORIUM INTERAKTIF § VI · FUNGSI & KARDINALITAS' : 'INTERACTIVE LAB § VI · FUNCTIONS & INFINITY'}
          </div>
          <h3 className="lab-title">
            {lang === 'id'
              ? 'Studio Pemetaan Bijeksi & Mesin Diagonalisasi Cantor'
              : 'Bijection Mapping Studio & Cantor Diagonalization Machine'}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button
            type="button"
            className={`lab-pill-btn ${subMode === 'mapping' ? 'active' : ''}`}
            onClick={() => setSubMode('mapping')}
          >
            {lang === 'id' ? '1. Injeksi–Surjeksi–Bijeksi' : '1. Bijection Studio'}
          </button>
          <button
            type="button"
            className={`lab-pill-btn ${subMode === 'cantor' ? 'active' : ''}`}
            onClick={() => setSubMode('cantor')}
          >
            {lang === 'id' ? '2. Diagonalisasi Cantor' : '2. Cantor Diagonalization'}
          </button>
        </div>
      </div>

      <div className="lab-body">
        {subMode === 'mapping' ? (
          <div>
            <div className="lab-mode-row">
              <button type="button" className="lab-pill-btn" onClick={() => setPresetMap('bij')}>
                {lang === 'id' ? 'Preset: Bijektif' : 'Preset: Bijective'}
              </button>
              <button type="button" className="lab-pill-btn" onClick={() => setPresetMap('inj')}>
                {lang === 'id' ? 'Preset: Injektif Saja' : 'Preset: Injective Only'}
              </button>
              <button type="button" className="lab-pill-btn" onClick={() => setPresetMap('surj')}>
                {lang === 'id' ? 'Preset: Surjektif Saja' : 'Preset: Surjective Only'}
              </button>
              <button type="button" className="lab-pill-btn" onClick={() => setPresetMap('const')}>
                {lang === 'id' ? 'Preset: Konstan' : 'Preset: Constant Map'}
              </button>
              <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                |B|:
                {([3, 4, 5] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`lab-pill-btn ${codomainSize === sz ? 'active' : ''}`}
                    style={{ padding: '0.25rem 0.62rem' }}
                    onClick={() => setCodomainSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </span>
            </div>

            <div className="bijection-stage">
              <div className="venn-svg-stage">
                <svg viewBox="0 0 380 245" width="100%" role="img" aria-label="Function arrow diagram">
                  {/* Domain & Codomain ovals */}
                  <ellipse cx="90" cy="130" rx="58" ry="96" fill="rgba(169,137,82,0.08)" stroke="var(--accent-gold)" strokeWidth="1.5" />
                  <ellipse cx="290" cy="130" rx="58" ry="96" fill="rgba(169,137,82,0.08)" stroke="var(--accent-gold)" strokeWidth="1.5" />
                  <text x="90" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent-gold)">
                    Domain A (|A|=4)
                  </text>
                  <text x="290" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent-gold)">
                    Codomain B (|B|={codomainSize})
                  </text>

                  {/* Arrows */}
                  {domainLabels.map((_, i) => {
                    const y1 = 68 + i * 42;
                    const targetIdx = safeMap[i];
                    const spacing = codomainSize === 3 ? 58 : codomainSize === 4 ? 42 : 34;
                    const yStart = codomainSize === 3 ? 72 : codomainSize === 4 ? 68 : 62;
                    const y2 = yStart + targetIdx * spacing;
                    const collision = counts[targetIdx] > 1;
                    return (
                      <g key={i}>
                        <line
                          x1="108"
                          y1={y1}
                          x2="266"
                          y2={y2}
                          stroke={collision ? 'var(--accent-crimson)' : 'var(--accent-gold)'}
                          strokeWidth="2.1"
                          opacity="0.9"
                        />
                        <circle cx="266" cy={y2} r="3.2" fill={collision ? 'var(--accent-crimson)' : 'var(--accent-gold)'} />
                      </g>
                    );
                  })}

                  {/* Domain nodes */}
                  {domainLabels.map((lbl, i) => {
                    const y = 68 + i * 42;
                    return (
                      <g key={lbl}>
                        <circle cx="90" cy={y} r="15" fill="var(--bg-obsidian)" stroke="var(--accent-gold)" strokeWidth="1.4" />
                        <text x="90" y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#faf6ed">
                          {lbl}
                        </text>
                      </g>
                    );
                  })}

                  {/* Codomain nodes */}
                  {codomainLabels.map((lbl, j) => {
                    const spacing = codomainSize === 3 ? 58 : codomainSize === 4 ? 42 : 34;
                    const yStart = codomainSize === 3 ? 72 : codomainSize === 4 ? 68 : 62;
                    const y = yStart + j * spacing;
                    const hit = counts[j];
                    return (
                      <g key={lbl}>
                        <circle
                          cx="290"
                          cy={y}
                          r="15"
                          fill={hit === 0 ? 'var(--bg-surface)' : hit === 1 ? 'var(--accent-emerald)' : 'var(--accent-crimson)'}
                          stroke="var(--accent-gold)"
                          strokeWidth="1.4"
                        />
                        <text
                          x="290"
                          y={y + 4}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="700"
                          fill={hit === 0 ? 'var(--text-primary)' : '#ffffff'}
                        >
                          {lbl}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.6rem', color: 'var(--accent-gold)', textTransform: 'uppercase' }}>
                  {lang === 'id' ? 'Atur Nilai Keluaran f(x):' : 'Assign Output Values f(x):'}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.55rem', marginBottom: '1rem' }}>
                  {domainLabels.map((lbl, i) => (
                    <label
                      key={lbl}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        padding: '0.45rem 0.65rem',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '4px',
                        background: 'var(--bg-parchment)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.84rem',
                      }}
                    >
                      <span>f({lbl}) =</span>
                      <select
                        value={safeMap[i]}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setMapping((prev) => prev.map((x, idx) => (idx === i ? val : x)));
                        }}
                        style={{
                          padding: '0.2rem 0.45rem',
                          borderRadius: '4px',
                          border: '1px solid var(--border-gold)',
                          background: 'var(--bg-surface)',
                          color: 'var(--text-primary)',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {codomainLabels.map((cLbl, j) => (
                          <option key={cLbl} value={j}>
                            {cLbl}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>

                <div className="lab-verdict-box" style={{ marginTop: 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontFamily: 'var(--font-sans)', fontSize: '0.86rem' }}>
                    <div style={{ color: isInjective ? 'var(--accent-emerald)' : 'var(--accent-crimson)', fontWeight: 600 }}>
                      {isInjective ? '✓' : '✗'}{' '}
                      {lang === 'id' ? 'Injektif (Satu-ke-Satu)' : 'Injective (One-to-One)'}
                    </div>
                    <div style={{ color: isSurjective ? 'var(--accent-emerald)' : 'var(--accent-crimson)', fontWeight: 600 }}>
                      {isSurjective ? '✓' : '✗'}{' '}
                      {lang === 'id' ? 'Surjektif (Pada Kodomain B)' : 'Surjective (Onto Codomain B)'}
                    </div>
                    <div style={{ color: isBijective ? 'var(--accent-emerald)' : 'var(--text-muted)', fontWeight: 700 }}>
                      {isBijective ? '★' : '○'}{' '}
                      {isBijective
                        ? lang === 'id'
                          ? 'BIJEKTIF — Invers dua-sisi f⁻¹ eksis & |A| = |B|!'
                          : 'BIJECTIVE — Two-sided inverse f⁻¹ exists & |A| = |B|!'
                        : lang === 'id'
                          ? 'Belum bijektif (f⁻¹ dua-sisi belum eksis).'
                          : 'Not bijective (no two-sided inverse f⁻¹).'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {lang === 'id'
                  ? 'Klik angka mana saja di tabel untuk mengubah daftar f(n) ∈ (0,1). Perhatikan bagaimana bilangan diagonal x* selalu lolos dari seluruh baris!'
                  : 'Click any digit in the table to alter f(n) ∈ (0,1). Watch the constructed diagonal real x* dodge every single row automatically!'}
              </p>
              <button type="button" className="subtle-btn" onClick={randomizeGrid}>
                <Sparkles size={14} />
                <span>{lang === 'id' ? 'Acak Daftar' : 'Randomize List'}</span>
              </button>
            </div>

            <div className="diag-matrix">
              {grid.map((row, r) => (
                <div key={r} className="diag-row">
                  <span style={{ color: '#c9c0b2', minWidth: '64px' }}>f({r + 1}) = 0.</span>
                  {row.map((digit, c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => cycleDigit(r, c)}
                      className={`diag-digit ${r === c ? 'is-diag' : ''}`}
                      style={{
                        border: 'none',
                        cursor: 'pointer',
                        background: r === c ? undefined : 'rgba(255,255,255,0.06)',
                        color: r === c ? undefined : '#faf6ed',
                      }}
                      title={lang === 'id' ? 'Klik untuk ubah digit' : 'Click to increment digit'}
                    >
                      {digit}
                    </button>
                  ))}
                  <span style={{ color: '#8f8474' }}>…</span>
                  <span style={{ marginLeft: '0.8rem', fontSize: '0.78rem', color: '#68b896' }}>
                    ≠ x* (digit #{r + 1}: {row[r]} ≠ {counterDigits[r]})
                  </span>
                </div>
              ))}

              <div style={{ borderTop: '1px solid rgba(209,181,126,0.35)', marginTop: '0.75rem', paddingTop: '0.75rem' }} className="diag-row">
                <span style={{ color: '#e2cb9d', fontWeight: 700, minWidth: '64px' }}>x*   = 0.</span>
                {counterDigits.map((d, idx) => (
                  <span key={idx} className="diag-digit is-flipped">
                    {d}
                  </span>
                ))}
                <span style={{ color: '#68b896' }}>… ∈ (0, 1) \ Ran(f)</span>
              </div>
            </div>

            <div className="lab-verdict-box">
              <MathText
                text={
                  lang === 'id'
                    ? `**Aturan Aman Cantor:** $c_n = 5$ jika $d_{nn} \\neq 5$, dan $c_n = 4$ jika $d_{nn} = 5$. Karena $x^* = 0.${counterDigits.join('')}\\dots$ hanya memakai digit $4$ dan $5$ (bebas ekor $999\\dots$), ia **mustahil sama** dengan $f(n)$ pada baris mana pun! Terbukti $(0,1)$ tak terbilang.`
                    : `**Cantor’s Safe Rule:** $c_n = 5$ if $d_{nn} \\neq 5$, and $c_n = 4$ if $d_{nn} = 5$. Because $x^* = 0.${counterDigits.join('')}\\dots$ uses only digits $4$ and $5$ (immune to trailing-$9$ ambiguity), it **cannot equal** $f(n)$ for any row $n$! Hence $(0,1)$ is uncountable.`
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const InteractiveMathLab: React.FC<InteractiveMathLabProps> = ({ labId, lang }) => {
  if (labId === 'logic-wason') return <LogicWasonLab lang={lang} />;
  if (labId === 'venn-algebra') return <VennAlgebraLab lang={lang} />;
  return <BijectionCantorLab lang={lang} />;
};
