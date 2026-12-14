import { CourseSection } from '../../types/course';

const R = String.raw;

export const section01: CourseSection = {
  id: 'sec-01-logic',
  number: '01',
  roman: 'I',
  unitTag: {
    id: 'Unit I · Sintaksis & Semantik Penalaran Matematis',
    en: 'Unit I · Syntax & Semantics of Mathematical Reasoning',
  },
  title: {
    id: 'Logika Proposisional, Kuantor & Inferensi Deduktif',
    en: 'Propositional Logic, Quantifiers & Deductive Inference',
  },
  subtitle: {
    id: 'Bahasa formal matematika: perangkai logika, ekuivalensi De Morgan, kebenaran kosong implikasi, kalkulus predikat berkuantor ganda, aturan inferensi, dan eksperimen seleksi Wason.',
    en: 'The formal grammar of mathematics: logical connectives, De Morgan equivalences, vacuous truth of conditionals, nested quantifiers, inference rules, and the Wason selection task.',
  },
  estimatedMinutes: 45,
  weeksLabel: {
    id: 'Minggu 1–2 · Fondasi Logika',
    en: 'Weeks 1–2 · Logical Foundations',
  },
  references: [
    'ITB / UI Dasar Matematika · Bab 1',
    'UPI / UNY Logika & Himpunan · Unit 1–2',
    'Velleman · How to Prove It Ch. 1–2',
    'Rosen · Discrete Mathematics Ch. 1',
  ],
  objectives: [
    {
      id: R`Menganalisis struktur nilai kebenaran proposisi majemuk ($\neg, \land, \lor, \to, \leftrightarrow$) dan membuktikan ekuivalensi logis melalui tabel kebenaran maupun aljabar proposisi.`,
      en: R`Analyze truth-functional structures of compound propositions ($\neg, \land, \lor, \to, \leftrightarrow$) and prove logical equivalences via truth tables and propositional algebra.`,
    },
    {
      id: R`Menerjemahkan pernyataan matematis berkuantor tunggal maupun bersarang ($\forall x\,\exists y\,P(x,y)$ vs. $\exists y\,\forall x\,P(x,y)$) serta menentukan negasi formalnya secara eksak.`,
      en: R`Translate mathematical statements with single and nested quantifiers ($\forall x\,\exists y\,P(x,y)$ vs. $\exists y\,\forall x\,P(x,y)$) and derive their exact formal negations.`,
    },
    {
      id: R`Membedakan implikasi ($P \to Q$), konvers ($Q \to P$), invers ($\neg P \to \neg Q$), dan kontraposisi ($\neg Q \to \neg P$), serta menerapkan aturan inferensi valid (*Modus Ponens*, *Modus Tollens*, silogisme).`,
      en: R`Distinguish conditional ($P \to Q$), converse ($Q \to P$), inverse ($\neg P \to \neg Q$), and contrapositive ($\neg Q \to \neg P$), and apply valid rules of inference (*Modus Ponens*, *Modus Tollens*, syllogism).`,
    },
    {
      id: R`Mendiagnosis bias kognitif dan miskonsepsi peserta didik mengenai implikasi (*vacuous truth* dan *Wason Selection Task*) serta merancang intervensi didaktik di kelas matematika.`,
      en: R`Diagnose student cognitive biases and misconceptions surrounding material implication (*vacuous truth* and the *Wason Selection Task*) and design classroom didactical interventions.`,
    },
  ],
  overview: [
    {
      id: R`Bagi mahasiswa **S1 Pendidikan Matematika**, kuliah semester pertama menandai transisi epistemologis terpenting: dari matematika sekolah yang berpusat pada komputasi prosedural menuju **matematika universitas yang bertumpu pada penalaran deduktif formal**. Sebelum membuktikan teorema limit ($\varepsilon$–$\delta$) di Kalkulus atau struktur grup di Aljabar Abstrak, seorang calon pendidik wajib menguasai tata bahasa presisi dari logika proposisional dan logika predikat.`,
      en: R`For undergraduate **Mathematics Education** scholars, the opening semester marks a decisive epistemological shift: from procedure-centered school computation to **deductive university mathematics**. Before proving $\varepsilon$–$\delta$ limit theorems in Calculus or group structures in Abstract Algebra, a prospective educator must command the exact grammar of propositional and predicate logic.`,
    },
    {
      id: R`Namun keunikan jurusan Pendidikan Matematika melampaui manipulasi simbol semata: riset psikologi kognitif dan *Mathematics Education Research* (MER) menunjukkan bahwa **implikasi material ($P \to Q$)** dan **urutan kuantor ($\forall \exists$)** merupakan dua sumber hambatan belajar (*epistemological obstacles*) paling persisten dari jenjang SMP hingga mahasiswa tahun pertama. Karena itu, bagian ini memadukan rigor simbolik standar ITB, UI, dan MIT 6.042J dengan eksperimen diagnostik klasik **Wason Selection Task**.`,
      en: R`Yet the hallmark of Mathematics Education reaches beyond symbolic manipulation: cognitive psychology and Mathematics Education Research (MER) reveal that **material implication ($P \to Q$)** and **quantifier order ($\forall \exists$)** are among the most persistent epistemological obstacles from secondary school through university. This section therefore unites ITB, UI, and MIT 6.042J formal rigor with the classic **Wason Selection Task** diagnostic.`,
    },
  ],
  statements: [
    {
      id: 'stmt-1-1-implication',
      kind: 'definition',
      code: 'Def 1.1',
      title: {
        id: 'Implikasi Material & Ekuivalensi Disjungtif',
        en: 'Material Implication & Disjunctive Equivalence',
      },
      statement: {
        id: R`Untuk sebarang proposisi $P$ (hipotesis/anteseden) dan $Q$ (konklusi/konsekuen), proposisi bersyarat $P \to Q$ (*"jika $P$, maka $Q$"*) bernilai **salah ($F$)** *hanya dan hanya jika* $P$ bernilai benar ($T$) dan $Q$ bernilai salah ($F$). Dalam semua kasus lainnya, $P \to Q$ bernilai benar ($T$). Secara ekuivalen:
$$(P \to Q) \;\equiv\; (\neg P \lor Q), \qquad \neg(P \to Q) \;\equiv\; (P \land \neg Q).$$`,
        en: R`For arbitrary propositions $P$ (hypothesis/antecedent) and $Q$ (conclusion/consequent), the conditional $P \to Q$ (*"if $P$, then $Q$"*) is **false ($F$)** *if and only if* $P$ is true ($T$) and $Q$ is false ($F$). In all other cases $P \to Q$ is true ($T$). Equivalently:
$$(P \to Q) \;\equiv\; (\neg P \lor Q), \qquad \neg(P \to Q) \;\equiv\; (P \land \neg Q).$$`,
      },
      intuition: {
        id: R`Bayangkan $P \to Q$ sebagai sebuah **kontrak janji**: *"Jika Anda meraih nilai A pada ujian akhir ($P$), maka saya beri beasiswa ($Q$)."* Satu-satunya kondisi kontrak tersebut **dilanggar** adalah ketika Anda meraih A ($P=T$) tetapi tidak diberi beasiswa ($Q=F$). Jika Anda tidak meraih A ($P=F$), kontrak tidak pernah dilanggar — itulah makna **kebenaran kosong (*vacuous truth*)**.`,
        en: R`Interpret $P \to Q$ as a **binding contract**: *"If you score an A on the final ($P$), then I award you a scholarship ($Q$)."* The sole condition under which the promise is **broken** is scoring an A ($P=T$) yet receiving no scholarship ($Q=F$). When $P=F$, the promise remains unbroken — this is **vacuous truth**.`,
      },
      pedagogicalTip: {
        id: R`Siswa sering mengira negasi dari *"Jika hujan maka jalan basah"* adalah *"Jika tidak hujan maka jalan tidak basah"* (invers). Latih calon guru untuk selalu menerjemahkan negasi implikasi sebagai **counterexample** tunggal: *"Hujan turun **tetapi** jalan tetap kering"* ($P \land \neg Q$).`,
        en: R`Learners routinely mistake the negation of *"If it rains, the road is wet"* for its inverse (*"If it does not rain, the road is dry"*). Train students to frame the negation of $P \to Q$ as a single **counterexample**: *"It rained **and** the road stayed dry"* ($P \land \neg Q$).`,
      },
      tags: ['implication', 'conditional', 'vacuous truth', 'implikasi', 'tabel kebenaran'],
    },
    {
      id: 'stmt-1-2-demorgan',
      kind: 'theorem',
      code: 'Thm 1.2',
      title: {
        id: 'Hukum De Morgan & Kontraposisi Proposisional',
        en: 'Propositional De Morgan Laws & Contraposition',
      },
      statement: {
        id: R`Untuk sebarang proposisi $P$ dan $Q$, berlaku tautologi ekuivalensi logis berikut:
$$\neg(P \land Q) \equiv (\neg P \lor \neg Q), \qquad \neg(P \lor Q) \equiv (\neg P \land \neg Q),$$
$$(P \to Q) \equiv (\neg Q \to \neg P), \qquad (P \leftrightarrow Q) \equiv \big((P \to Q) \land (Q \to P)\big).$$`,
        en: R`For any propositions $P$ and $Q$, the following logical equivalences hold identically:
$$\neg(P \land Q) \equiv (\neg P \lor \neg Q), \qquad \neg(P \lor Q) \equiv (\neg P \land \neg Q),$$
$$(P \to Q) \equiv (\neg Q \to \neg P), \qquad (P \leftrightarrow Q) \equiv \big((P \to Q) \land (Q \to P)\big).$$`,
      },
      proof: [
        {
          id: R`Untuk membuktikan $(P \to Q) \equiv (\neg Q \to \neg P)$ secara aljabar tanpa tabel 4 baris, gunakan ekuivalensi disjungtif (Def 1.1) pada ruas kanan:
$$\neg Q \to \neg P \;\equiv\; \neg(\neg Q) \lor \neg P \;\equiv\; Q \lor \neg P.$$`,
          en: R`To prove $(P \to Q) \equiv (\neg Q \to \neg P)$ algebraically, apply the disjunctive characterization (Def 1.1) to the right-hand side:
$$\neg Q \to \neg P \;\equiv\; \neg(\neg Q) \lor \neg P \;\equiv\; Q \lor \neg P.$$`,
        },
        {
          id: R`Dengan sifat komutatif disjungsi ($\lor$) dan Def 1.1 kembali:
$$Q \lor \neg P \;\equiv\; \neg P \lor Q \;\equiv\; P \to Q.$$`,
          en: R`By commutativity of disjunction ($\lor$) and Def 1.1 once more:
$$Q \lor \neg P \;\equiv\; \neg P \lor Q \;\equiv\; P \to Q.$$`,
        },
        {
          id: R`Untuk Hukum De Morgan pertama, $\neg(P \land Q)$ bernilai salah tepat saat $P \land Q$ benar (yakni $P=T$ dan $Q=T$). Sementara $\neg P \lor \neg Q$ bernilai salah tepat saat $\neg P = F$ dan $\neg Q = F$ (yakni $P=T$ dan $Q=T$). Karena nilai kebenarannya identik pada seluruh 4 baris valuasi, kedua formula ekuivalen secara logis.`,
          en: R`For the first De Morgan law, $\neg(P \land Q)$ is false precisely when $P \land Q$ is true (i.e., $P=T$ and $Q=T$). Likewise $\neg P \lor \neg Q$ is false precisely when $\neg P = F$ and $\neg Q = F$ (i.e., $P=T$ and $Q=T$). Matching on all 4 truth valuations confirms logical equivalence.`,
        },
      ],
      tags: ['De Morgan', 'contrapositive', 'logical equivalence', 'tautology', 'kontraposisi'],
    },
    {
      id: 'stmt-1-3-quantifiers',
      kind: 'theorem',
      code: 'Thm 1.3',
      title: {
        id: 'Negasi Kuantor & Non-Komutativitas Kuantor Bersarang',
        en: 'Quantifier Negation & Non-Commutativity of Nested Quantifiers',
      },
      statement: {
        id: R`Misalkan $D \neq \emptyset$ adalah semesta pembicaraan dan $P(x), R(x,y)$ adalah predikat pada $D$. Maka berlaku hukum negasi De Morgan tergeneralisasi:
$$\neg\big(\forall x \in D,\, P(x)\big) \;\equiv\; \exists x \in D,\, \neg P(x), \qquad \neg\big(\exists x \in D,\, P(x)\big) \;\equiv\; \forall x \in D,\, \neg P(x).$$
Lebih lanjut, urutan kuantor heterogen **tidak komutatif**; hanya berlaku implikasi satu arah:
$$\big(\exists y \in D,\,\forall x \in D,\, R(x,y)\big) \;\Longrightarrow\; \big(\forall x \in D,\,\exists y \in D,\, R(x,y)\big),$$
namun konversnya secara umum **salah**.`,
        en: R`Let $D \neq \emptyset$ be a domain of discourse and $P(x), R(x,y)$ be predicates on $D$. Generalized De Morgan negation laws hold:
$$\neg\big(\forall x \in D,\, P(x)\big) \;\equiv\; \exists x \in D,\, \neg P(x), \qquad \neg\big(\exists x \in D,\, P(x)\big) \;\equiv\; \forall x \in D,\, \neg P(x).$$
Furthermore, mixed nested quantifiers **do not commute**; only the unidirectional entailment holds in general:
$$\big(\exists y \in D,\,\forall x \in D,\, R(x,y)\big) \;\Longrightarrow\; \big(\forall x \in D,\,\exists y \in D,\, R(x,y)\big),$$
while the converse is generally **false**.`,
      },
      intuition: {
        id: R`Bandingkan pada $D = \mathbb{R}$ dengan predikat $R(x,y): y > x$: pernyataan $\forall x\,\exists y\,(y > x)$ **benar** (untuk setiap bilangan real $x$, pilih $y = x+1$), sedangkan $\exists y\,\forall x\,(y > x)$ **salah** (tidak ada bilangan real tunggal $y$ yang lebih besar dari *semua* bilangan real sekaligus!). Perbedaan inilah yang kelak membedakan kekontinuan biasa vs. kekontinuan seragam (*uniform continuity*) di Analisis Real.`,
        en: R`Compare on $D = \mathbb{R}$ with $R(x,y): y > x$: $\forall x\,\exists y\,(y > x)$ is **true** (given any $x$, choose $y = x+1$), whereas $\exists y\,\forall x\,(y > x)$ is **false** (no single real number $y$ exceeds *every* real number simultaneously!). This exact quantifier swap later separates pointwise continuity from uniform continuity in Real Analysis.`,
      },
      proof: [
        {
          id: R`Misalkan $\exists y \in D,\,\forall x \in D,\, R(x,y)$ benar. Berdasarkan aturan *Existential Instantiation*, terdapat suatu elemen tetap $y_0 \in D$ sedemikian sehingga $\forall x \in D,\, R(x,y_0)$ benar.`,
          en: R`Assume $\exists y \in D,\,\forall x \in D,\, R(x,y)$ holds. By Existential Instantiation, there is a fixed element $y_0 \in D$ such that $\forall x \in D,\, R(x,y_0)$ holds.`,
        },
        {
          id: R`Ambil sebarang $a \in D$. Dengan *Universal Instantiation*, diperoleh $R(a, y_0)$ benar. Maka dengan *Existential Generalization*, $\exists y \in D,\, R(a,y)$ benar (saksinya adalah $y = y_0$ yang sama untuk setiap $a$).`,
          en: R`Pick an arbitrary $a \in D$. By Universal Instantiation, $R(a, y_0)$ is true. Hence by Existential Generalization, $\exists y \in D,\, R(a,y)$ holds (witnessed by the same $y_0$ for every $a$).`,
        },
        {
          id: R`Karena $a \in D$ dipilih sebarang, dengan *Universal Generalization* disimpulkan $\forall x \in D,\,\exists y \in D,\, R(x,y)$. Contoh penyangkal konvers diberikan oleh $D = \mathbb{Z}$ dan $R(x,y): x < y$.`,
          en: R`Since $a \in D$ was arbitrary, Universal Generalization yields $\forall x \in D,\,\exists y \in D,\, R(x,y)$. A counterexample to the converse is $D = \mathbb{Z}$ with $R(x,y): x < y$.`,
        },
      ],
      tags: ['quantifiers', 'predicate logic', 'nested quantifiers', 'kuantor', 'negasi'],
    },
    {
      id: 'stmt-1-4-inference',
      kind: 'principle',
      code: 'Prin 1.4',
      title: {
        id: 'Validitas Argumen Deduktif vs. Kesesatan Formal',
        en: 'Deductive Validity vs. Formal Fallacies',
      },
      statement: {
        id: R`Suatu argumen dengan premis $H_1, \dots, H_k$ dan kesimpulan $C$ disebut **valid** jika $(H_1 \land \dots \land H_k) \to C$ merupakan tautologi. Dua aturan valid fundamental dan dua kesesatan (*fallacies*) yang sering tertukar dengannya adalah:
- **Valid — Modus Ponens:** $\big((P \to Q) \land P\big) \implies Q$
- **Valid — Modus Tollens:** $\big((P \to Q) \land \neg Q\big) \implies \neg P$
- **Sesat — Afirmasi Konsekuen (*Affirming the Consequent*):** $(P \to Q) \land Q \;\not\!\!\implies P$
- **Sesat — Negasi Anteseden (*Denying the Antecedent*):** $(P \to Q) \land \neg P \;\not\!\!\implies \neg Q$`,
        en: R`An argument with premises $H_1, \dots, H_k$ and conclusion $C$ is **valid** whenever $(H_1 \land \dots \land H_k) \to C$ is a tautology. Two foundational valid rules and two formal fallacies routinely confused with them are:
- **Valid — Modus Ponens:** $\big((P \to Q) \land P\big) \implies Q$
- **Valid — Modus Tollens:** $\big((P \to Q) \land \neg Q\big) \implies \neg P$
- **Fallacy — Affirming the Consequent:** $(P \to Q) \land Q \;\not\!\!\implies P$
- **Fallacy — Denying the Antecedent:** $(P \to Q) \land \neg P \;\not\!\!\implies \neg Q$`,
      },
      intuition: {
        id: R`Perhatikan teorema kalkulus: *"Jika $f$ terdiferensialkan di $c$, maka $f$ kontinu di $c$."* Dari fungsi $f(x)=|x|$ yang kontinu di $0$ ($Q$ benar), kita **tidak boleh** menyimpulkan $f$ terdiferensialkan di $0$ (*Affirming the Consequent*). Namun jika $f$ tak kontinu di $0$ ($\neg Q$), kita **pasti sah** menyimpulkan $f$ tak terdiferensialkan di $0$ (*Modus Tollens*).`,
        en: R`Consider the calculus theorem: *"If $f$ is differentiable at $c$, then $f$ is continuous at $c$."* Observing that $f(x)=|x|$ is continuous at $0$ ($Q$ true) does **not** permit concluding differentiability (*Affirming the Consequent*). Yet seeing discontinuity at $0$ ($\neg Q$) **rigorously entails** non-differentiability (*Modus Tollens*).`,
      },
      tags: ['Modus Ponens', 'Modus Tollens', 'validity', 'fallacy', 'inferensi'],
    },
    {
      id: 'stmt-1-5-wason',
      kind: 'misconception',
      code: 'MER 1.5',
      title: {
        id: 'Eksperimen Seleksi Wason & Bias Konfirmasi Implikasi',
        en: 'The Wason Selection Task & Conditional Confirmation Bias',
      },
      statement: {
        id: R`**Temuan Riset Kognitif (Peter Wason, 1966):** Diberikan empat kartu dengan huruf di satu sisi dan angka di sisi lain yang menampilkan $\boxed{\text{A}}$, $\boxed{\text{K}}$, $\boxed{4}$, dan $\boxed{7}$, serta aturan: *"Jika satu sisi kartu adalah vokal ($P$), maka sisi baliknya bilangan genap ($Q$)."* Lebih dari **85% mahasiswa** memilih membalik kartu $\text{A}$ dan $4$, padahal jawaban logis eksaknya adalah **$\text{A}$ ($P$) dan $7$ ($\neg Q$)**!`,
        en: R`**Cognitive Research Finding (Peter Wason, 1966):** Given four cards showing a letter on one side and a digit on the other — $\boxed{\text{A}}$, $\boxed{\text{K}}$, $\boxed{4}$, and $\boxed{7}$ — and the rule *"If a card has a vowel on one side ($P$), then it has an even number on the other ($Q$),"* over **85% of university students** choose to flip $\text{A}$ and $4$, whereas the exact logical pair is **$\text{A}$ ($P$) and $7$ ($\neg Q$)**!`,
      },
      pedagogicalTip: {
        id: R`**Implikasi Pedagogis (PCK & RME Freudenthal):** Manusia secara intuitif mencari *konfirmasi* ($Q$: kartu $4$), bukan *falsifikasi* ($\neg Q$: kartu $7$). Menariknya, ketika aturan abstrak huruf-angka diubah menjadi konteks sosial bermakna (misalnya *"Jika seseorang meminum kopi espresso di lab, usianya minimal 18 tahun"*), tingkat keberhasilan mahasiswa melonjak dari <15% menjadi >75%! Di kelas Pendidikan Matematika, gunakan konteks realistik terlebih dahulu (matematisasi horizontal) sebelum mengekstrak struktur formal Modus Tollens ($P \to Q \equiv \neg Q \to \neg P$).`,
        en: R`**Pedagogical Implication (PCK & Freudenthal RME):** Human intuition defaults to *confirmation* ($Q$: card $4$) rather than *falsification* ($\neg Q$: card $7$). Remarkably, when the abstract letter-number rule is recast into a meaningful social rule (*"If a student operates the laser bench, they must hold a safety badge"*), success surges from <15% to >75%! In mathematics classrooms, bridge from meaningful horizontal mathematization to formal Modus Tollens ($P \to Q \equiv \neg Q \to \neg P$).`,
      },
      tags: ['Wason Selection Task', 'MER', 'misconception', 'Modus Tollens', 'Freudenthal'],
    },
  ],
  workedExamples: [
    {
      id: 'ex-1-1',
      code: 'Ex 1.1',
      title: {
        id: 'Menegasikan Definisi Formal Limit $\\varepsilon$–$\\delta$ Cauchy–Weierstrass',
        en: 'Negating the Formal Cauchy–Weierstrass $\\varepsilon$–$\\delta$ Definition of a Limit',
      },
      problem: {
        id: R`Definisi formal $\lim_{x \to a} f(x) = L$ berbunyi:
$$\forall \varepsilon > 0,\;\exists \delta > 0,\;\forall x \in D,\;\big(0 < |x - a| < \delta \to |f(x) - L| < \varepsilon\big).$$
Tentukan **negasi formal** pernyataan tersebut ($\lim_{x \to a} f(x) \neq L$) dalam bentuk positif tanpa simbol $\neg$ di depan kuantor maupun implikasi.`,
        en: R`The formal definition of $\lim_{x \to a} f(x) = L$ states:
$$\forall \varepsilon > 0,\;\exists \delta > 0,\;\forall x \in D,\;\big(0 < |x - a| < \delta \to |f(x) - L| < \varepsilon\big).$$
Derive its exact **formal negation** ($\lim_{x \to a} f(x) \neq L$) in positive form with no $\neg$ remaining before any quantifier or conditional.`,
      },
      strategy: {
        id: R`Dorong operator negasi $\neg$ satu per satu dari kiri ke kanan melewati tiga kuantor menggunakan Thm 1.3 ($\neg\forall \equiv \exists\neg$ dan $\neg\exists \equiv \forall\neg$), lalu akhiri dengan Def 1.1 untuk negasi implikasi: $\neg(P \to Q) \equiv P \land \neg Q$.`,
        en: R`Push the negation operator $\neg$ step by step from left to right across all three quantifiers using Thm 1.3 ($\neg\forall \equiv \exists\neg$ and $\neg\exists \equiv \forall\neg$), then conclude with Def 1.1 for conditional negation: $\neg(P \to Q) \equiv P \land \neg Q$.`,
      },
      steps: [
        {
          id: R`Mulai dari negasi total: $\neg\big[\forall \varepsilon > 0,\;\exists \delta > 0,\;\forall x \in D,\;(0 < |x-a| < \delta \to |f(x)-L| < \varepsilon)\big]$.`,
          en: R`Begin with the outer negation: $\neg\big[\forall \varepsilon > 0,\;\exists \delta > 0,\;\forall x \in D,\;(0 < |x-a| < \delta \to |f(x)-L| < \varepsilon)\big]$.`,
        },
        {
          id: R`Balikkan ketiga kuantor secara berurutan (domain syarat $\varepsilon > 0, \delta > 0, x \in D$ tetap terjaga — **jangan** dibalik menjadi $\varepsilon \le 0$!):
$$\exists \varepsilon > 0,\;\forall \delta > 0,\;\exists x \in D,\;\neg\big(0 < |x-a| < \delta \to |f(x)-L| < \varepsilon\big).$$`,
          en: R`Flip all three quantifiers sequentially while preserving the domain restrictions ($\varepsilon > 0, \delta > 0, x \in D$ — **never** invert them to $\varepsilon \le 0$!):
$$\exists \varepsilon > 0,\;\forall \delta > 0,\;\exists x \in D,\;\neg\big(0 < |x-a| < \delta \to |f(x)-L| < \varepsilon\big).$$`,
        },
        {
          id: R`Terapkan $\neg(P \to Q) \equiv P \land \neg Q$ pada pernyataan inti di dalam kurung:
$$\exists \varepsilon > 0,\;\forall \delta > 0,\;\exists x \in D,\;\big(0 < |x-a| < \delta \;\land\; |f(x)-L| \ge \varepsilon\big).$$`,
          en: R`Apply $\neg(P \to Q) \equiv P \land \neg Q$ to the innermost implication:
$$\exists \varepsilon > 0,\;\forall \delta > 0,\;\exists x \in D,\;\big(0 < |x-a| < \delta \;\land\; |f(x)-L| \ge \varepsilon\big).$$`,
        },
      ],
      takeaway: {
        id: R`Kesalahan paling umum mahasiswa tahun pertama adalah ikut membalik domain kuantor ($\varepsilon > 0$ diubah menjadi $\varepsilon \le 0$). Dengan logika predikat yang kokoh di Semester 1, mahasiswa siap membuktikan ketiadaan limit di Kalkulus & Analisis Real dengan presisi penuh.`,
        en: R`The most common freshman error is inverting the quantifier domain ($\varepsilon > 0$ turned into $\varepsilon \le 0$). Mastering predicate negation in Semester 1 equips students to prove non-existence of limits cleanly in Calculus and Real Analysis.`,
      },
    },
    {
      id: 'ex-1-2',
      code: 'Ex 1.2',
      title: {
        id: 'Verifikasi Ekuivalensi Logis Tanpa Tabel Kebenaran (Aljabar Proposisi)',
        en: 'Algebraic Proof of Logical Equivalence Without Truth Tables',
      },
      problem: {
        id: R`Buktikan secara aljabar proposisi bahwa formula majemuk berikut merupakan **tautologi** (*Peirce's Law* dalam logika klasik):
$$\big((P \to Q) \to P\big) \to P.$$`,
        en: R`Prove algebraically via propositional laws that the following compound formula — **Peirce’s Law** of classical logic — is a **tautology**:
$$\big((P \to Q) \to P\big) \to P.$$`,
      },
      strategy: {
        id: R`Hilangkan seluruh panah implikasi menggunakan $A \to B \equiv \neg A \lor B$, lalu sederhanakan dengan Hukum De Morgan, sifat asosiatif, distributif, dan hukum komplemen ($P \lor \neg P \equiv T$).`,
        en: R`Eliminate all implication arrows via $A \to B \equiv \neg A \lor B$, then simplify using De Morgan’s laws, associativity, distributivity, and negation laws ($P \lor \neg P \equiv T$).`,
      },
      steps: [
        {
          id: R`Ubah implikasi terdalam dan terluar menggunakan Def 1.1:
$$\big((P \to Q) \to P\big) \to P \;\equiv\; \neg\big(\neg(\neg P \lor Q) \lor P\big) \lor P.$$`,
          en: R`Rewrite the inner and outer implications via Def 1.1:
$$\big((P \to Q) \to P\big) \to P \;\equiv\; \neg\big(\neg(\neg P \lor Q) \lor P\big) \lor P.$$`,
        },
        {
          id: R`Terapkan Hukum De Morgan pada negasi terluar dan negasi ganda $\neg\neg A \equiv A$:
$$\equiv\; \big((\neg P \lor Q) \land \neg P\big) \lor P.$$`,
          en: R`Apply De Morgan’s law to the outer negation and double negation $\neg\neg A \equiv A$:
$$\equiv\; \big((\neg P \lor Q) \land \neg P\big) \lor P.$$`,
        },
        {
          id: R`Gunakan hukum absorpsi $\big((\neg P \lor Q) \land \neg P\big) \equiv \neg P$, lalu hukum komplemen:
$$\equiv\; \neg P \lor P \;\equiv\; T.$$
Karena ekuivalen dengan $T$ pada semua valuasi, Hukum Peirce terbukti merupakan tautologi.`,
          en: R`Invoke the absorption law $\big((\neg P \lor Q) \land \neg P\big) \equiv \neg P$, followed by the law of excluded middle:
$$\equiv\; \neg P \lor P \;\equiv\; T.$$
Being equivalent to $T$ under all truth assignments, Peirce’s Law is a tautology.`,
        },
      ],
      takeaway: {
        id: R`Hukum Peirce hanya sah dalam logika klasik (yang menerima *Law of Excluded Middle*), bukan dalam logika intuisionistik — sebuah jembatan menarik menuju filsafat matematika bagi calon guru!`,
        en: R`Peirce’s Law holds in classical logic (via the Law of Excluded Middle) but fails in intuitionistic logic — offering future teachers a fascinating bridge to the philosophy of mathematics.`,
      },
    },
  ],
  labId: 'logic-wason',
  videos: [
    {
      id: 'vid-1-1',
      youtubeId: '7mulE-zramc',
      title: 'Intro to Truth Tables | Negation, Conjunction, and Disjunction',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '5:53',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Pengantar jernih pembangunan tabel kebenaran untuk negasi ($\neg$), konjungsi ($\land$), dan disjungsi inklusif ($\lor$) sebagai batu bata pertama logika proposisional universitas.`,
        en: R`A crisp introduction to constructing truth tables for negation ($\neg$), conjunction ($\land$), and inclusive disjunction ($\lor$) as the building blocks of university propositional logic.`,
      },
      focusPoints: [
        {
          id: R`Perbedaan "atau" inklusif dalam matematika vs. "atau" eksklusif dalam bahasa sehari-hari.`,
          en: R`Distinguishing mathematical inclusive "or" from colloquial exclusive "or".`,
        },
        {
          id: R`Menyusun $2^n$ baris valuasi secara sistematis agar tidak ada kasus yang terlewat.`,
          en: R`Enumerating all $2^n$ truth valuations systematically without omissions.`,
        },
      ],
    },
    {
      id: 'vid-1-2',
      youtubeId: '93CxSLi89Ok',
      title: "3 Ways to Show a Logical Equivalence | Ex: DeMorgan's Laws",
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '5:29',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Membandingkan tiga pendekatan pembuktian ekuivalensi logis (tabel kebenaran, aljabar proposisi, dan argumen semantik) melalui contoh kunci Hukum De Morgan.`,
        en: R`Compares three distinct proof approaches for logical equivalence (truth tables, algebraic laws, and semantic reasoning) illustrated through De Morgan’s Laws.`,
      },
      focusPoints: [
        {
          id: R`Kapan tabel kebenaran efisien ($n \le 3$) dan kapan manipulasi aljabar jauh lebih unggul.`,
          en: R`When truth tables are practical ($n \le 3$) versus when algebraic laws scale far better.`,
        },
        {
          id: R`Struktur dualitas antara $\land$ dan $\lor$ di bawah operasi negasi.`,
          en: R`Duality between $\land$ and $\lor$ under negation.`,
        },
      ],
    },
    {
      id: 'vid-1-3',
      youtubeId: 'GJpezCUMOxA',
      title: 'Universal and Existential Quantifiers, ∀ "For All" and ∃ "There Exists"',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '9:31',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Mengupas semantik kuantor universal ($\forall$) dan eksistensial ($\exists$), peran domain pembicaraan, serta penerjemahan pernyataan matematika formal ke bahasa natural dan sebaliknya.`,
        en: R`Unpacks the semantics of universal ($\forall$) and existential ($\exists$) quantifiers, domains of discourse, and translating between formal mathematics and natural language.`,
      },
      focusPoints: [
        {
          id: R`Mengapa mengubah semesta pembicaraan ($\mathbb{N}$ vs. $\mathbb{R}$) dapat membalik nilai kebenaran kalimat yang sama.`,
          en: R`Why shifting the domain ($\mathbb{N}$ vs. $\mathbb{R}$) can flip the truth value of the exact same predicate.`,
        },
        {
          id: R`Bagaimana kuantor membentuk struktur definisi di kalkulus dan teori bilangan.`,
          en: R`How quantifiers anchor formal definitions across calculus and number theory.`,
        },
      ],
    },
    {
      id: 'vid-1-4',
      youtubeId: 'q1rKFGSiZE8',
      title: 'Negating Universal and Existential Quantifiers',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '8:02',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Teknik presisi menegasikan pernyataan berkuantor tunggal dan ganda — keterampilan paling menentukan sebelum memasuki pembuktian dengan kontradiksi dan analisis real.`,
        en: R`Precision techniques for negating single and multiple quantifiers — the single most critical logical skill before proof by contradiction and real analysis.`,
      },
      focusPoints: [
        {
          id: R`Mengapa menyangkal "semua siswa lulus" cukup dengan satu contoh penyangkal ($\exists x, \neg P(x)$).`,
          en: R`Why refuting "all students passed" requires only a single counterexample ($\exists x, \neg P(x)$).`,
        },
        {
          id: R`Menjaga syarat keanggotaan domain tetap utuh saat menegasikan kuantor berbatas.`,
          en: R`Preserving bounded domain qualifiers intact when negating quantified formulas.`,
        },
      ],
    },
  ],
  problems: [
    {
      id: 'prob-1-1',
      code: 'Prob 1.1',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Velleman §1.5 / ITB Dasar Matematika',
      prompt: {
        id: R`Tentukan apakah argumen berikut **valid** atau **tidak valid** menggunakan hukum ekuivalensi/inferensi atau contoh penyangkal valuasi:
$$P \to (Q \lor R), \quad \neg Q, \quad \neg R \quad \vdash \quad \neg P.$$`,
        en: R`Determine whether the following deductive argument is **valid** or **invalid** via rules of inference or a counterexample truth assignment:
$$P \to (Q \lor R), \quad \neg Q, \quad \neg R \quad \vdash \quad \neg P.$$`,
      },
      hint: {
        id: R`Gabungkan premis kedua dan ketiga dengan konjungsi lalu terapkan Hukum De Morgan untuk menghasilkan $\neg(Q \lor R)$, kemudian gunakan *Modus Tollens*.`,
        en: R`Combine the second and third premises by conjunction, apply De Morgan’s law to obtain $\neg(Q \lor R)$, and conclude with *Modus Tollens*.`,
      },
      solution: [
        {
          id: R`1. Dari premis $\neg Q$ dan $\neg R$, dengan aturan Konjungsi diperoleh $\neg Q \land \neg R$.`,
          en: R`1. From premises $\neg Q$ and $\neg R$, Conjunction yields $\neg Q \land \neg R$.`,
        },
        {
          id: R`2. Berdasarkan Hukum De Morgan (Thm 1.2), $\neg Q \land \neg R \equiv \neg(Q \lor R)$.`,
          en: R`2. By De Morgan’s Law (Thm 1.2), $\neg Q \land \neg R \equiv \neg(Q \lor R)$.`,
        },
        {
          id: R`3. Menggabungkan premis pertama $P \to (Q \lor R)$ dengan $\neg(Q \lor R)$ melalui **Modus Tollens** menghasilkan $\neg P$. Jadi argumen **valid**.`,
          en: R`3. Combining premise one $P \to (Q \lor R)$ with $\neg(Q \lor R)$ via **Modus Tollens** yields $\neg P$. Hence the argument is **valid**.`,
        },
      ],
    },
    {
      id: 'prob-1-2',
      code: 'Prob 1.2',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'UI SCMA601103 / Rosen §1.5',
      prompt: {
        id: R`Pada semesta bilangan real $\mathbb{R}$, tentukan nilai kebenaran dari keempat pernyataan berkuantor berikut dan berikan bukti singkat atau contoh penyangkalnya:
(a) $\forall x \in \mathbb{R},\,\exists y \in \mathbb{R},\, (x \cdot y = 1)$
(b) $\exists y \in \mathbb{R},\,\forall x \in \mathbb{R},\, (x \cdot y = 0)$
(c) $\forall x \in \mathbb{R},\,\exists y \in \mathbb{R},\, (x + y = 0)$
(d) $\exists x \in \mathbb{R},\,\forall y \in \mathbb{R},\, (x + y = 0)$`,
        en: R`Over the universe $\mathbb{R}$, determine the truth value of each quantified statement with a concise proof or counterexample:
(a) $\forall x \in \mathbb{R},\,\exists y \in \mathbb{R},\, (x \cdot y = 1)$
(b) $\exists y \in \mathbb{R},\,\forall x \in \mathbb{R},\, (x \cdot y = 0)$
(c) $\forall x \in \mathbb{R},\,\exists y \in \mathbb{R},\, (x + y = 0)$
(d) $\exists x \in \mathbb{R},\,\forall y \in \mathbb{R},\, (x + y = 0)$`,
      },
      hint: {
        id: R`Waspadai elemen nol ($x = 0$) pada bagian (a), dan ingat bahwa untuk $\exists\forall$, satu angka tetap harus bekerja bagi seluruh bilangan real sekaligus.`,
        en: R`Watch out for $x = 0$ in part (a), and remember that for $\exists\forall$ a single fixed number must work simultaneously for all reals.`,
      },
      solution: [
        {
          id: R`**(a) Salah.** Contoh penyangkal: ambil $x = 0$. Tidak ada $y \in \mathbb{R}$ yang memenuhi $0 \cdot y = 1$.`,
          en: R`**(a) False.** Counterexample: take $x = 0$. No $y \in \mathbb{R}$ satisfies $0 \cdot y = 1$.`,
        },
        {
          id: R`**(b) Benar.** Pilih saksi tetap $y = 0 \in \mathbb{R}$; maka untuk setiap $x \in \mathbb{R}$, berlaku $x \cdot 0 = 0$.`,
          en: R`**(b) True.** Choose the fixed witness $y = 0 \in \mathbb{R}$; then for every $x \in \mathbb{R}$, $x \cdot 0 = 0$.`,
        },
        {
          id: R`**(c) Benar.** Untuk sebarang $x \in \mathbb{R}$, pilih $y = -x \in \mathbb{R}$ sehingga $x + (-x) = 0$.`,
          en: R`**(c) True.** Given any $x \in \mathbb{R}$, choose $y = -x \in \mathbb{R}$ so that $x + (-x) = 0$.`,
        },
        {
          id: R`**(d) Salah.** Andaikan ada $x_0 \in \mathbb{R}$ tetap; pilih $y = 1 - x_0$, maka $x_0 + y = 1 \neq 0$.`,
          en: R`**(d) False.** For any candidate fixed $x_0 \in \mathbb{R}$, picking $y = 1 - x_0$ gives $x_0 + y = 1 \neq 0$.`,
        },
      ],
    },
    {
      id: 'prob-1-3',
      code: 'Prob 1.3',
      difficulty: 'Honors',
      category: 'Conceptual & MER',
      source: 'UPI / UNY Didaktik Logika (PCK)',
      prompt: {
        id: R`Seorang siswa SMA menulis di papan tulis: *"Teorema Pythagoras mengatakan jika $\triangle ABC$ siku-siku di $C$, maka $a^2 + b^2 = c^2$. Karena $\triangle PQR$ memiliki sisi $3, 4, 6$ yang tidak memenuhi $3^2 + 4^2 = 6^2$, maka $\triangle PQR$ bukan siku-siku di $R$. Jadi saya menggunakan konvers Teorema Pythagoras!"*
Identifikasi kekeliruan logika siswa tersebut dan rancang penjelasan didaktik singkat (2–3 kalimat) untuk meluruskannya tanpa mematahkan rasa percaya dirinya.`,
        en: R`A secondary student writes on the board: *"Pythagoras’s theorem says if $\triangle ABC$ is right-angled at $C$, then $a^2 + b^2 = c^2$. Since $\triangle PQR$ has sides $3, 4, 6$ failing $3^2 + 4^2 = 6^2$, $\triangle PQR$ is not right-angled at $R$. So I used the converse of Pythagoras’s theorem!"*
Diagnose the student’s logical conflation and craft a brief pedagogical explanation (2–3 sentences) clarifying the distinction constructively.`,
      },
      hint: {
        id: R`Bandingkan bentuk argumen siswa ($\neg Q \to \neg P$) dengan konvers ($Q \to P$). Yang mana yang secara otomatis ekuivalen dengan $P \to Q$ tanpa bukti tambahan?`,
        en: R`Compare the student’s inference ($\neg Q \to \neg P$) with the converse ($Q \to P$). Which one is automatically equivalent to $P \to Q$ with no extra proof required?`,
      },
      solution: [
        {
          id: R`**Diagnosis Logika:** Penalaran matematis siswa sebenarnya **100% sah**, namun labelnya tertukar: ia menggunakan **kontraposisi** ($\neg Q \to \neg P$), bukan **konvers** ($Q \to P$). Kontraposisi otomatis benar begitu $P \to Q$ terbukti, sedangkan konvers Teorema Pythagoras (*"jika $a^2+b^2=c^2$ maka siku-siku"*) memerlukan bukti terpisah (Euclid *Elements* I.48).`,
          en: R`**Logical Diagnosis:** The student’s mathematical deduction is **100% valid**, but mislabeled: they used the **contrapositive** ($\neg Q \to \neg P$), not the **converse** ($Q \to P$). The contrapositive follows automatically from $P \to Q$, whereas the converse of Pythagoras (*"if $a^2+b^2=c^2$, then right-angled"*) requires its own independent proof (Euclid *Elements* I.48).`,
        },
        {
          id: R`**Respons Pedagogis (PCK):** *"Kesimpulanmu tepat sekali! Karena jika segitiga siku-siku pasti memenuhi $a^2+b^2=c^2$, maka kegagalan persamaan itu langsung membuktikan segitiga tak mungkin siku-siku — ini disebut **kontraposisi** (selalu setara dengan teorema aslinya). Adapun **konvers** baru kita pakai saat kita menemukan sisi $5, 12, 13$ yang memenuhi persamaan lalu ingin menyimpulkan sudutnya $90^\circ$."*`,
          en: R`**Pedagogical Response (PCK):** *"Your deduction is spot-on! Since any right triangle must satisfy $a^2+b^2=c^2$, failing the equation immediately rules out a right angle — that is the **contrapositive**, always logically equivalent to the original theorem. The **converse** is what we invoke when sides like $5, 12, 13$ satisfy the equation and we conclude the angle is $90^\circ$."*`,
        },
      ],
    },
    {
      id: 'prob-1-4',
      code: 'Prob 1.4',
      difficulty: 'Challenge',
      category: 'Construction',
      source: 'MIT 6.042J / Complete Connectives',
      prompt: {
        id: R`Operator **NAND** (Sheffer stroke), ditulis $P \uparrow Q \equiv \neg(P \land Q)$, bersifat *functionally complete* (mampu mengekspresikan seluruh perangkai logika proposisional). Nyatakan $\neg P$, $P \land Q$, $P \lor Q$, dan $P \to Q$ **hanya** menggunakan operator $\uparrow$.`,
        en: R`The **NAND** operator (Sheffer stroke), defined by $P \uparrow Q \equiv \neg(P \land Q)$, is *functionally complete*. Express $\neg P$, $P \land Q$, $P \lor Q$, and $P \to Q$ using **only** the operator $\uparrow$.`,
      },
      hint: {
        id: R`Mulailah dari $P \uparrow P \equiv \neg(P \land P) \equiv \neg P$, lalu substitusikan ke definisi $\land$, Hukum De Morgan untuk $\lor$, dan Def 1.1 untuk $\to$.`,
        en: R`Start with $P \uparrow P \equiv \neg(P \land P) \equiv \neg P$, then build $\land$, $\lor$ via De Morgan, and $\to$ via Def 1.1.`,
      },
      solution: [
        {
          id: R`1. **Negasi:** $\neg P \equiv \neg(P \land P) \equiv P \uparrow P$.`,
          en: R`1. **Negation:** $\neg P \equiv \neg(P \land P) \equiv P \uparrow P$.`,
        },
        {
          id: R`2. **Konjungsi:** $P \land Q \equiv \neg(\neg(P \land Q)) \equiv (P \uparrow Q) \uparrow (P \uparrow Q)$.`,
          en: R`2. **Conjunction:** $P \land Q \equiv \neg(\neg(P \land Q)) \equiv (P \uparrow Q) \uparrow (P \uparrow Q)$.`,
        },
        {
          id: R`3. **Disjungsi:** Dengan De Morgan, $P \lor Q \equiv \neg(\neg P \land \neg Q) \equiv (\neg P) \uparrow (\neg Q) \equiv (P \uparrow P) \uparrow (Q \uparrow Q)$.`,
          en: R`3. **Disjunction:** By De Morgan, $P \lor Q \equiv \neg(\neg P \land \neg Q) \equiv (\neg P) \uparrow (\neg Q) \equiv (P \uparrow P) \uparrow (Q \uparrow Q)$.`,
        },
        {
          id: R`4. **Implikasi:** $P \to Q \equiv \neg P \lor Q \equiv \neg(P \land \neg Q) \equiv P \uparrow (\neg Q) \equiv P \uparrow (Q \uparrow Q)$.`,
          en: R`4. **Implication:** $P \to Q \equiv \neg P \lor Q \equiv \neg(P \land \neg Q) \equiv P \uparrow (\neg Q) \equiv P \uparrow (Q \uparrow Q)$.`,
        },
      ],
    },
  ],
};
