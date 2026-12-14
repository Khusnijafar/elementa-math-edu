import { CourseSection } from '../../types/course';

const R = String.raw;

export const section06: CourseSection = {
  id: 'sec-06-functions',
  number: '06',
  roman: 'VI',
  unitTag: {
    id: 'Unit VI · Fungsi, Teori APOS & Kardinalitas Tak Hingga (UAS)',
    en: 'Unit VI · Functions, APOS Theory & Infinite Cardinality (Final)',
  },
  title: {
    id: 'Fungsi, Bijeksi, Teori APOS & Kardinalitas Tak Hingga Cantor',
    en: 'Functions, Bijections, APOS Theory & Cantor’s Infinite Cardinality',
  },
  subtitle: {
    id: 'Definisi fungsi sebagai relasi fungsional, injeksi–surjeksi–bijeksi, invers dan komposisi, Teori APOS Dubinsky & Citra Konsep Tall–Vinner, Hotel Hilbert, hingga Teorema Diagonal Cantor ($|\\mathbb{N}| < |\\mathbb{R}|$).',
    en: 'Functions as functional relations, injections–surjections–bijections, composition and inverses, Dubinsky’s APOS & Tall–Vinner Concept Image, Hilbert’s Hotel, and Cantor’s Diagonal Theorem ($|\\mathbb{N}| < |\\mathbb{R}|$).',
  },
  estimatedMinutes: 55,
  weeksLabel: {
    id: 'Minggu 14–16 · Menuju UAS',
    en: 'Weeks 14–16 · Final Capstone',
  },
  references: [
    'Velleman · How to Prove It Ch. 5 & Ch. 7',
    'Hammack · Book of Proof Ch. 12 & Ch. 14',
    'Tall & Vinner (1981) · Concept Image vs. Concept Definition',
    'Dubinsky (1991) · APOS Theory in Undergraduate Math Ed',
  ],
  objectives: [
    {
      id: R`Membuktikan sifat injektif, surjektif, dan bijektif suatu pemetaan $f: A \to B$, serta membuktikan bahwa $f$ memiliki invers dua-sisi $f^{-1}$ jika dan hanya jika $f$ bijektif.`,
      en: R`Prove injectivity, surjectivity, and bijectivity of mappings $f: A \to B$, and prove that $f$ admits a two-sided inverse $f^{-1}$ if and only if $f$ is bijective.`,
    },
    {
      id: R`Menganalisis peta maju (*direct image*) $f(S)$ dan prapeta (*preimage*) $f^{-1}(T)$, termasuk perbedaan krusial bahwa $f^{-1}$ mengawetkan irisan sedangkan $f$ secara umum tidak.`,
      en: R`Analyze direct images $f(S)$ and preimages $f^{-1}(T)$, including the crucial asymmetry that $f^{-1}$ preserves intersections whereas $f$ generally does not.`,
    },
    {
      id: R`Membuktikan keterbilangan $\mathbb{Z}$ dan $\mathbb{Q}$ melalui bijeksi eksplisit, serta membuktikan **ketakterbilangan $\mathbb{R}$** dan **Teorema Cantor** ($|A| < |\mathcal{P}(A)|$) menggunakan argumen diagonal.`,
      en: R`Prove countability of $\mathbb{Z}$ and $\mathbb{Q}$ via explicit bijections, and prove **uncountability of $\mathbb{R}$** and **Cantor’s Theorem** ($|A| < |\mathcal{P}(A)|$) via diagonalization.`,
    },
    {
      id: R`Menerapkan kerangka **Tall & Vinner** (*Concept Image vs. Concept Definition*) dan **Teori APOS (Dubinsky)** untuk memetakan perkembangan pemahaman fungsi serta hambatan kognitif konsep tak hingga (*Hilbert’s Hotel*).`,
      en: R`Apply **Tall & Vinner’s** (*Concept Image vs. Concept Definition*) and **Dubinsky’s APOS Theory** to analyze learners’ conception of functions and the cognitive obstacle of infinity (*Hilbert’s Hotel*).`,
    },
  ],
  overview: [
    {
      id: R`Konsep **fungsi** adalah tulang punggung seluruh matematika modern sekaligus objek penelitian pendidikan matematika yang paling intensif dikaji di dunia. Dari sudut pandang formal (§ V), fungsi $f: A \to B$ adalah relasi khusus yang memasangkan **tepat satu** keluaran di kodomain $B$ bagi setiap masukan di domain $A$ — tanpa mengharuskan adanya "rumus aljabar" seperti $f(x) = x^2 + 1$!`,
      en: R`The concept of a **function** is both the backbone of modern mathematics and the most intensively studied topic in mathematics education research worldwide. Formally (building on § V), a function $f: A \to B$ is a specialized relation assigning **uniquely one** output in codomain $B$ to each input in domain $A$ — requiring no algebraic "formula" like $f(x) = x^2 + 1$!`,
    },
    {
      id: R`Puncak perjalanan Semester I membawa kita kepada mahakarya **Georg Cantor (1874–1891)**: menggunakan gagasan **bijeksi** (korespondensi satu-ke-satu), Cantor menemukan cara eksak membandingkan ukuran himpunan tak hingga, mengguncang dunia matematika dengan bukti bahwa **ada hierarki tak hingga dari ketakhinggaan** ($|\mathbb{N}| = |\mathbb{Z}| = |\mathbb{Q}| < |\mathbb{R}| < |\mathcal{P}(\mathbb{R})| < \dots$). Melalui **Teori APOS** dan **Tall & Vinner**, calon guru juga mempelajari bagaimana membimbing siswa menaklukkan lompatan abstraksi terbesar ini.`,
      en: R`The capstone of Semester I culminates in **Georg Cantor’s (1874–1891)** triumph: wielding **bijections**, Cantor invented an exact yardstick for comparing infinite sets, astonishing the mathematical world by proving an **endless hierarchy of infinities** ($|\mathbb{N}| = |\mathbb{Z}| = |\mathbb{Q}| < |\mathbb{R}| < |\mathcal{P}(\mathbb{R})| < \dots$). Guided by **APOS Theory** and **Tall & Vinner**, prospective teachers also master how to scaffold learners across this monumental cognitive leap.`,
    },
  ],
  statements: [
    {
      id: 'stmt-6-1-inj-surj-bij',
      kind: 'definition',
      code: 'Def 6.1',
      title: {
        id: 'Fungsi Injektif, Surjektif, Bijektif & Karakterisasi Invers',
        en: 'Injective, Surjective, Bijective Functions & Inverse Characterization',
      },
      statement: {
        id: R`Suatu relasi $f \subseteq A \times B$ disebut **fungsi** ($f: A \to B$) jika $\forall a \in A,\;\exists! b \in B,\, (a,b) \in f$. Fungsi $f: A \to B$ dikatakan:
1. **Injektif (*one-to-one*):** $\forall x_1, x_2 \in A,\;\big(f(x_1) = f(x_2) \to x_1 = x_2\big)$.
2. **Surjektif (*onto*):** $\forall y \in B,\;\exists x \in A,\; f(x) = y$ (yakni $\operatorname{Ran}(f) = B$).
3. **Bijektif:** sekaligus injektif dan surjektif.

**Teorema Invers:** Fungsi $f: A \to B$ memiliki invers dua-sisi $g: B \to A$ (memenuhi $g \circ f = \operatorname{id}_A$ dan $f \circ g = \operatorname{id}_B$) **jika dan hanya jika** $f$ bijektif.`,
        en: R`A relation $f \subseteq A \times B$ is a **function** ($f: A \to B$) if $\forall a \in A,\;\exists! b \in B,\, (a,b) \in f$. A function $f: A \to B$ is:
1. **Injective (*one-to-one*):** $\forall x_1, x_2 \in A,\;\big(f(x_1) = f(x_2) \to x_1 = x_2\big)$.
2. **Surjective (*onto*):** $\forall y \in B,\;\exists x \in A,\; f(x) = y$ (i.e., $\operatorname{Ran}(f) = B$).
3. **Bijective:** both injective and surjective.

**Inverse Theorem:** A function $f: A \to B$ admits a two-sided inverse $g: B \to A$ ($g \circ f = \operatorname{id}_A$ and $f \circ g = \operatorname{id}_B$) **if and only if** $f$ is bijective.`,
      },
      intuition: {
        id: R`Ubah kodomain, berubah pula sifat surjektivitas! Rumus yang persis sama $f(x) = x^2$: sebagai $f: \mathbb{R} \to \mathbb{R}$ tidak injektif & tidak surjektif; sebagai $f: \mathbb{R} \to [0,\infty)$ surjektif (bukan injektif); dan sebagai $f: [0,\infty) \to [0,\infty)$ **bijektif**! Itu sebabnya domain dan kodomain adalah bagian tak terpisahkan dari identitas sebuah fungsi.`,
        en: R`Change the codomain and surjectivity changes! The identical rule $f(x) = x^2$: as $\mathbb{R} \to \mathbb{R}$ is neither injective nor surjective; as $\mathbb{R} \to [0,\infty)$ is surjective; and as $[0,\infty) \to [0,\infty)$ is **bijective**! Hence domain and codomain are inseparable parts of a function’s identity.`,
      },
      tags: ['injective', 'surjective', 'bijective', 'inverse', 'codomain', 'bijeksi'],
    },
    {
      id: 'stmt-6-2-composition',
      kind: 'theorem',
      code: 'Thm 6.2',
      title: {
        id: 'Sifat Komposisi Fungsi $g \\circ f$',
        en: 'Structural Properties of Function Composition $g \\circ f$',
      },
      statement: {
        id: R`Misalkan $f: A \to B$ dan $g: B \to C$ adalah fungsi. Maka:
1. Jika $f$ dan $g$ keduanya injektif (resp. surjektif, bijektif), maka $g \circ f$ juga injektif (resp. surjektif, bijektif).
2. Jika $g \circ f$ **injektif**, maka fungsi dalam $f$ **wajib injektif** (namun $g$ belum tentu injektif).
3. Jika $g \circ f$ **surjektif**, maka fungsi luar $g$ **wajib surjektif** (namun $f$ belum tentu surjektif).`,
        en: R`Let $f: A \to B$ and $g: B \to C$ be functions. Then:
1. If both $f$ and $g$ are injective (resp. surjective, bijective), then $g \circ f$ is injective (resp. surjective, bijective).
2. If $g \circ f$ is **injective**, then the inner map $f$ **must be injective** ($g$ need not be).
3. If $g \circ f$ is **surjective**, then the outer map $g$ **must be surjective** ($f$ need not be).`,
      },
      proof: [
        {
          id: R`**Bukti (2):** Misalkan $g \circ f$ injektif dan ambil $x_1, x_2 \in A$ dengan $f(x_1) = f(x_2)$. Terapkan $g$ ke kedua ruas: $g(f(x_1)) = g(f(x_2))$, yakni $(g \circ f)(x_1) = (g \circ f)(x_2)$. Karena $g \circ f$ injektif, langsung diperoleh $x_1 = x_2$. Jadi $f$ injektif.`,
          en: R`**Proof of (2):** Assume $g \circ f$ is injective and suppose $f(x_1) = f(x_2)$. Applying $g$ gives $(g \circ f)(x_1) = (g \circ f)(x_2)$; by injectivity of $g \circ f$, $x_1 = x_2$. Hence $f$ is injective.`,
        },
        {
          id: R`**Bukti (3):** Misalkan $g \circ f$ surjektif dan ambil sebarang $z \in C$. Terdapat $x \in A$ sehingga $(g \circ f)(x) = z$. Pilih $y = f(x) \in B$, maka $g(y) = g(f(x)) = z$. Jadi $g$ surjektif.`,
          en: R`**Proof of (3):** Assume $g \circ f$ is surjective and let $z \in C$. There exists $x \in A$ with $(g \circ f)(x) = z$. Setting $y = f(x) \in B$ yields $g(y) = z$. Hence $g$ is surjective.`,
        },
      ],
      tags: ['composition', 'injective', 'surjective', 'komposisi fungsi'],
    },
    {
      id: 'stmt-6-3-cantor-reals',
      kind: 'theorem',
      code: 'Thm 6.3',
      title: {
        id: 'Teorema Diagonal Cantor: Interval $(0, 1)$ & $\\mathbb{R}$ Tak Terbilang ($|\\mathbb{N}| < |\\mathbb{R}|$)',
        en: 'Cantor’s Diagonal Theorem: $(0, 1)$ & $\\mathbb{R}$ Are Uncountable ($|\\mathbb{N}| < |\\mathbb{R}|$)',
      },
      statement: {
        id: R`Tidak terdapat fungsi surjektif (khususnya tidak ada bijeksi) dari $\mathbb{N}$ ke interval $(0, 1) \subset \mathbb{R}$. Dengan demikian himpunan bilangan real $\mathbb{R}$ bersifat **tak terbilang (*uncountable*)**, dengan kardinalitas kontinum $\mathfrak{c} = 2^{\aleph_0} > \aleph_0 = |\mathbb{N}|$.`,
        en: R`There exists no surjection (hence no bijection) from $\mathbb{N}$ onto the interval $(0, 1) \subset \mathbb{R}$. Consequently, $\mathbb{R}$ is **uncountable**, possessing cardinality $\mathfrak{c} = 2^{\aleph_0} > \aleph_0 = |\mathbb{N}|$.`,
      },
      proof: [
        {
          id: R`Andaikan demi kontradiksi bahwa $(0, 1)$ terbilang, sehingga seluruh elemennya dapat didaftarkan oleh suatu surjeksi $f: \mathbb{N} \to (0, 1)$ dalam ekspansi desimal (untuk menghindari ambiguitas $0.4999\dots = 0.5000\dots$, pilih representasi yang tidak berujung angka $9$ berulang):
$$f(1) = 0.\,d_{11}\,d_{12}\,d_{13}\,\dots, \quad f(2) = 0.\,d_{21}\,d_{22}\,d_{23}\,\dots, \quad f(n) = 0.\,d_{n1}\,d_{n2}\,\dots\,d_{nn}\,\dots$$`,
          en: R`Suppose for contradiction that $(0, 1)$ is countable, listed completely by a surjection $f: \mathbb{N} \to (0, 1)$ in decimal expansion (resolving $0.4999\dots = 0.5000\dots$ by forbidding trailing 9s):
$$f(1) = 0.\,d_{11}\,d_{12}\,d_{13}\,\dots, \quad f(2) = 0.\,d_{21}\,d_{22}\,d_{23}\,\dots, \quad f(n) = 0.\,d_{n1}\,d_{n2}\,\dots\,d_{nn}\,\dots$$`,
        },
        {
          id: R`Konstruksikan bilangan real baru $x^* = 0.\,c_1\,c_2\,c_3\,\dots \in (0, 1)$ dengan mengubah setiap digit diagonal $d_{nn}$ menurut aturan aman (menghindari digit $0$ dan $9$ sehingga representasi desimal $x^*$ **tunggal**!):
$$c_n = \begin{cases} 5 & \text{jika } d_{nn} \neq 5, \\ 4 & \text{jika } d_{nn} = 5. \end{cases}$$`,
          en: R`Construct a new real number $x^* = 0.\,c_1\,c_2\,c_3\,\dots \in (0, 1)$ by flipping every diagonal digit $d_{nn}$ via a safe rule (avoiding $0$ and $9$ so $x^*$ has a **unique** decimal representation!):
$$c_n = \begin{cases} 5 & \text{if } d_{nn} \neq 5, \\ 4 & \text{if } d_{nn} = 5. \end{cases}$$`,
        },
        {
          id: R`Untuk setiap $n \in \mathbb{N}$, bilangan $x^*$ berbeda dari $f(n)$ setidaknya pada digit desimal ke-$n$ (sebab $c_n \neq d_{nn}$ dan tidak ada isu ekor $9$ berulang). Jadi $x^* \neq f(n)$ untuk semua $n \in \mathbb{N}$, bertentangan dengan surjektivitas $f$! Maka $(0,1)$ dan $\mathbb{R}$ tak terbilang.`,
          en: R`For every $n \in \mathbb{N}$, $x^*$ differs from $f(n)$ at the $n$-th decimal place ($c_n \neq d_{nn}$, with no trailing-$9$ ambiguity). Hence $x^* \neq f(n)$ for all $n \in \mathbb{N}$, contradicting surjectivity of $f$! Thus $(0,1)$ and $\mathbb{R}$ are uncountable.`,
        },
      ],
      intuition: {
        id: R`Bayangkan Hotel Hilbert yang tak hingga kamarnya dapat menampung $\mathbb{N}, \mathbb{Z},$ bahkan $\mathbb{Q}$ — tetapi begitu tamu bilangan real $\mathbb{R}$ datang, Hotel Hilbert **benar-benar kehabisan kamar**!`,
        en: R`Hilbert’s Infinite Hotel can effortlessly accommodate $\mathbb{N}, \mathbb{Z},$ and even $\mathbb{Q}$ — yet the instant the real numbers $\mathbb{R}$ arrive, the infinite hotel genuinely **runs out of room**!`,
      },
      tags: ['Cantor', 'diagonal argument', 'uncountable', 'cardinality', 'tak terbilang'],
    },
    {
      id: 'stmt-6-4-cantor-general',
      kind: 'theorem',
      code: 'Thm 6.4',
      title: {
        id: 'Teorema Umum Cantor: $|A| < |\\mathcal{P}(A)|$ untuk Setiap Himpunan $A$',
        en: 'Cantor’s General Theorem: $|A| < |\\mathcal{P}(A)|$ for Every Set $A$',
      },
      statement: {
        id: R`Untuk **sebarang** himpunan $A$ (berhingga maupun tak hingga), tidak ada fungsi surjektif $f: A \to \mathcal{P}(A)$. Karena $x \mapsto \{x\}$ adalah injeksi $A \hookrightarrow \mathcal{P}(A)$, berlaku ketaksamaan kardinal ketat:
$$|A| < |\mathcal{P}(A)|.$$
Akibatnya tidak ada "ketakhinggaan terbesar": $|\mathbb{N}| < |\mathcal{P}(\mathbb{N})| < |\mathcal{P}(\mathcal{P}(\mathbb{N}))| < \cdots$`,
        en: R`For **any** set $A$ (finite or infinite), there is no surjection $f: A \to \mathcal{P}(A)$. Since $x \mapsto \{x\}$ injects $A \hookrightarrow \mathcal{P}(A)$, we have the strict cardinal inequality:
$$|A| < |\mathcal{P}(A)|.$$
Hence there is no "largest infinity": $|\mathbb{N}| < |\mathcal{P}(\mathbb{N})| < |\mathcal{P}(\mathcal{P}(\mathbb{N}))| < \cdots$`,
      },
      proof: [
        {
          id: R`Andaikan ada surjeksi $f: A \to \mathcal{P}(A)$. Konstruksikan himpunan diagonal Russell–Cantor $D \in \mathcal{P}(A)$:
$$D = \{x \in A \mid x \notin f(x)\}.$$`,
          en: R`Suppose a surjection $f: A \to \mathcal{P}(A)$ exists. Form the diagonal subset $D \in \mathcal{P}(A)$:
$$D = \{x \in A \mid x \notin f(x)\}.$$`,
        },
        {
          id: R`Karena $f$ surjektif dan $D \subseteq A$, terdapat elemen $a \in A$ sehingga $f(a) = D$. Sekarang tanyakan: apakah $a \in D$?`,
          en: R`Since $f$ is surjective and $D \subseteq A$, there exists $a \in A$ such that $f(a) = D$. Now ask: is $a \in D$?`,
        },
        {
          id: R`Menurut definisi $D$: $a \in D \iff a \notin f(a) \iff a \notin D$ — suatu kontradiksi! Perhatikan kemiripan struktural yang memesona dengan Paradoks Russell di § II!`,
          en: R`By definition of $D$: $a \in D \iff a \notin f(a) \iff a \notin D$ — a contradiction! Notice the astonishing structural kinship with Russell’s Paradox from § II!`,
        },
      ],
      tags: ['Cantor Theorem', 'power set', 'cardinality', 'diagonalization'],
    },
    {
      id: 'stmt-6-5-apos-tall-vinner',
      kind: 'pedagogy',
      code: 'MER 6.5',
      title: {
        id: 'Citra Konsep Tall & Vinner (1981) dan Teori APOS Dubinsky (1991) pada Konsep Fungsi',
        en: 'Tall & Vinner’s Concept Image (1981) & Dubinsky’s APOS Theory (1991) for Functions',
      },
      statement: {
        id: R`Dua kerangka riset terpenting dalam **Pendidikan Matematika Universitas (RUME)** untuk memahami mengapa mahasiswa kesulitan terhadap definisi formal fungsi:
1. **Tall & Vinner (*Concept Image* vs. *Concept Definition*):** Meskipun mahasiswa menghafal *definisi konsep* fungsi ($f: A \to B$), *citra konsep* tersembunyi di benak mereka sering memaksa bahwa fungsi harus punya "satu rumus mulus" — sehingga mereka menolak fungsi konstan $f(x)=5$, fungsi sepotong-sepotong (*piecewise*), atau fungsi Dirichlet $\mathbf{1}_{\mathbb{Q}}(x)$ sebagai fungsi yang sah!
2. **Teori APOS (Ed Dubinsky — *Action, Process, Object, Schema*):**
   - **Action:** Siswa hanya mampu menghitung $f(3)$ dengan menyubstitusi angka ke rumus secara mekanis.
   - **Process:** Siswa membayangkan fungsi secara mental sebagai transformasi dinamis $x \mapsto f(x)$ (memungkinkan invers dan komposisi).
   - **Object:** Siswa mengenkapsulasi fungsi sebagai **satu entitas utuh** yang dapat dimasukkan ke dalam himpunan fungsi $B^A$, dikomposisikan, atau didiferensialkan oleh operator $D(f) = f'$.
   - **Schema:** Jejaring terpadu aksi, proses, dan objek (bijeksi, ruang fungsi, kardinalitas).`,
        en: R`Two foundational **Research in Undergraduate Mathematics Education (RUME)** frameworks explaining why learners struggle with formal functions:
1. **Tall & Vinner (*Concept Image* vs. *Concept Definition*):** Even when students recite the formal *concept definition* of $f: A \to B$, their hidden *concept image* demands "a single smooth algebraic formula" — causing them to reject constant maps $f(x)=5$, piecewise functions, or the Dirichlet indicator $\mathbf{1}_{\mathbb{Q}}(x)$ as valid functions!
2. **APOS Theory (Ed Dubinsky — *Action, Process, Object, Schema*):**
   - **Action:** Evaluating $f(3)$ strictly by plugging numbers into an explicit formula.
   - **Process:** Interiorizing the mapping as a mental transformation $x \mapsto f(x)$ (enabling composition and inversion).
   - **Object:** Encapsulating a function as a **standalone mathematical entity** that can belong to a function space $B^A$ or be acted upon by the derivative operator $D(f) = f'$.
   - **Schema:** A coherent network integrating actions, processes, and objects across algebra, calculus, and cardinality.`,
      },
      pedagogicalTip: {
        id: R`**Penerapan Kelas Calon Guru:** Tampilkan secara sengaja *contoh non-prototipikal* sejak dini: fungsi berbentuk tabel diskrit, fungsi konstan, fungsi indikator $\mathbf{1}_{\mathbb{Q}}$, dan pemetaan pasangan terurut. Tanpa variasi contoh ini, siswa akan terjebak di tahap **Action** dan mengalami konflik kognitif berat saat bertemu Analisis Real & Aljabar Linear.`,
        en: R`**Classroom Implementation:** Deliberately introduce *non-prototypical examples* early: discrete arrow tables, constant maps, indicator functions $\mathbf{1}_{\mathbb{Q}}$, and set-of-pairs maps. Without these, learners stall at the **Action** stage and suffer acute cognitive conflict in Real Analysis and Linear Algebra.`,
      },
      tags: ['APOS Theory', 'Dubinsky', 'Tall Vinner', 'Concept Image', 'MER', 'PCK', 'RUME'],
    },
  ],
  workedExamples: [
    {
      id: 'ex-6-1',
      code: 'Ex 6.1',
      title: {
        id: 'Konstruksi Bijeksi Eksplisit $\\mathbb{N} \\leftrightarrow \\mathbb{Z}$ (Keterbilangan Bilangan Bulat)',
        en: 'Explicit Bijection $\\mathbb{N} \\leftrightarrow \\mathbb{Z}$ (Countability of the Integers)',
      },
      problem: {
        id: R`Meskipun $\mathbb{N} = \{1, 2, 3, \dots\}$ adalah himpunan bagian sejati dari $\mathbb{Z}$, buktikan bahwa $|\mathbb{N}| = |\mathbb{Z}|$ dengan mengonstruksi suatu **bijeksi eksplisit** $f: \mathbb{N} \to \mathbb{Z}$ dan membuktikan injektivitas serta surjektivitasnya.`,
        en: R`Even though $\mathbb{N} = \{1, 2, 3, \dots\}$ is a proper subset of $\mathbb{Z}$, prove $|\mathbb{N}| = |\mathbb{Z}|$ by constructing an **explicit bijection** $f: \mathbb{N} \to \mathbb{Z}$ and proving both injectivity and surjectivity.`,
      },
      strategy: {
        id: R`Daftarkan elemen $\mathbb{Z}$ secara bergantian bolak-balik: $0, 1, -1, 2, -2, 3, -3, \dots$ — kirim bilangan ganjil ke bilangan bulat tak positif ($\le 0$) dan bilangan genap ke bilangan bulat positif ($> 0$)!`,
        en: R`Weave through $\mathbb{Z}$ alternating outward: $0, 1, -1, 2, -2, 3, -3, \dots$ — map odd naturals to nonpositive integers ($\le 0$) and even naturals to positive integers ($> 0$)!`,
      },
      steps: [
        {
          id: R`Definisikan $f: \mathbb{N} \to \mathbb{Z}$ secara sepotong-sepotong:
$$f(n) = \begin{cases} \dfrac{n}{2} & \text{jika } n \text{ genap}, \\[6pt] -\dfrac{n - 1}{2} & \text{jika } n \text{ ganjil}. \end{cases}$$
Cek nilai awal: $f(1)=0,\; f(2)=1,\; f(3)=-1,\; f(4)=2,\; f(5)=-2,\dots$`,
          en: R`Define $f: \mathbb{N} \to \mathbb{Z}$ piecewise:
$$f(n) = \begin{cases} \dfrac{n}{2} & \text{if } n \text{ is even}, \\[6pt] -\dfrac{n - 1}{2} & \text{if } n \text{ is odd}. \end{cases}$$
Check initial outputs: $f(1)=0,\; f(2)=1,\; f(3)=-1,\; f(4)=2,\; f(5)=-2,\dots$`,
        },
        {
          id: R`**Injektif:** Misalkan $f(m) = f(n)$. Karena $f(\text{genap}) > 0$ sedangkan $f(\text{ganjil}) \le 0$, $m$ dan $n$ wajib berparitas sama. Jika keduanya genap, $\frac{m}{2} = \frac{n}{2} \implies m = n$. Jika keduanya ganjil, $-\frac{m-1}{2} = -\frac{n-1}{2} \implies m = n$.`,
          en: R`**Injective:** Suppose $f(m) = f(n)$. Since $f(\text{even}) > 0$ and $f(\text{odd}) \le 0$, $m$ and $n$ must share parity. If both even, $\frac{m}{2} = \frac{n}{2} \implies m = n$; if both odd, $-\frac{m-1}{2} = -\frac{n-1}{2} \implies m = n$.`,
        },
        {
          id: R`**Surjektif:** Ambil sebarang $k \in \mathbb{Z}$. Jika $k > 0$, pilih $n = 2k \in \mathbb{N}$ (genap), maka $f(2k) = k$. Jika $k \le 0$, pilih $n = 1 - 2k \in \mathbb{N}$ (ganjil, $\ge 1$), maka $f(1-2k) = -\frac{-2k}{2} = k$. Jadi $f$ bijektif dan $|\mathbb{N}| = |\mathbb{Z}| = \aleph_0$.`,
          en: R`**Surjective:** Let $k \in \mathbb{Z}$. If $k > 0$, pick even $n = 2k \in \mathbb{N}$, giving $f(2k) = k$. If $k \le 0$, pick odd $n = 1 - 2k \in \mathbb{N}$, giving $f(1-2k) = k$. Thus $f$ is bijective and $|\mathbb{N}| = |\mathbb{Z}| = \aleph_0$.`,
        },
      ],
      takeaway: {
        id: R`Prinsip Euclid *"keseluruhan lebih besar daripada bagiannya"* hanya berlaku untuk himpunan **berhingga**! Bahkan Dedekind mendefinisikan himpunan tak hingga tepat sebagai himpunan yang dapat dibijeksikan dengan himpunan bagian sejatinya sendiri.`,
        en: R`Euclid’s maxim *"the whole is greater than the part"* holds only for **finite** sets! Dedekind famously defined an infinite set precisely as one admitting a bijection onto a proper subset of itself.`,
      },
    },
    {
      id: 'ex-6-2',
      code: 'Ex 6.2',
      title: {
        id: 'Keterbilangan $\\mathbb{N} \\times \\mathbb{N}$ (Fungsi Pasangan Cantor) & Konsekuensinya bagi $\\mathbb{Q}$',
        en: 'Countability of $\\mathbb{N} \\times \\mathbb{N}$ via the Cantor Pairing Function & $\\mathbb{Q}$',
      },
      problem: {
        id: R`Buktikan bahwa $\mathbb{N} \times \mathbb{N}$ terbilang dengan menunjukkan bahwa **fungsi injektif** $g(m, n) = 2^m 3^n$ dari $\mathbb{N} \times \mathbb{N}$ ke $\mathbb{N}$ bersifat satu-ke-satu (memanfaatkan ketunggalan faktorisasi prima), lalu simpulkan keterbilangan $\mathbb{Q}^+$.`,
        en: R`Prove $\mathbb{N} \times \mathbb{N}$ is countable by showing that $g(m, n) = 2^m 3^n$ maps $\mathbb{N} \times \mathbb{N} \hookrightarrow \mathbb{N}$ injectively (via unique prime factorization), and deduce the countability of $\mathbb{Q}^+$.`,
      },
      strategy: {
        id: R`Gunakan fakta standar: himpunan tak hingga $X$ terbilang jika terdapat injeksi $X \hookrightarrow \mathbb{N}$ (karena setiap himpunan bagian tak hingga dari $\mathbb{N}$ terbilang).`,
        en: R`Use the standard criterion: an infinite set $X$ is countable whenever an injection $X \hookrightarrow \mathbb{N}$ exists (since every infinite subset of $\mathbb{N}$ is countable).`,
      },
      steps: [
        {
          id: R`Definisikan $g: \mathbb{N} \times \mathbb{N} \to \mathbb{N}$ oleh $g(m, n) = 2^m 3^n$. Misalkan $g(m_1, n_1) = g(m_2, n_2)$, yakni $2^{m_1} 3^{n_1} = 2^{m_2} 3^{n_2}$.`,
          en: R`Define $g: \mathbb{N} \times \mathbb{N} \to \mathbb{N}$ by $g(m, n) = 2^m 3^n$. Suppose $g(m_1, n_1) = g(m_2, n_2)$, so $2^{m_1} 3^{n_1} = 2^{m_2} 3^{n_2}$.`,
        },
        {
          id: R`Berdasarkan **ketunggalan faktorisasi prima** (Teorema Dasar Aritmetika), eksponen prima $2$ dan $3$ di kedua ruas wajib sama persis: $m_1 = m_2$ dan $n_1 = n_2$, sehingga $(m_1, n_1) = (m_2, n_2)$. Jadi $g$ injektif!`,
          en: R`By **unique prime factorization** (Fundamental Theorem of Arithmetic), the exponents of primes $2$ and $3$ must match identically: $m_1 = m_2$ and $n_1 = n_2$, so $(m_1, n_1) = (m_2, n_2)$. Thus $g$ is injective!`,
        },
        {
          id: R`Untuk setiap $q \in \mathbb{Q}^+$, tulis $q = \frac{p}{r}$ dalam bentuk paling sederhana ($\gcd(p,r)=1, p,r \in \mathbb{N}$), lalu kirim $q \mapsto 2^p 3^r \in \mathbb{N}$. Pemetaan ini injektif, sehingga $|\mathbb{N}| \le |\mathbb{Q}^+| \le |\mathbb{N}|$. Dengan Teorema Cantor–Schröder–Bernstein, $|\mathbb{Q}^+| = |\mathbb{Q}| = \aleph_0$!`,
          en: R`For each $q \in \mathbb{Q}^+$, write $q = \frac{p}{r}$ in lowest terms ($\gcd(p,r)=1, p,r \in \mathbb{N}$) and send $q \mapsto 2^p 3^r \in \mathbb{N}$. This map is injective, so $|\mathbb{N}| \le |\mathbb{Q}^+| \le |\mathbb{N}|$. By Cantor–Schröder–Bernstein, $|\mathbb{Q}^+| = |\mathbb{Q}| = \aleph_0$!`,
        },
      ],
      takeaway: {
        id: R`Meskipun bilangan rasional $\mathbb{Q}$ rapat (*dense*) di setiap celah garis bilangan real, ukurannya secara kardinal tetap sama dengan $\mathbb{N}$ — menandakan bahwa **hampir seluruh** titik pada garis real adalah bilangan irasional!`,
        en: R`Even though $\mathbb{Q}$ is dense in every interval of the real line, its cardinality matches $\mathbb{N}$ — revealing that **almost all** points on the real line are irrational!`,
      },
    },
  ],
  labId: 'bijection-cantor',
  videos: [
    {
      id: 'vid-6-1',
      youtubeId: 'bZred_Ksz2k',
      title: 'INJECTIVE, SURJECTIVE, and BIJECTIVE FUNCTIONS — Discrete Mathematics',
      channel: 'TrevTutor',
      institution: 'Discrete Mathematics Series',
      duration: '17:14',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Penjelasan lengkap diagram panah dan teknik pembuktian aljabar formal untuk fungsi injektif (*one-to-one*), surjektif (*onto*), dan bijektif beserta contoh perubahan kodomain.`,
        en: R`Complete arrow-diagram intuition and formal algebraic proof techniques for injective (*one-to-one*), surjective (*onto*), and bijective functions including codomain shifts.`,
      },
      focusPoints: [
        {
          id: R`Template standar membuktikan injektivitas ($f(a)=f(b) \implies a=b$) vs. surjektivitas (memecahkan $f(x)=y$ untuk $x$).`,
          en: R`Standard proof templates for injectivity ($f(a)=f(b) \implies a=b$) vs. surjectivity (solving $f(x)=y$ for $x$).`,
        },
        {
          id: R`Dampak kritis penulisan domain dan kodomain terhadap sifat fungsi.`,
          en: R`Critical impact of domain and codomain specification on function classification.`,
        },
      ],
    },
    {
      id: 'vid-6-2',
      youtubeId: 'OxGsU8oIWjY',
      title: 'How An Infinite Hotel Ran Out Of Room',
      channel: 'Veritasium',
      institution: 'Dr. Derek Muller & Prof. Alex Kontorovich (Rutgers)',
      duration: '6:06',
      style: 'Visual Intuition',
      summary: {
        id: R`Visualisasi brilian Paradoks Hotel Hilbert dari $n \mapsto n+1$, bus tak hingga ($n \mapsto 2n$), tak hingga bus ($2^c 3^s$), hingga saat bus bilangan real Cantor membuat hotel benar-benar penuh.`,
        en: R`A brilliant visual journey through Hilbert’s Infinite Hotel — from $n \mapsto n+1$, an infinite bus ($n \mapsto 2n$), infinitely many buses ($2^c 3^s$), to the moment Cantor’s real-number bus overflows the hotel.`,
      },
      focusPoints: [
        {
          id: R`Penggunaan faktorisasi prima $2^c 3^s$ tepat seperti pada Contoh 6.2 di atas!`,
          en: R`Direct use of the prime-power injection $2^c 3^s$ matching Worked Proof Ex 6.2 above!`,
        },
        {
          id: R`Media pemicu diskusi kelas paling efektif untuk mengatasi *epistemological obstacle* konsep tak hingga.`,
          en: R`The single most effective classroom hook for overcoming epistemological obstacles around infinity.`,
        },
      ],
    },
    {
      id: 'vid-6-3',
      youtubeId: 'elvOZm0d4H0',
      title: 'Infinity Is Bigger Than You Think — Numberphile',
      channel: 'Numberphile',
      institution: 'Dr. James Grime (University of Cambridge)',
      duration: '7:59',
      style: 'Foundations & Paradox',
      summary: {
        id: R`Dr. James Grime memaparkan Argumen Diagonal Georg Cantor secara jernih dan interaktif di atas kertas cokelat khas Numberphile, membuktikan ketakterbilangan $(0, 1)$ serta hierarki bilangan Aleph.`,
        en: R`Dr. James Grime presents Georg Cantor’s Diagonal Argument with signature Numberphile clarity, proving the uncountability of $(0, 1)$ and the hierarchy of Aleph infinities.`,
      },
      focusPoints: [
        {
          id: R`Konstruksi langkah demi langkah bilangan diagonal yang luput dari daftar tak hingga mana pun.`,
          en: R`Step-by-step construction of the diagonal real missing from any purported infinite listing.`,
        },
        {
          id: R`Kontras ukuran tak hingga terbilang ($\aleph_0$) vs. tak terbilang ($\mathfrak{c}$).`,
          en: R`Contrasting countable infinity ($\aleph_0$) against the uncountable continuum ($\mathfrak{c}$).`,
        },
      ],
    },
  ],
  problems: [
    {
      id: 'prob-6-1',
      code: 'Prob 6.1',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Velleman §5.2 / ITB',
      prompt: {
        id: R`Tinjau fungsi $f: \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}$ yang didefinisikan oleh:
$$f(x) = \frac{3x + 1}{x - 2}.$$
Buktikan secara formal bahwa $f$ **bijektif** dan tentukan rumus eksplisit inversnya $f^{-1}(y)$.`,
        en: R`Consider the function $f: \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}$ defined by:
$$f(x) = \frac{3x + 1}{x - 2}.$$
Prove formally that $f$ is **bijective** and derive the explicit formula for $f^{-1}(y)$.`,
      },
      hint: {
        id: R`Tulis ulang $f(x) = 3 + \frac{7}{x - 2}$! Bentuk ini membuat pembuktian injektif dan pemecahan $y = f(x)$ untuk surjektif menjadi sangat singkat.`,
        en: R`Rewrite $f(x) = 3 + \frac{7}{x - 2}$! This form makes both injectivity and solving $y = f(x)$ for surjectivity effortless.`,
      },
      solution: [
        {
          id: R`Perhatikan bahwa $f(x) = \frac{3(x-2) + 7}{x-2} = 3 + \frac{7}{x-2}$. Karena $\frac{7}{x-2} \neq 0$, keluaran tidak pernah $3$, jadi kodomain sah.`,
          en: R`Observe $f(x) = \frac{3(x-2) + 7}{x-2} = 3 + \frac{7}{x-2}$. Since $\frac{7}{x-2} \neq 0$, outputs never equal $3$, so $f$ is well-typed.`,
        },
        {
          id: R`**Injektif:** Jika $3 + \frac{7}{x_1 - 2} = 3 + \frac{7}{x_2 - 2}$, maka $\frac{7}{x_1 - 2} = \frac{7}{x_2 - 2} \implies x_1 - 2 = x_2 - 2 \implies x_1 = x_2$.`,
          en: R`**Injective:** If $3 + \frac{7}{x_1 - 2} = 3 + \frac{7}{x_2 - 2}$, then $x_1 - 2 = x_2 - 2$, so $x_1 = x_2$.`,
        },
        {
          id: R`**Surjektif & Invers:** Ambil sebarang $y \in \mathbb{R} \setminus \{3\}$. Pilih $x = 2 + \frac{7}{y - 3} = \frac{2y + 1}{y - 3}$. Karena $y \neq 3$, $x$ terdefinisi dan $x \neq 2$ (sebab $\frac{7}{y-3} \neq 0$). Verifikasi: $f(x) = 3 + \frac{7}{7/(y-3)} = y$. Jadi $f$ bijektif dengan $f^{-1}(y) = \frac{2y+1}{y-3}$.`,
          en: R`**Surjective & Inverse:** For any $y \neq 3$, set $x = 2 + \frac{7}{y - 3} = \frac{2y + 1}{y - 3}$. Then $x \neq 2$ and $f(x) = 3 + \frac{7}{7/(y-3)} = y$. Thus $f$ is bijective with $f^{-1}(y) = \frac{2y+1}{y-3}$.`,
        },
      ],
    },
    {
      id: 'prob-6-2',
      code: 'Prob 6.2',
      difficulty: 'Honors',
      category: 'Proof & Rigor',
      source: 'UI Dasar Matematika / Analisis Real Pengantar',
      prompt: {
        id: R`Untuk sebarang fungsi $f: A \to B$ dan himpunan bagian $S_1, S_2 \subseteq A$, buktikan bahwa:
$$f(S_1 \cap S_2) \;\subseteq\; f(S_1) \cap f(S_2),$$
berikan **contoh penyangkal** bahwa inklusi sebaliknya secara umum salah, dan buktikan bahwa kesamaan $f(S_1 \cap S_2) = f(S_1) \cap f(S_2)$ berlaku untuk semua $S_1, S_2 \subseteq A$ **jika dan hanya jika** $f$ injektif.`,
        en: R`For any function $f: A \to B$ and subsets $S_1, S_2 \subseteq A$, prove that:
$$f(S_1 \cap S_2) \;\subseteq\; f(S_1) \cap f(S_2),$$
give a **counterexample** showing the reverse inclusion fails in general, and prove equality holds for all $S_1, S_2 \subseteq A$ **if and only if** $f$ is injective.`,
      },
      hint: {
        id: R`Untuk contoh penyangkal, gunakan fungsi tak injektif $f(x) = x^2$ dengan $S_1 = \{-1\}$ dan $S_2 = \{1\}$.`,
        en: R`For a counterexample, use the non-injective map $f(x) = x^2$ with $S_1 = \{-1\}$ and $S_2 = \{1\}$.`,
      },
      solution: [
        {
          id: R`**Inklusi ($\subseteq$):** Ambil $y \in f(S_1 \cap S_2)$. Ada $x \in S_1 \cap S_2$ dengan $f(x) = y$. Karena $x \in S_1$ dan $x \in S_2$, maka $y = f(x) \in f(S_1)$ dan $y = f(x) \in f(S_2)$, yakni $y \in f(S_1) \cap f(S_2)$.`,
          en: R`**Inclusion ($\subseteq$):** If $y \in f(S_1 \cap S_2)$, then $y = f(x)$ for some $x \in S_1 \cap S_2$, so $y \in f(S_1)$ and $y \in f(S_2)$.`,
        },
        {
          id: R`**Contoh Penyangkal:** Ambil $f(x) = x^2$, $S_1 = \{-1\}$, $S_2 = \{1\}$. Maka $f(S_1 \cap S_2) = f(\emptyset) = \emptyset$, tetapi $f(S_1) \cap f(S_2) = \{1\} \cap \{1\} = \{1\} \neq \emptyset$.`,
          en: R`**Counterexample:** Take $f(x) = x^2$, $S_1 = \{-1\}$, $S_2 = \{1\}$. Then $f(S_1 \cap S_2) = \emptyset$, whereas $f(S_1) \cap f(S_2) = \{1\}$.`,
        },
        {
          id: R`**Karakterisasi Injektif:** Jika $f$ injektif dan $y \in f(S_1) \cap f(S_2)$, ada $x_1 \in S_1, x_2 \in S_2$ dengan $f(x_1) = y = f(x_2) \implies x_1 = x_2 \in S_1 \cap S_2$, jadi $y \in f(S_1 \cap S_2)$. Sebaliknya, jika $f$ tak injektif ($f(a) = f(b)$ dengan $a \neq b$), ambil $S_1 = \{a\}, S_2 = \{b\}$ untuk menggagalkan kesamaan.`,
          en: R`**Injectivity Characterization:** If $f$ is injective and $y \in f(S_1) \cap f(S_2)$, then $f(x_1) = y = f(x_2)$ forces $x_1 = x_2 \in S_1 \cap S_2$, so $y \in f(S_1 \cap S_2)$. Conversely, if $f(a)=f(b)$ for $a \neq b$, taking $S_1=\{a\}, S_2=\{b\}$ breaks equality.`,
        },
      ],
    },
    {
      id: 'prob-6-3',
      code: 'Prob 6.3',
      difficulty: 'Honors',
      category: 'Conceptual & MER',
      source: 'UPI / UNY RUME — Tall & Vinner + APOS',
      prompt: {
        id: R`Saat Anda menanyakan *"Apakah relasi $f: \mathbb{R} \to \mathbb{R}$ yang didefinisikan oleh $f(x) = 1$ jika $x \in \mathbb{Q}$ dan $f(x) = 0$ jika $x \notin \mathbb{Q}$ (Fungsi Dirichlet) merupakan sebuah fungsi?"*, seorang siswa menjawab: *"Bukan! Karena grafiknya tidak bisa digambar dengan satu tarikan pensil dan tidak punya satu rumus tunggal!"*
Analisis respons siswa tersebut menggunakan teori **Tall & Vinner** dan tahap **APOS**, lalu susun pertanyaan penuntun untuk memperbaiki konsepnya.`,
        en: R`When asked whether the Dirichlet map $f: \mathbb{R} \to \mathbb{R}$ ($f(x)=1$ for $x \in \mathbb{Q}$, $f(x)=0$ for $x \notin \mathbb{Q}$) is a function, a student answers: *"No! Its graph cannot be drawn in one stroke and it doesn’t have a single algebraic formula!"*
Analyze this response via **Tall & Vinner** and **APOS Theory**, then craft guiding questions to reconstruct the student’s concept.`,
      },
      hint: {
        id: R`Bedakan mana bagian *concept image* yang terlalu sempit (kontinuitas / satu rumus) dan kembalikan siswa pada dua syarat eksak *concept definition* (setiap input punya tepat satu output).`,
        en: R`Diagnose the overly narrow *concept image* (continuity / single-formula bias) and anchor the student back to the two exact criteria of the *concept definition* (existence & uniqueness of output).`,
      },
      solution: [
        {
          id: R`**Analisis Tall & Vinner & APOS:** Siswa mengalami **konflik citra konsep (*evoked concept image*)** yang menyamakan "fungsi" dengan "kurva mulus berumus tunggal", serta masih berada di tahap **Action** APOS (mengira fungsi harus berupa satu instruksi hitung aljabar).`,
          en: R`**Tall & Vinner & APOS Analysis:** The student’s **evoked concept image** conflates "function" with "continuous single-formula curve," reflecting an **Action-level** APOS view demanding one algebraic calculation recipe.`,
        },
        {
          id: R`**Pertanyaan Penuntun (Didaktik):** *"Mari kita uji definisi formalnya! Ambil input apa saja: $x = \frac{3}{5}$, berapa keluarannya? ($1$, tunggal). Ambil $x = \sqrt{2}$, berapa keluarannya? ($0$, tunggal). Adakah satu bilangan real $x$ yang tidak punya keluaran, atau punya dua keluaran sekaligus? Karena tidak ada, syarat fungsi terpenuhi 100% — kekontinuan dan keterlukisan adalah sifat tambahan, bukan syarat menjadi fungsi!"*`,
          en: R`**Guiding Questions (Didactics):** *"Let’s test the formal definition! Plug in $x = \frac{3}{5}$: what is the output? ($1$, unique). Plug in $x = \sqrt{2}$: what is the output? ($0$, unique). Is there any real number with zero outputs or two outputs? Since every input has exactly one output, it is 100% a function — smoothness and single formulas are special bonuses, not prerequisites!"*`,
        },
      ],
    },
    {
      id: 'prob-6-4',
      code: 'Prob 6.4',
      difficulty: 'Challenge',
      category: 'Construction',
      source: 'Cambridge IA Numbers & Sets / Kardinalitas',
      prompt: {
        id: R`Konstruksikan sebuah **bijeksi eksplisit** antara interval terbuka $(0, 1)$ dan interval tertutup $[0, 1]$ (membuktikan $|(0, 1)| = |[0, 1]|$ tanpa menggunakan Teorema Cantor–Schröder–Bernstein!).`,
        en: R`Construct an **explicit bijection** between the open interval $(0, 1)$ and the closed interval $[0, 1]$ (proving $|(0, 1)| = |[0, 1]|$ directly without invoking Cantor–Schröder–Bernstein!).`,
      },
      hint: {
        id: R`Gunakan **trik Hotel Hilbert** di dalam interval! Pilih barisan terbilang $S = \left\{\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots\right\} \subset (0, 1)$, lalu geser setiap elemen $S$ dua langkah untuk "menyerap" kedua titik ujung $0$ dan $1$, sementara titik-titik di luar $S$ dibiarkan tetap!`,
        en: R`Apply the **Hilbert’s Hotel shift** inside the interval! Isolate a countable sequence $S = \left\{\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots\right\} \subset (0, 1)$, shift $S$ by two slots to absorb endpoints $0$ and $1$, and leave every point outside $S$ fixed!`,
      },
      solution: [
        {
          id: R`Definisikan $f: [0, 1] \to (0, 1)$ dengan menyerap $0$ dan $1$ ke dalam barisan harmonik $\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots$:
$$f(x) = \begin{cases} \frac{1}{2} & \text{jika } x = 0, \\[4pt] \frac{1}{3} & \text{jika } x = 1, \\[4pt] \frac{1}{n+2} & \text{jika } x = \frac{1}{n} \text{ untuk suatu } n \in \mathbb{N},\; n \ge 2, \\[4pt] x & \text{untuk semua } x \text{ lainnya di } (0,1). \end{cases}$$`,
          en: R`Define $f: [0, 1] \to (0, 1)$ by absorbing $0$ and $1$ into the harmonic sequence $\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots$:
$$f(x) = \begin{cases} \frac{1}{2} & \text{if } x = 0, \\[4pt] \frac{1}{3} & \text{if } x = 1, \\[4pt] \frac{1}{n+2} & \text{if } x = \frac{1}{n} \text{ for some } n \in \mathbb{N},\; n \ge 2, \\[4pt] x & \text{for all other } x \in (0,1). \end{cases}$$`,
        },
        {
          id: R`Verifikasi bijeksi: Himpunan $\{0, 1\} \cup \left\{\frac{1}{n} \mid n \ge 2\right\}$ dipetakan secara 1-1 dan pada ke $\left\{\frac{1}{2}, \frac{1}{3}, \frac{1}{4}, \dots\right\}$, sedangkan komplemennya $(0,1) \setminus \left\{\frac{1}{n}\right\}$ dipetakan secara identitas ke dirinya sendiri. Karena kedua bagian saling lepas dan lengkap, $f$ bijektif!`,
          en: R`Bijection check: $\{0, 1\} \cup \left\{\frac{1}{n} \mid n \ge 2\right\}$ maps bijectively onto $\left\{\frac{1}{n} \mid n \ge 2\right\}$, while its complement maps identically onto itself. Since the two domains and ranges partition $[0,1]$ and $(0,1)$ respectively, $f$ is an explicit bijection!`,
        },
      ],
    },
  ],
};
