import { CourseSection } from '../../types/course';

const R = String.raw;

export const section05: CourseSection = {
  id: 'sec-05-relations',
  number: '05',
  roman: 'V',
  unitTag: {
    id: 'Unit V · Relasi Biner, Ekuivalensi & Urutan Parsial',
    en: 'Unit V · Binary Relations, Equivalences & Partial Orders',
  },
  title: {
    id: 'Relasi, Kelas Ekuivalensi, Partisi & Urutan Parsial',
    en: 'Relations, Equivalence Classes, Partitions & Partial Orders',
  },
  subtitle: {
    id: 'Produk Kartesius $A \\times B$, sifat refleksif–simetris–antisimetris–transitif, Teorema Fundamental Relasi Ekuivalensi & Partisi, himpunan kuosien $\\mathbb{Z}/n\\mathbb{Z}$ dan $\\mathbb{Q}$, serta poset & Diagram Hasse.',
    en: 'Cartesian products $A \\times B$, reflexive–symmetric–antisymmetric–transitive axioms, the Fundamental Theorem of Equivalence Relations & Partitions, quotient sets $\\mathbb{Z}/n\\mathbb{Z}$ and $\\mathbb{Q}$, and posets & Hasse diagrams.',
  },
  estimatedMinutes: 50,
  weeksLabel: {
    id: 'Minggu 11–13 · Struktur Relasional',
    en: 'Weeks 11–13 · Relational Structures',
  },
  references: [
    'MIT 6.042J · Lectures 4 & 11 (Relations & Posets)',
    'ITB / UI Dasar Matematika · Bab 5',
    'Velleman · How to Prove It Ch. 4',
    'Hammack · Book of Proof Ch. 11',
  ],
  objectives: [
    {
      id: R`Memverifikasi dan membuktikan sifat refleksif, simetris, antisimetris, dan transitif pada berbagai relasi biner $R \subseteq A \times A$ beserta representasi graf berarahnya.`,
      en: R`Verify and prove reflexivity, symmetry, antisymmetry, and transitivity for binary relations $R \subseteq A \times A$ alongside their directed-graph representations.`,
    },
    {
      id: R`Membuktikan **Teorema Fundamental Relasi Ekuivalensi**: korespondensi satu-ke-satu antara relasi ekuivalensi pada $A$ dan partisi himpunan $A$ menjadi kelas-kelas ekuivalensi yang saling lepas.`,
      en: R`Prove the **Fundamental Theorem of Equivalence Relations**: the exact one-to-one correspondence between equivalence relations on $A$ and partitions of $A$ into disjoint equivalence classes.`,
    },
    {
      id: R`Mengonstruksi himpunan kuosien kongruensi modulo $\mathbb{Z}/n\mathbb{Z}$ dan konstruksi formal bilangan rasional $\mathbb{Q}$ dari kelas ekuivalensi pada $\mathbb{Z} \times \mathbb{Z}^*$, serta membuktikan *well-definedness* operasi.`,
      en: R`Construct modular quotient sets $\mathbb{Z}/n\mathbb{Z}$ and the formal construction of $\mathbb{Q}$ via equivalence classes on $\mathbb{Z} \times \mathbb{Z}^*$, verifying operation well-definedness.`,
    },
    {
      id: R`Menganalisis himpunan terurut parsial (*poset*), Diagram Hasse, elemen minimal/maksimal, serta meluruskan miskonsepsi bahwa "antisimetris adalah lawan dari simetris".`,
      en: R`Analyze partially ordered sets (*posets*), Hasse diagrams, minimal/maximal elements, and resolve the misconception that "antisymmetric means not symmetric."`,
    },
  ],
  overview: [
    {
      id: R`Matematika tidak pernah berhenti pada mempelajari elemen-elemen himpunan secara terisolasi; kekuatannya lahir ketika kita mempelajari **relasi** antar elemen. Secara formal, sebuah relasi biner dari $A$ ke $B$ tak lain adalah sebuah himpunan bagian $R \subseteq A \times B$ — definisi super-hemat yang menyatukan ketaksamaan ($\le$), keterbagian ($\mid$), kekongruenan ($\equiv \pmod n$), kesebangunan segitiga ($\sim$), hingga konsep fungsi di § VI!`,
      en: R`Mathematics rarely studies isolated set elements; its structural power emerges from **relations** between elements. Formally, a binary relation from $A$ to $B$ is simply a subset $R \subseteq A \times B$ — an astonishingly economical definition unifying inequalities ($\le$), divisibility ($\mid$), modular congruence ($\equiv \pmod n$), triangle similarity ($\sim$), and functions in § VI!`,
    },
    {
      id: R`Dua keluarga relasi paling penting di seluruh kurikulum S1 Matematika dan Pendidikan Matematika adalah **Relasi Ekuivalensi** (alat abstraksi untuk mengidentifikasi objek yang "sama secara struktural", seperti pecahan senilai $\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$ yang sebenarnya adalah **satu kelas ekuivalensi**!) dan **Relasi Urutan Parsial** (*posets*), yang melandasi penjadwalan tugas di MIT 6.042J hingga struktur kisi (*lattices*).`,
      en: R`Two relation families dominate undergraduate mathematics and education: **Equivalence Relations** (the abstraction engine identifying structurally identical objects — revealing that equivalent fractions $\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$ are literally **one equivalence class**!) and **Partial Orders** (*posets*), powering scheduling theory in MIT 6.042J and lattice structures.`,
    },
  ],
  statements: [
    {
      id: 'stmt-5-1-properties',
      kind: 'definition',
      code: 'Def 5.1',
      title: {
        id: 'Empat Sifat Fundamental Relasi Biner $R \\subseteq A \\times A$',
        en: 'Four Fundamental Properties of a Binary Relation $R \\subseteq A \\times A$',
      },
      statement: {
        id: R`Misalkan $R \subseteq A \times A$ adalah relasi pada himpunan $A$ (ditulis $a R b$ untuk $(a,b) \in R$). Relasi $R$ dikatakan:
1. **Refleksif:** $\forall a \in A,\; a R a$.
2. **Simetris:** $\forall a, b \in A,\; (a R b \to b R a)$.
3. **Antisimetris:** $\forall a, b \in A,\; \big((a R b \land b R a) \to a = b\big)$.
4. **Transitif:** $\forall a, b, c \in A,\; \big((a R b \land b R c) \to a R c\big)$.

Relasi yang **refleksif, simetris, dan transitif** disebut **Relasi Ekuivalensi** ($\sim$). Relasi yang **refleksif, antisimetris, dan transitif** disebut **Urutan Parsial** ($\preceq$), dan pasangan $(A, \preceq)$ disebut **poset**.`,
        en: R`Let $R \subseteq A \times A$ be a binary relation on $A$ (writing $a R b$ for $(a,b) \in R$). Then $R$ is:
1. **Reflexive:** $\forall a \in A,\; a R a$.
2. **Symmetric:** $\forall a, b \in A,\; (a R b \to b R a)$.
3. **Antisymmetric:** $\forall a, b \in A,\; \big((a R b \land b R a) \to a = b\big)$.
4. **Transitive:** $\forall a, b, c \in A,\; \big((a R b \land b R c) \to a R c\big)$.

A **reflexive, symmetric, transitive** relation is an **Equivalence Relation** ($\sim$). A **reflexive, antisymmetric, transitive** relation is a **Partial Order** ($\preceq$), and $(A, \preceq)$ is called a **poset**.`,
      },
      intuition: {
        id: R`Perhatikan contoh poset klasik: $(\mathcal{P}(X), \subseteq)$ dan $(\mathbb{N}, \mid)$. Keduanya bersifat *parsial* karena tidak semua pasangan elemen dapat dibandingkan (misal pada $\mathbb{N}$ dengan relasi bagi $\mid$, $2 \nmid 3$ dan $3 \nmid 2$).`,
        en: R`Classic posets include $(\mathcal{P}(X), \subseteq)$ and $(\mathbb{N}, \mid)$. Both are *partial* orders because distinct elements need not be comparable (e.g., under divisibility on $\mathbb{N}$, $2 \nmid 3$ and $3 \nmid 2$).`,
      },
      tags: ['reflexive', 'symmetric', 'antisymmetric', 'transitive', 'equivalence', 'poset'],
    },
    {
      id: 'stmt-5-2-fundamental-equiv',
      kind: 'theorem',
      code: 'Thm 5.2',
      title: {
        id: 'Teorema Fundamental Relasi Ekuivalensi & Partisi Himpunan',
        en: 'Fundamental Theorem of Equivalence Relations & Partitions',
      },
      statement: {
        id: R`Misalkan $\sim$ adalah relasi ekuivalensi pada himpunan tak kosong $A$. Untuk setiap $a \in A$, definisikan **kelas ekuivalensi** $[a] = \{x \in A \mid x \sim a\}$. Maka untuk sebarang $a, b \in A$:
1. $a \in [a]$ (setiap kelas tak kosong),
2. $a \sim b \;\Longleftrightarrow\; [a] = [b]$,
3. Jika $[a] \cap [b] \neq \emptyset$, maka $[a] = [b]$ (dua kelas ekuivalensi pasti **identik** atau **saling lepas total**).

Akibatnya, **himpunan kuosien** $A / {\sim} = \{[a] \mid a \in A\}$ membentuk suatu **partisi** atas $A$. Sebaliknya, setiap partisi $\Pi$ atas $A$ menginduksi tepat satu relasi ekuivalensi pada $A$.`,
        en: R`Let $\sim$ be an equivalence relation on a nonempty set $A$. For each $a \in A$, define its **equivalence class** $[a] = \{x \in A \mid x \sim a\}$. Then for all $a, b \in A$:
1. $a \in [a]$ (every class is nonempty),
2. $a \sim b \;\Longleftrightarrow\; [a] = [b]$,
3. If $[a] \cap [b] \neq \emptyset$, then $[a] = [b]$ (any two classes are either **identical** or **completely disjoint**).

Consequently, the **quotient set** $A / {\sim} = \{[a] \mid a \in A\}$ forms a **partition** of $A$. Conversely, every partition $\Pi$ of $A$ induces a unique equivalence relation on $A$.`,
      },
      proof: [
        {
          id: R`**(1)** Karena $\sim$ refleksif, $a \sim a$, sehingga $a \in [a]$ untuk semua $a \in A$, yang juga menjamin $\bigcup_{a \in A} [a] = A$.`,
          en: R`**(1)** By reflexivity, $a \sim a$, so $a \in [a]$ for every $a \in A$, ensuring $\bigcup_{a \in A} [a] = A$.`,
        },
        {
          id: R`**(2)** ($\Rightarrow$) Misalkan $a \sim b$. Ambil sebarang $x \in [a]$, maka $x \sim a$. Dengan transitivitas ($x \sim a$ dan $a \sim b$), diperoleh $x \sim b$, yakni $x \in [b]$. Jadi $[a] \subseteq [b]$. Karena $\sim$ simetris ($b \sim a$), argumen identik memberi $[b] \subseteq [a]$, sehingga $[a] = [b]$. ($\Leftarrow$) Jika $[a] = [b]$, karena $a \in [a]$ (dari 1), maka $a \in [b]$, yakni $a \sim b$.`,
          en: R`**(2)** ($\Rightarrow$) Suppose $a \sim b$. For any $x \in [a]$, we have $x \sim a$; by transitivity, $x \sim b$, so $x \in [b]$, giving $[a] \subseteq [b]$. By symmetry ($b \sim a$), the same argument yields $[b] \subseteq [a]$, so $[a] = [b]$. ($\Leftarrow$) If $[a] = [b]$, then $a \in [a] = [b]$, so $a \sim b$.`,
        },
        {
          id: R`**(3)** Misalkan $[a] \cap [b] \neq \emptyset$, sehingga terdapat $c \in [a] \cap [b]$. Artinya $c \sim a$ dan $c \sim b$. Dengan simetri ($a \sim c$) dan transitivitas ($a \sim c$ dan $c \sim b$), diperoleh $a \sim b$. Menurut (2), $[a] = [b]$. Maka $A/{\sim}$ adalah partisi atas $A$.`,
          en: R`**(3)** Suppose $[a] \cap [b] \neq \emptyset$, and choose $c \in [a] \cap [b]$. Then $c \sim a$ and $c \sim b$. By symmetry ($a \sim c$) and transitivity, $a \sim b$. By (2), $[a] = [b]$. Hence $A/{\sim}$ partitions $A$.`,
        },
      ],
      tags: ['equivalence class', 'partition', 'quotient set', 'kelas ekuivalensi', 'partisi'],
    },
    {
      id: 'stmt-5-3-modular-quotient',
      kind: 'theorem',
      code: 'Thm 5.3',
      title: {
        id: 'Kongruensi Modulo $n$ & Himpunan Kuosien $\\mathbb{Z}/n\\mathbb{Z}$',
        en: 'Congruence Modulo $n$ & The Modular Quotient $\\mathbb{Z}/n\\mathbb{Z}$',
      },
      statement: {
        id: R`Untuk bilangan bulat positif tetap $n \ge 1$, definisikan relasi pada $\mathbb{Z}$:
$$a \equiv b \pmod{n} \;\Longleftrightarrow\; n \mid (a - b).$$
Maka $\equiv \pmod{n}$ adalah relasi ekuivalensi yang mempartisi $\mathbb{Z}$ ke dalam tepat **$n$ kelas sisa**:
$$\mathbb{Z}/n\mathbb{Z} = \big\{[0]_n,\; [1]_n,\; \dots,\; [n-1]_n\big\}.$$
Lebih lanjut, penjumlahan dan perkalian kelas $[a]_n + [b]_n := [a+b]_n$ dan $[a]_n \cdot [b]_n := [ab]_n$ bersifat **terdefinisi dengan baik (*well-defined*)** (tidak bergantung pada wakil kelas yang dipilih).`,
        en: R`For a fixed positive integer $n \ge 1$, define on $\mathbb{Z}$:
$$a \equiv b \pmod{n} \;\Longleftrightarrow\; n \mid (a - b).$$
Then $\equiv \pmod{n}$ is an equivalence relation partitioning $\mathbb{Z}$ into exactly **$n$ residue classes**:
$$\mathbb{Z}/n\mathbb{Z} = \big\{[0]_n,\; [1]_n,\; \dots,\; [n-1]_n\big\}.$$
Moreover, class addition $[a]_n + [b]_n := [a+b]_n$ and multiplication $[a]_n \cdot [b]_n := [ab]_n$ are **well-defined** (independent of representative choice).`,
      },
      proof: [
        {
          id: R`**Ekuivalensi:** (i) $n \mid (a-a) = 0$ (refleksif); (ii) $n \mid (a-b) \implies n \mid -(a-b) = b-a$ (simetris); (iii) jika $a-b = nk$ dan $b-c = n\ell$, maka $a-c = n(k+\ell)$ (transitif). Berdasarkan Algoritma Pembagian, setiap $a \in \mathbb{Z}$ kongruen dengan tepat satu sisa $r \in \{0, 1, \dots, n-1\}$.`,
          en: R`**Equivalence:** (i) $n \mid (a-a) = 0$ (reflexive); (ii) $n \mid (a-b) \implies n \mid (b-a)$ (symmetric); (iii) $a-b = nk$ and $b-c = n\ell$ imply $a-c = n(k+\ell)$ (transitive). By the Division Algorithm, every integer falls into a unique residue class $r \in \{0, \dots, n-1\}$.`,
        },
        {
          id: R`**Well-definedness Perkalian:** Misalkan $[a]_n = [a']_n$ dan $[b]_n = [b']_n$, sehingga $a' = a + nk$ dan $b' = b + n\ell$. Maka:
$$a'b' - ab = (a + nk)(b + n\ell) - ab = n(a\ell + bk + nk\ell),$$
sehingga $n \mid (a'b' - ab)$, yakni $[a'b']_n = [ab]_n$.`,
          en: R`**Well-definedness of Multiplication:** Suppose $[a]_n = [a']_n$ and $[b]_n = [b']_n$, so $a' = a + nk$ and $b' = b + n\ell$. Then:
$$a'b' - ab = (a + nk)(b + n\ell) - ab = n(a\ell + bk + nk\ell),$$
so $n \mid (a'b' - ab)$, confirming $[a'b']_n = [ab]_n$.`,
        },
      ],
      tags: ['modular arithmetic', 'congruence', 'well-defined', 'quotient', 'kongruensi'],
    },
    {
      id: 'stmt-5-4-rational-construction',
      kind: 'pedagogy',
      code: 'MER 5.4',
      title: {
        id: 'Koneksi Kurikulum Sekolah–Universitas: Pecahan Senilai $\\mathbb{Q}$ sebagai Kelas Ekuivalensi',
        en: 'School-to-University Bridge (Felix Klein): Fractions $\\mathbb{Q}$ as Equivalence Classes',
      },
      statement: {
        id: R`Mengapa guru SD/SMP mengajarkan $\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$ meskipun pembilang dan penyebutnya berbeda? Dalam fondasi matematika universitas (serta gagasan terkenal **Felix Klein** tentang *"Elementary Mathematics from an Advanced Standpoint"*), bilangan rasional $\mathbb{Q}$ **didefinisikan** sebagai himpunan kuosien $\big(\mathbb{Z} \times (\mathbb{Z}\setminus\{0\})\big) / {\sim}$ di bawah relasi ekuivalensi:
$$(a, b) \sim (c, d) \;\Longleftrightarrow\; ad = bc.$$
Jadi simbol "$\frac{1}{2}$" sejatinya adalah **satu kelas ekuivalensi tak hingga** $[(1,2)] = \{(1,2), (2,4), (-3,-6), \dots\}$!`,
        en: R`Why do school teachers state $\frac{1}{2} = \frac{2}{4} = \frac{3}{6}$ even though the numerators and denominators differ? In university foundations (and **Felix Klein’s** famous *"Elementary Mathematics from an Advanced Standpoint"*), the rationals $\mathbb{Q}$ are **constructed** as the quotient $\big(\mathbb{Z} \times (\mathbb{Z}\setminus\{0\})\big) / {\sim}$ under the equivalence relation:
$$(a, b) \sim (c, d) \;\Longleftrightarrow\; ad = bc.$$
Thus "$\frac{1}{2}$" is literally **a single infinite equivalence class** $[(1,2)] = \{(1,2), (2,4), (-3,-6), \dots\}$!`,
      },
      pedagogicalTip: {
        id: R`**Mengapa "Penjumlahan Pecahan Lurus" $\frac{a}{b} \oplus \frac{c}{d} := \frac{a+c}{b+d}$ Dilarang Secara Struktural?** Bukan sekadar "aturan buku"! Operasi mediant itu **tidak well-defined** pada kelas ekuivalensi: padahal $\frac{1}{2} = \frac{2}{4}$, tetapi $\frac{1}{2} \oplus \frac{1}{3} = \frac{2}{5} \neq \frac{3}{7} = \frac{2}{4} \oplus \frac{1}{3}$! Pemahaman ini memberi calon guru otoritas konseptual yang mendalam saat mengajar pecahan.`,
        en: R`**Why is "Freshman Fraction Addition" $\frac{a}{b} \oplus \frac{c}{d} := \frac{a+c}{b+d}$ Structurally Illegal?** Not merely because "the textbook says so"! It fails **well-definedness** on equivalence classes: $\frac{1}{2} = \frac{2}{4}$, yet $\frac{1}{2} \oplus \frac{1}{3} = \frac{2}{5} \neq \frac{3}{7} = \frac{2}{4} \oplus \frac{1}{3}$! This Klein connection empowers future teachers with deep conceptual authority.`,
      },
      tags: ['Felix Klein', 'rational numbers', 'well-defined', 'MER', 'PCK', 'fractions'],
    },
    {
      id: 'stmt-5-5-misconception-antisym',
      kind: 'misconception',
      code: 'MER 5.5',
      title: {
        id: 'Dua Miskonsepsi Klasik Relasi: "Antisimetris = Tidak Simetris" & Bukti Palsu Refleksivitas',
        en: 'Two Classic Relation Pitfalls: "Antisymmetric = Not Symmetric" & The Bogus Reflexivity Proof',
      },
      statement: {
        id: R`**Miskonsepsi 1 (Antisimetris vs. Non-Simetris):** Antisimetris **bukan** negasi dari simetris! Relasi kesamaan $R = \{(x,x) \mid x \in A\}$ bersifat **sekaligus simetris DAN antisimetris**; sedangkan $R = \{(1,2), (2,1), (2,3)\}$ pada $\{1,2,3\}$ **tidak simetris DAN tidak antisimetris**.
**Miskonsepsi 2 (Bukti Palsu "Simetris + Transitif $\implies$ Refleksif"):** Mahasiswa sering menulis: *"Ambil $a \in A$. Jika $a R b$, maka dengan simetri $b R a$, lalu dengan transitivitas $a R a$! Jadi refleksif pasti mengikuti simetris + transitif!"* **Di mana letak kesalahannya?** Kata *"Jika $a R b$"* mengasumsikan secara diam-diam bahwa setiap $a \in A$ memiliki minimal satu pasangan $b$ dengan $a R b$! Contoh penyangkal: $A = \{1, 2\}$ dan $R = \{(1,1)\}$ jelas simetris dan transitif, tetapi **tidak refleksif** karena $(2,2) \notin R$!`,
        en: R`**Misconception 1 (Antisymmetric vs. Not Symmetric):** Antisymmetry is **not** the negation of symmetry! The equality relation $R = \{(x,x) \mid x \in A\}$ is **simultaneously symmetric AND antisymmetric**, whereas $R = \{(1,2), (2,1), (2,3)\}$ on $\{1,2,3\}$ is **neither symmetric NOR antisymmetric**.
**Misconception 2 (The Bogus Proof "Symmetric + Transitive $\implies$ Reflexive"):** Students often argue: *"Take $a \in A$. Pick $b$ with $a R b$; by symmetry $b R a$, and by transitivity $a R a$!"* **Where is the hidden bug?** Picking $b$ assumes an element $b$ with $a R b$ actually *exists*! Counterexample: on $A = \{1, 2\}$, $R = \{(1,1)\}$ is symmetric and transitive, yet **not reflexive** because $(2,2) \notin R$!`,
      },
      pedagogicalTip: {
        id: R`**Uji Konseptual Kelas:** Berikan "bukti palsu" Simetris + Transitif $\implies$ Refleksif sebagai soal kuis diskusi kelompok (*Peer Instruction*)! Mengidentifikasi asumsi eksistensi tersembunyi pada $b$ menajamkan kepekaan kuantor ($\exists b$ vs. $\forall a$) dari § I.`,
        en: R`**Classroom Concept Test:** Assign the bogus "Symmetric + Transitive $\implies$ Reflexive" proof in small-group Peer Instruction! Spotting the unstated existential assumption on $b$ dramatically reinforces quantifier sensitivity from § I.`,
      },
      tags: ['antisymmetric', 'bogus proof', 'reflexive', 'MER', 'misconception'],
    },
  ],
  workedExamples: [
    {
      id: 'ex-5-1',
      code: 'Ex 5.1',
      title: {
        id: 'Verifikasi Relasi Ekuivalensi pada $\\mathbb{R}^2$ & Interpretasi Geometris Partisi',
        en: 'Equivalence Relation on $\\mathbb{R}^2$ & Geometric Partition into Concentric Circles',
      },
      problem: {
        id: R`Definisikan relasi $\sim$ pada bidang Kartesius $\mathbb{R}^2$ oleh:
$$(x_1, y_1) \sim (x_2, y_2) \;\Longleftrightarrow\; x_1^2 + y_1^2 = x_2^2 + y_2^2.$$
Buktikan bahwa $\sim$ adalah relasi ekuivalensi dan deskripsikan secara geometris kelas ekuivalensi $[(3, 4)]$ serta himpunan kuosien $\mathbb{R}^2 / {\sim}$.`,
        en: R`Define a relation $\sim$ on the Cartesian plane $\mathbb{R}^2$ by:
$$(x_1, y_1) \sim (x_2, y_2) \;\Longleftrightarrow\; x_1^2 + y_1^2 = x_2^2 + y_2^2.$$
Prove that $\sim$ is an equivalence relation and describe geometrically the equivalence class $[(3, 4)]$ and quotient set $\mathbb{R}^2 / {\sim}$.`,
      },
      strategy: {
        id: R`Amati bahwa $(x_1, y_1) \sim (x_2, y_2) \iff f(x_1,y_1) = f(x_2,y_2)$ untuk fungsi norma kuadrat $f(x,y) = x^2 + y^2$. Setiap relasi kernel fungsi mewarisi refleksivitas, simetri, dan transitivitas langsung dari kesamaan ($=$) di $\mathbb{R}$!`,
        en: R`Observe that $(x_1, y_1) \sim (x_2, y_2) \iff f(x_1,y_1) = f(x_2,y_2)$ for $f(x,y) = x^2 + y^2$. Every function-kernel relation inherits reflexivity, symmetry, and transitivity directly from equality ($=$) in $\mathbb{R}$!`,
      },
      steps: [
        {
          id: R`**Refleksif:** Untuk setiap $(x,y) \in \mathbb{R}^2$, jelas $x^2 + y^2 = x^2 + y^2$, sehingga $(x,y) \sim (x,y)$.`,
          en: R`**Reflexive:** For all $(x,y) \in \mathbb{R}^2$, $x^2 + y^2 = x^2 + y^2$, so $(x,y) \sim (x,y)$.`,
        },
        {
          id: R`**Simetris & Transitif:** Jika $x_1^2+y_1^2 = x_2^2+y_2^2$, maka $x_2^2+y_2^2 = x_1^2+y_1^2$ (simetris). Jika juga $x_2^2+y_2^2 = x_3^2+y_3^2$, maka $x_1^2+y_1^2 = x_3^2+y_3^2$ (transitif).`,
          en: R`**Symmetric & Transitive:** If $x_1^2+y_1^2 = x_2^2+y_2^2$, then $x_2^2+y_2^2 = x_1^2+y_1^2$ (symmetric). If additionally $x_2^2+y_2^2 = x_3^2+y_3^2$, then $x_1^2+y_1^2 = x_3^2+y_3^2$ (transitive).`,
        },
        {
          id: R`**Geometri Kelas & Kuosien:** $[(3,4)] = \{(x,y) \in \mathbb{R}^2 \mid x^2 + y^2 = 25\}$, yakni **lingkaran berpusat di $(0,0)$ berjari-jari $5$**. Himpunan kuosien $\mathbb{R}^2/{\sim}$ mempartisi seluruh bidang datar menjadi koleksi **lingkaran-lingkaran konsentris** berjari-jari $r \ge 0$ (dengan $r=0$ berupa titik asal $\{(0,0)\}$), yang berkorespondensi 1-1 dengan $[0, \infty)$.`,
          en: R`**Geometry of Classes & Quotient:** $[(3,4)] = \{(x,y) \in \mathbb{R}^2 \mid x^2 + y^2 = 25\}$ is the **circle of radius $5$ centered at the origin**. The quotient $\mathbb{R}^2/{\sim}$ partitions the entire Euclidean plane into **concentric circles** of radius $r \ge 0$ (with $r=0$ as the origin singleton), corresponding bijectively to $[0, \infty)$.`,
        },
      ],
      takeaway: {
        id: R`Visualisasi partisi bidang menjadi lingkaran konsentris menjadikan abstraksi himpunan kuosien $A/{\sim}$ langsung tampak konkret secara geometris — persiapan prima menuju ruang kuosien di Aljabar Abstrak dan Topologi.`,
        en: R`Visualizing the plane partitioned into concentric circles makes abstract quotient sets $A/{\sim}$ immediately geometric — prime preparation for quotient groups in Abstract Algebra and quotient spaces in Topology.`,
      },
    },
    {
      id: 'ex-5-2',
      code: 'Ex 5.2',
      title: {
        id: 'Analisis Poset Keterbagian $(D_{12}, \\mid)$ & Diagram Hasse',
        en: 'Analyzing the Divisibility Poset $(D_{12}, \\mid)$ & Hasse Structure',
      },
      problem: {
        id: R`Misalkan $D_{12} = \{1, 2, 3, 4, 6, 12\}$ adalah himpunan pembagi positif dari $12$ dengan relasi keterbagian $a \mid b$. Buktikan $(D_{12}, \mid)$ adalah poset, tentukan relasi tutup (*covering relations*) untuk Diagram Hasse-nya, serta carilah rantai terpanjang (*longest chain*) dan antirantai terbesar (*largest antichain*).`,
        en: R`Let $D_{12} = \{1, 2, 3, 4, 6, 12\}$ be the positive divisors of $12$ ordered by divisibility $a \mid b$. Prove $(D_{12}, \mid)$ is a poset, identify its Hasse covering edges, and find its longest chain and largest antichain.`,
      },
      strategy: {
        id: R`Periksa 3 aksioma poset pada bilangan asli positif, hapus seluruh busur refleksif dan busur transitif (seperti $1 \to 4$ karena $1 \mid 2 \mid 4$) untuk menyisakan busur perkalian dengan satu faktor prima ($2$ atau $3$).`,
        en: R`Verify the 3 poset axioms on positive integers, strip away reflexive loops and transitive edges (such as $1 \to 4$ via $1 \mid 2 \mid 4$) to isolate prime-factor covering steps ($\times 2$ or $\times 3$).`,
      },
      steps: [
        {
          id: R`**Aksioma Poset:** (i) $a \mid a$ ($a = 1 \cdot a$, refleksif); (ii) jika $a \mid b$ dan $b \mid a$ pada bilangan positif, maka $a \le b$ dan $b \le a \implies a = b$ (antisimetris — **hati-hati**: pada $\mathbb{Z}$ gagal karena $2 \mid -2$ dan $-2 \mid 2$!); (iii) jika $b = ak$ dan $c = b\ell$, maka $c = a(k\ell)$ (transitif).`,
          en: R`**Poset Axioms:** (i) $a \mid a$ (reflexive); (ii) for positive integers, $a \mid b$ and $b \mid a$ imply $a \le b$ and $b \le a$, so $a = b$ (antisymmetric — **caution**: fails on $\mathbb{Z}$ since $2 \mid -2$ and $-2 \mid 2$!); (iii) $b=ak, c=b\ell \implies c=a(k\ell)$ (transitive).`,
        },
        {
          id: R`**Busur Diagram Hasse (Covering Relations):** $1 \to 2$, $1 \to 3$, $2 \to 4$, $2 \to 6$, $3 \to 6$, $4 \to 12$, $6 \to 12$. Elemen terkecil adalah $1$ dan elemen terbesar adalah $12$.`,
          en: R`**Hasse Covering Edges:** $1 \to 2$, $1 \to 3$, $2 \to 4$, $2 \to 6$, $3 \to 6$, $4 \to 12$, $6 \to 12$. Minimum element is $1$ and maximum element is $12$.`,
        },
        {
          id: R`**Rantai & Antirantai:** Rantai terpanjang memiliki panjang $4$ (misalnya $1 \mid 2 \mid 4 \mid 12$ atau $1 \mid 2 \mid 6 \mid 12$). Antirantai terbesar berukuran $2$ (misalnya $\{4, 6\}$ atau $\{2, 3\}$ atau $\{3, 4\}$).`,
          en: R`**Chains & Antichains:** A longest chain has size $4$ (e.g., $1 \mid 2 \mid 4 \mid 12$ or $1 \mid 2 \mid 6 \mid 12$). A largest antichain has size $2$ (e.g., $\{4, 6\}$, $\{2, 3\}$, or $\{3, 4\}$).`,
        },
      ],
      takeaway: {
        id: R`Dalam MIT 6.042J Lecture 11, panjang rantai terpanjang poset prasyarat kuliah menentukan jumlah **semester minimum** kelulusan mahasiswa (Teorema Dilworth & penjadwalan paralel)!`,
        en: R`In MIT 6.042J Lecture 11, the longest chain in a course-prerequisite poset determines the **minimum number of semesters** required to graduate (Dilworth’s Theorem & parallel scheduling)!`,
      },
    },
  ],
  videos: [
    {
      id: 'vid-5-1',
      youtubeId: '1nScXLQAQ9A',
      title: 'Lec 11 | MIT 6.042J Mathematics for Computer Science (Relations, Partial Orders & Scheduling)',
      channel: 'MIT OpenCourseWare',
      institution: 'MIT · Dr. Marten van Dijk',
      duration: '1:03:59',
      style: 'MIT 6.042J Lecture',
      summary: {
        id: R`Kuliah lengkap MIT tentang relasi biner, ekuivalensi, urutan parsial (poset), Diagram Hasse, pengurutan topologis, rantai vs. antirantai, dan teorema penjadwalan paralel.`,
        en: R`Full MIT lecture on binary relations, equivalence, partial orders (posets), Hasse diagrams, topological sorting, chains vs. antichains, and parallel scheduling theorems.`,
      },
      focusPoints: [
        {
          id: R`Aplikasi konkret poset dalam menyusun prasyarat kurikulum universitas dan algoritma penjadwalan.`,
          en: R`Concrete application of posets to university prerequisite graphs and parallel task scheduling.`,
        },
        {
          id: R`Bukti konstruktif dualitas rantai dan antirantai (Teorema Mirsky / Dilworth).`,
          en: R`Constructive proof of chain–antichain duality (Mirsky’s / Dilworth’s Theorem).`,
        },
      ],
    },
    {
      id: 'vid-5-2',
      youtubeId: 'T6RUxvJR8i4',
      title: 'Equivalence Relations — Reflexive, Symmetric, and Transitive',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '4:35',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Pengantar padat nan jernih tentang tiga aksioma relasi ekuivalensi dan bagaimana ketiganya secara kolektif menangkap gagasan matematis "serupa / sama secara struktural".`,
        en: R`A concise, lucid introduction to the three equivalence relation axioms and how they jointly capture the mathematical notion of "structural sameness."`,
      },
      focusPoints: [
        {
          id: R`Membaca ketiga aksioma secara visual menggunakan graf relasi (gelung diri, panah dua arah, segitiga transitif).`,
          en: R`Reading the three axioms visually via digraph motifs (self-loops, bidirectional edges, transitive triangles).`,
        },
      ],
    },
    {
      id: 'vid-5-3',
      youtubeId: 'NuY7szYSXSw',
      title: 'Lec 4 | MIT 6.042J Mathematics for Computer Science (Number Theory I & Modular Equivalence)',
      channel: 'MIT OpenCourseWare',
      institution: 'MIT · Prof. Tom Leighton',
      duration: '1:20:24',
      style: 'MIT 6.042J Lecture',
      summary: {
        id: R`Fondasi keterbagian, Algoritma Euclid, Identitas Bézout, dan relasi kongruensi modulo $n$ sebagai contoh paling penting dari kelas ekuivalensi di aritmetika dan kriptografi.`,
        en: R`Foundations of divisibility, Euclid’s Algorithm, Bézout’s Identity, and congruence modulo $n$ as the quintessential equivalence relation in arithmetic and cryptography.`,
      },
      focusPoints: [
        {
          id: R`Mengapa kongruensi modulo $n$ melestarikan penjumlahan dan perkalian (*well-definedness*).`,
          en: R`Why congruence modulo $n$ respects addition and multiplication (*well-definedness*).`,
        },
        {
          id: R`Kaitan keterbagian dengan prinsip terurut baik (WOP) dan pembuktian algoritma Euclid.`,
          en: R`Linking divisibility to the Well-Ordering Principle and correctness of Euclid’s Algorithm.`,
        },
      ],
    },
  ],
  problems: [
    {
      id: 'prob-5-1',
      code: 'Prob 5.1',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Velleman §4.6 / ITB',
      prompt: {
        id: R`Definisikan relasi $R$ pada $\mathbb{Z}$ oleh $a R b \iff 3 \mid (a + 2b)$. Buktikan bahwa $R$ adalah **relasi ekuivalensi** pada $\mathbb{Z}$ dan tuliskan seluruh kelas ekuivalensinya.`,
        en: R`Define a relation $R$ on $\mathbb{Z}$ by $a R b \iff 3 \mid (a + 2b)$. Prove that $R$ is an **equivalence relation** on $\mathbb{Z}$ and list all distinct equivalence classes.`,
      },
      hint: {
        id: R`Perhatikan bahwa $a + 2b = (a - b) + 3b$! Karena $3 \mid 3b$ selalu benar, maka $3 \mid (a + 2b) \iff 3 \mid (a - b)$.`,
        en: R`Notice that $a + 2b = (a - b) + 3b$! Since $3 \mid 3b$ always holds, $3 \mid (a + 2b) \iff 3 \mid (a - b)$.`,
      },
      solution: [
        {
          id: R`1. **Refleksif:** $a + 2a = 3a$, jelas habis dibagi $3$, jadi $a R a$.`,
          en: R`1. **Reflexive:** $a + 2a = 3a$ is divisible by $3$, so $a R a$.`,
        },
        {
          id: R`2. **Simetris:** Jika $3 \mid (a + 2b)$, maka $b + 2a = 3(a+b) - (a+2b)$, yang juga habis dibagi $3$. Jadi $b R a$.`,
          en: R`2. **Symmetric:** If $3 \mid (a + 2b)$, then $b + 2a = 3(a+b) - (a+2b)$ is also divisible by $3$, so $b R a$.`,
        },
        {
          id: R`3. **Transitif:** Jika $3 \mid (a+2b)$ dan $3 \mid (b+2c)$, jumlahkan keduanya: $3 \mid (a + 3b + 2c)$, lalu kurangi $3b$ untuk memperoleh $3 \mid (a + 2c)$, yakni $a R c$.`,
          en: R`3. **Transitive:** If $3 \mid (a+2b)$ and $3 \mid (b+2c)$, summing gives $3 \mid (a + 3b + 2c)$; subtracting $3b$ yields $3 \mid (a + 2c)$, so $a R c$.`,
        },
        {
          id: R`4. **Kelas Ekuivalensi:** Karena $a + 2b \equiv a - b \pmod 3$, kelasnya tepat sama dengan $\mathbb{Z}/3\mathbb{Z} = \{[0]_3, [1]_3, [2]_3\}$.`,
          en: R`4. **Equivalence Classes:** Since $a + 2b \equiv a - b \pmod 3$, the classes are precisely $\mathbb{Z}/3\mathbb{Z} = \{[0]_3, [1]_3, [2]_3\}$.`,
        },
      ],
    },
    {
      id: 'prob-5-2',
      code: 'Prob 5.2',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'UI Dasar Matematika / Hammack Ch. 11',
      prompt: {
        id: R`Pada himpunan $\mathbb{R} \times \mathbb{R}$, definisikan urutan leksikografis (seperti kamus):
$$(a, b) \preceq (c, d) \;\Longleftrightarrow\; (a < c) \;\lor\; (a = c \land b \le d).$$
Buktikan bahwa $(\mathbb{R}^2, \preceq)$ merupakan **urutan total** (*total order*: poset di mana setiap dua elemen selalu dapat dibandingkan).`,
        en: R`On $\mathbb{R} \times \mathbb{R}$, define the lexicographic (dictionary) order:
$$(a, b) \preceq (c, d) \;\Longleftrightarrow\; (a < c) \;\lor\; (a = c \land b \le d).$$
Prove that $(\mathbb{R}^2, \preceq)$ is a **total order** (a poset in which every pair of elements is comparable).`,
      },
      hint: {
        id: R`Gunakan sifat trikotomi pada $\mathbb{R}$ ($a < c$, $a = c$, atau $a > c$) untuk membuktikan antisimetri, transitivitas, dan komparabilitas total.`,
        en: R`Use real-number trichotomy ($a < c$, $a = c$, or $a > c$) to prove antisymmetry, transitivity, and total comparability.`,
      },
      solution: [
        {
          id: R`**Refleksif:** $a = a$ dan $b \le b$, jadi $(a,b) \preceq (a,b)$.`,
          en: R`**Reflexive:** $a = a$ and $b \le b$, so $(a,b) \preceq (a,b)$.`,
        },
        {
          id: R`**Antisimetris:** Misalkan $(a,b) \preceq (c,d)$ dan $(c,d) \preceq (a,b)$. Tidak mungkin $a < c$ (sebab itu meniadakan $c \le a$) maupun $c < a$; maka $a = c$. Akibatnya $b \le d$ dan $d \le b$, sehingga $b = d$. Jadi $(a,b) = (c,d)$.`,
          en: R`**Antisymmetric:** If $(a,b) \preceq (c,d)$ and $(c,d) \preceq (a,b)$, neither $a < c$ nor $c < a$ can hold, forcing $a = c$; then $b \le d$ and $d \le b$ force $b = d$. Thus $(a,b) = (c,d)$.`,
        },
        {
          id: R`**Transitif & Total:** Jika $(a,b) \preceq (c,d) \preceq (e,f)$, maka $a \le c \le e$; jika $a < e$ selesai, jika $a = c = e$ maka $b \le d \le f \implies b \le f$. Untuk komparabilitas total, bandingkan $a$ vs. $c$ via trikotomi; jika $a=c$, bandingkan $b$ vs. $d$.`,
          en: R`**Transitive & Total:** If $(a,b) \preceq (c,d) \preceq (e,f)$, then $a \le c \le e$; if $a < e$ done, if $a=c=e$ then $b \le d \le f$. For totality, compare $a$ vs. $c$ via trichotomy; if tied, compare $b$ vs. $d$.`,
        },
      ],
    },
    {
      id: 'prob-5-3',
      code: 'Prob 5.3',
      difficulty: 'Honors',
      category: 'Proof & Rigor',
      source: 'Konstruksi Bilangan Bulat $\\mathbb{Z}$ (Aljabar / UPI)',
      prompt: {
        id: R`Bilangan bulat $\mathbb{Z}$ dapat dikonstruksi secara formal dari bilangan asli $\mathbb{N}_0$ dengan mendefinisikan relasi pada $\mathbb{N}_0 \times \mathbb{N}_0$:
$$(a, b) \sim (c, d) \;\Longleftrightarrow\; a + d = b + c$$
(yang mewakili intuisi selisih $a - b = c - d$ tanpa memakai operasi pengurangan!). Buktikan $\sim$ adalah relasi ekuivalensi dan tunjukkan bahwa operasi penjumlahan $[(a,b)] + [(c,d)] := [(a+c, b+d)]$ bersifat *well-defined*.`,
        en: R`The integers $\mathbb{Z}$ can be formally constructed from $\mathbb{N}_0$ via the relation on $\mathbb{N}_0 \times \mathbb{N}_0$:
$$(a, b) \sim (c, d) \;\Longleftrightarrow\; a + d = b + c$$
(capturing the intuition $a - b = c - d$ without subtraction!). Prove $\sim$ is an equivalence relation and that $[(a,b)] + [(c,d)] := [(a+c, b+d)]$ is well-defined.`,
      },
      hint: {
        id: R`Untuk transitivitas: jumlahkan $a + d = b + c$ dengan $c + f = d + e$, lalu coret $c + d$ dari kedua ruas (hukum kanselasi penjumlahan di $\mathbb{N}_0$).`,
        en: R`For transitivity: add $a + d = b + c$ and $c + f = d + e$, then cancel $c + d$ from both sides (additive cancellation in $\mathbb{N}_0$).`,
      },
      solution: [
        {
          id: R`**Ekuivalensi:** (i) $a+b = b+a$ (refleksif); (ii) $a+d=b+c \implies c+b = d+a$ (simetris); (iii) jika $a+d=b+c$ dan $c+f=d+e$, penjumlahan memberi $a+f+(c+d) = b+e+(c+d) \implies a+f = b+e$ (transitif).`,
          en: R`**Equivalence:** (i) $a+b = b+a$ (reflexive); (ii) $a+d=b+c \implies c+b=d+a$ (symmetric); (iii) adding $a+d=b+c$ and $c+f=d+e$ and cancelling $c+d$ gives $a+f=b+e$ (transitive).`,
        },
        {
          id: R`**Well-definedness:** Misalkan $(a,b) \sim (a',b')$ dan $(c,d) \sim (c',d')$, yakni $a+b' = b+a'$ dan $c+d' = d+c'$. Jumlahkan kedua persamaan:
$$(a+c) + (b'+d') = (b+d) + (a'+c'),$$
yang tepat berarti $(a+c, b+d) \sim (a'+c', b'+d')$. Maka penjumlahan kelas terdefinisi dengan baik!`,
          en: R`**Well-definedness:** Suppose $(a,b) \sim (a',b')$ and $(c,d) \sim (c',d')$, so $a+b' = b+a'$ and $c+d' = d+c'$. Summing yields:
$$(a+c) + (b'+d') = (b+d) + (a'+c'),$$
precisely $(a+c, b+d) \sim (a'+c', b'+d')$. Hence class addition is well-defined!`,
        },
      ],
    },
    {
      id: 'prob-5-4',
      code: 'Prob 5.4',
      difficulty: 'Challenge',
      category: 'Construction',
      source: 'Combinatorics of Partitions / Bell Numbers',
      prompt: {
        id: R`Dengan menggunakan **Teorema Fundamental Relasi Ekuivalensi** (Thm 5.2), hitung secara eksak berapa banyak **relasi ekuivalensi berbeda** yang dapat dibentuk pada himpunan beranggotakan 4 elemen $A = \{1, 2, 3, 4\}$ (Bilangan Bell $B_4$).`,
        en: R`Using the **Fundamental Theorem of Equivalence Relations** (Thm 5.2), compute the exact number of **distinct equivalence relations** on a 4-element set $A = \{1, 2, 3, 4\}$ (the Bell number $B_4$).`,
      },
      hint: {
        id: R`Alih-alih menghitung himpunan bagian $4 \times 4$, hitung jumlah **partisi** himpunan 4 elemen berdasarkan bentuk ukuran bloknya: $(4)$, $(3,1)$, $(2,2)$, $(2,1,1)$, dan $(1,1,1,1)$!`,
        en: R`Instead of counting subsets of $A \times A$, count **partitions** of a 4-element set by block-size shapes: $(4)$, $(3,1)$, $(2,2)$, $(2,1,1)$, and $(1,1,1,1)$!`,
      },
      solution: [
        {
          id: R`Berdasarkan Thm 5.2, banyaknya relasi ekuivalensi pada $A$ sama persis dengan banyaknya partisi himpunan $A$ ($|A|=4$):`,
          en: R`By Thm 5.2, the number of equivalence relations on $A$ equals the number of partitions of $A$ ($|A|=4$):`,
        },
        {
          id: R`- 1 blok berukuran $(4)$: $1$ partisi ($\{\{1,2,3,4\}\}$).
- 2 blok berukuran $(3, 1)$: $\binom{4}{1} = 4$ partisi.
- 2 blok berukuran $(2, 2)$: $\frac{1}{2}\binom{4}{2} = 3$ partisi (dibagi $2!$ karena urutan dua blok berukuran sama tidak dibedakan).
- 3 blok berukuran $(2, 1, 1)$: $\binom{4}{2} = 6$ partisi.
- 4 blok berukuran $(1, 1, 1, 1)$: $1$ partisi.`,
          en: R`- 1 block of shape $(4)$: $1$ partition.
- 2 blocks of shape $(3, 1)$: $\binom{4}{1} = 4$ partitions.
- 2 blocks of shape $(2, 2)$: $\frac{1}{2}\binom{4}{2} = 3$ partitions (dividing by $2!$ since block order is immaterial).
- 3 blocks of shape $(2, 1, 1)$: $\binom{4}{2} = 6$ partitions.
- 4 blocks of shape $(1, 1, 1, 1)$: $1$ partition.`,
        },
        {
          id: R`Total: $B_4 = 1 + 4 + 3 + 6 + 1 = \mathbf{15}$ relasi ekuivalensi berbeda.`,
          en: R`Total: $B_4 = 1 + 4 + 3 + 6 + 1 = \mathbf{15}$ distinct equivalence relations.`,
        },
      ],
    },
  ],
};
