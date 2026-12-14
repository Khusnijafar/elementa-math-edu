import { CourseSection } from '../../types/course';

const R = String.raw;

export const section02: CourseSection = {
  id: 'sec-02-sets',
  number: '02',
  roman: 'II',
  unitTag: {
    id: 'Unit II · Fondasi Teori Himpunan & Aljabar Boolean',
    en: 'Unit II · Set-Theoretic Foundations & Boolean Algebra',
  },
  title: {
    id: 'Teori Himpunan, Himpunan Kuasa & Paradoks Russell',
    en: 'Set Theory, Power Sets, Indexed Families & Russell’s Paradox',
  },
  subtitle: {
    id: 'Dari prinsip ekstensionalitas dan pembuktian kesamaan himpunan (*element-chasing*) hingga himpunan kuasa $\\mathcal{P}(A)$, keluarga berindeks tak hingga, dan krisis fondasi Paradoks Russell.',
    en: 'From the Axiom of Extensionality and element-chasing proofs to power sets $\\mathcal{P}(A)$, arbitrary indexed families, and the foundational crisis of Russell’s Paradox.',
  },
  estimatedMinutes: 45,
  weeksLabel: {
    id: 'Minggu 3–4 · Struktur Himpunan',
    en: 'Weeks 3–4 · Set-Theoretic Architecture',
  },
  references: [
    'ITB / UI Dasar Matematika · Bab 2',
    'UPI / UNY Logika & Himpunan · Unit 3–4',
    'Velleman · How to Prove It Ch. 1.3–1.4 & 2.3',
    'Halmos · Naive Set Theory Ch. 1–5',
  ],
  objectives: [
    {
      id: R`Membedakan secara presisi relasi keanggotaan ($\in$) dan relasi himpunan bagian ($\subseteq$), termasuk struktur himpunan kosong $\emptyset$ dan $\{\emptyset\}$.`,
      en: R`Distinguish precisely between set membership ($\in$) and subset inclusion ($\subseteq$), including the subtle distinction between $\emptyset$ and $\{\emptyset\}$.`,
    },
    {
      id: R`Membuktikan identitas aljabar himpunan (hukum distributif, De Morgan, selisih simetris $A \triangle B$, dan himpunan kuasa $\mathcal{P}(A)$) menggunakan metode *double inclusion* (*element-chasing*).`,
      en: R`Prove set-algebraic identities (distributive laws, De Morgan’s laws, symmetric difference $A \triangle B$, and power set theorems) using formal double-inclusion element chasing.`,
    },
    {
      id: R`Mengoperasikan gabungan dan irisan keluarga himpunan berindeks sebarang ($\bigcup_{i \in I} A_i$ dan $\bigcap_{i \in I} A_i$) untuk indeks terbilang maupun tak terbilang.`,
      en: R`Manipulate arbitrary indexed unions and intersections ($\bigcup_{i \in I} A_i$ and $\bigcap_{i \in I} A_i$) over both countable and uncountable index sets.`,
    },
    {
      id: R`Menjelaskan krisis Paradoks Russell pada teori himpunan naif serta menganalisis batas pedagogis Diagram Venn sebagai alat bantu visual, bukan bukti formal.`,
      en: R`Explain Russell’s Paradox in naive set theory and analyze the didactical boundary of Venn diagrams as heuristic intuition rather than formal proof.`,
    },
  ],
  overview: [
    {
      id: R`Seluruh objek matematika modern — bilangan bulat, fungsi kontinu, ruang vektor, hingga ruang probabilitas — dibangun di atas satu bahasa ontologis bersama: **Teori Himpunan** yang dipelopori Georg Cantor dan dirapikan secara aksiomatik oleh Ernst Zermelo dan Abraham Fraenkel (ZFC). Di jenjang universitas, kita tidak lagi cukup menggambar lingkaran Diagram Venn untuk "membuktikan" $(A \cup B)^c = A^c \cap B^c$; kita wajib membuktikan kesamaan himpunan melalui **Aksioma Ekstensionalitas** (*element-chasing*).`,
      en: R`Virtually every object of modern mathematics — integers, continuous functions, vector spaces, and probability measures — rests on a single foundational ontology: **Set Theory**, pioneered by Georg Cantor and axiomatized by Ernst Zermelo and Abraham Fraenkel (ZFC). At university level, shading Venn diagrams no longer constitutes proof of $(A \cup B)^c = A^c \cap B^c$; set equality must be established via the **Axiom of Extensionality** (element chasing).`,
    },
    {
      id: R`Bagian ini juga membawa mahasiswa Pendidikan Matematika menyaksikan salah satu drama intelektual terbesar dalam sejarah ilmu pengetahuan: **Paradoks Russell (1901)** yang meruntuhkan asumsi bahwa *"setiap sifat dapat membentuk sebuah himpunan"*. Dari perspektif didaktik, mahasiswa diajak memahami perbedaan tajam antara $\in$ vs. $\subseteq$, serta peran Diagram Venn sebagai jembatan kognitif (representasi visual) yang harus diarahkan menuju pembuktian deduktif.`,
      en: R`This section also invites Mathematics Education students into one of the greatest intellectual dramas in scientific history: **Russell’s Paradox (1901)**, which shattered the naive assumption that *"every property defines a set."* Didactically, students examine the razor-sharp boundary between $\in$ and $\subseteq$, and learn how to harness Venn diagrams as cognitive scaffolds that transition into deductive proof.`,
    },
  ],
  statements: [
    {
      id: 'stmt-2-1-extensionality',
      kind: 'axiom',
      code: 'Ax 2.1',
      title: {
        id: 'Aksioma Ekstensionalitas & Prinsip Inklusi Ganda',
        en: 'Axiom of Extensionality & Double-Inclusion Principle',
      },
      statement: {
        id: R`Dua himpunan $A$ dan $B$ dikatakan **sama** ($A = B$) jika dan hanya jika keduanya memiliki elemen-elemen yang persis sama:
$$A = B \;\Longleftrightarrow\; \forall x,\;(x \in A \leftrightarrow x \in B) \;\Longleftrightarrow\; (A \subseteq B \;\land\; B \subseteq A).$$
Khusus untuk himpunan kosong $\emptyset = \{x \mid x \neq x\}$, berlaku sifat **vacuously true**: $\forall A,\;\emptyset \subseteq A$ (himpunan kosong adalah himpunan bagian dari *setiap* himpunan).`,
        en: R`Two sets $A$ and $B$ are **equal** ($A = B$) if and only if they contain precisely the same elements:
$$A = B \;\Longleftrightarrow\; \forall x,\;(x \in A \leftrightarrow x \in B) \;\Longleftrightarrow\; (A \subseteq B \;\land\; B \subseteq A).$$
For the empty set $\emptyset = \{x \mid x \neq x\}$, vacuous truth entails $\forall A,\;\emptyset \subseteq A$ (the empty set is a subset of *every* set).`,
      },
      intuition: {
        id: R`Mengapa $\emptyset \subseteq A$ selalu benar? Definisi $X \subseteq A$ adalah $\forall x,(x \in X \to x \in A)$. Ketika $X = \emptyset$, premis $x \in \emptyset$ selalu **salah** ($F$), sehingga implikasi $F \to (x \in A)$ selalu **benar secara kosong**! Perhatikan pula bahwa $\emptyset \neq \{\emptyset\}$ karena $|\emptyset| = 0$ sementara $|\{\emptyset\}| = 1$.`,
        en: R`Why is $\emptyset \subseteq A$ unconditionally true? By definition, $X \subseteq A$ means $\forall x,(x \in X \to x \in A)$. When $X = \emptyset$, the antecedent $x \in \emptyset$ is always **false** ($F$), rendering the conditional vacuously **true**! Note also that $\emptyset \neq \{\emptyset\}$ since $|\emptyset| = 0$ while $|\{\emptyset\}| = 1$.`,
      },
      tags: ['extensionality', 'empty set', 'subset', 'double inclusion', 'himpunan kosong'],
    },
    {
      id: 'stmt-2-2-powerset',
      kind: 'theorem',
      code: 'Thm 2.2',
      title: {
        id: 'Himpunan Kuasa $\\mathcal{P}(A)$ & Karakterisasi Inklusi',
        en: 'Power Set $\\mathcal{P}(A)$ & Monotonicity Characterization',
      },
      statement: {
        id: R`Untuk sebarang himpunan $A$, **himpunan kuasa** (*power set*) didefinisikan sebagai koleksi seluruh himpunan bagian dari $A$:
$$\mathcal{P}(A) \equiv \{S \mid S \subseteq A\}.$$
Untuk sebarang himpunan $A$ dan $B$, berlaku ekuivalensi serta ketaksamaan inklusi berikut:
1. $A \subseteq B \;\Longleftrightarrow\; \mathcal{P}(A) \subseteq \mathcal{P}(B)$.
2. $\mathcal{P}(A \cap B) = \mathcal{P}(A) \cap \mathcal{P}(B)$, tetapi secara umum hanya berlaku $\mathcal{P}(A) \cup \mathcal{P}(B) \subseteq \mathcal{P}(A \cup B)$.`,
        en: R`For any set $A$, its **power set** is the collection of all subsets of $A$:
$$\mathcal{P}(A) \equiv \{S \mid S \subseteq A\}.$$
For arbitrary sets $A$ and $B$, the following structural properties hold:
1. $A \subseteq B \;\Longleftrightarrow\; \mathcal{P}(A) \subseteq \mathcal{P}(B)$.
2. $\mathcal{P}(A \cap B) = \mathcal{P}(A) \cap \mathcal{P}(B)$, whereas in general only $\mathcal{P}(A) \cup \mathcal{P}(B) \subseteq \mathcal{P}(A \cup B)$.`,
      },
      proof: [
        {
          id: R`**($\Rightarrow$)** Misalkan $A \subseteq B$ dan ambil sebarang $S \in \mathcal{P}(A)$. Artinya $S \subseteq A$. Karena inklusi bersifat transitif ($S \subseteq A \subseteq B$), diperoleh $S \subseteq B$, sehingga $S \in \mathcal{P}(B)$. Maka $\mathcal{P}(A) \subseteq \mathcal{P}(B)$.`,
          en: R`**($\Rightarrow$)** Suppose $A \subseteq B$ and take an arbitrary $S \in \mathcal{P}(A)$, meaning $S \subseteq A$. By transitivity of inclusion ($S \subseteq A \subseteq B$), we get $S \subseteq B$, so $S \in \mathcal{P}(B)$. Thus $\mathcal{P}(A) \subseteq \mathcal{P}(B)$.`,
        },
        {
          id: R`**($\Leftarrow$)** Sebaliknya, misalkan $\mathcal{P}(A) \subseteq \mathcal{P}(B)$. Karena $A \subseteq A$, maka $A \in \mathcal{P}(A)$. Dengan hipotesis, $A \in \mathcal{P}(B)$, yang menurut definisi himpunan kuasa berarti tepat $A \subseteq B$.`,
          en: R`**($\Leftarrow$)** Conversely, suppose $\mathcal{P}(A) \subseteq \mathcal{P}(B)$. Since $A \subseteq A$, we have $A \in \mathcal{P}(A)$. By hypothesis $A \in \mathcal{P}(B)$, which by definition of power set means precisely $A \subseteq B$.`,
        },
        {
          id: R`Untuk contoh penyangkal kesamaan pada gabungan: ambil $A = \{1\}$ dan $B = \{2\}$. Himpunan $\{1, 2\} \in \mathcal{P}(A \cup B)$, namun $\{1, 2\} \notin \mathcal{P}(A)$ dan $\{1, 2\} \notin \mathcal{P}(B)$.`,
          en: R`As a counterexample to equality for unions: take $A = \{1\}$ and $B = \{2\}$. Then $\{1, 2\} \in \mathcal{P}(A \cup B)$, yet $\{1, 2\} \notin \mathcal{P}(A)$ and $\{1, 2\} \notin \mathcal{P}(B)$.`,
        },
      ],
      tags: ['power set', 'himpunan kuasa', 'subset', 'counterexample'],
    },
    {
      id: 'stmt-2-3-indexed',
      kind: 'theorem',
      code: 'Thm 2.3',
      title: {
        id: 'Hukum De Morgan untuk Keluarga Himpunan Berindeks Sebarang',
        en: 'Generalized De Morgan Laws for Arbitrary Indexed Families',
      },
      statement: {
        id: R`Misalkan $\{A_i\}_{i \in I}$ adalah keluarga himpunan tak kosong dengan himpunan indeks sebarang $I \neq \emptyset$ di dalam semesta $U$. Definisikan:
$$\bigcup_{i \in I} A_i \equiv \{x \in U \mid \exists i \in I,\, x \in A_i\}, \qquad \bigcap_{i \in I} A_i \equiv \{x \in U \mid \forall i \in I,\, x \in A_i\}.$$
Maka berlaku Hukum De Morgan tergeneralisasi:
$$\left(\bigcup_{i \in I} A_i\right)^c = \bigcap_{i \in I} A_i^c, \qquad \left(\bigcap_{i \in I} A_i\right)^c = \bigcup_{i \in I} A_i^c.$$`,
        en: R`Let $\{A_i\}_{i \in I}$ be a family of subsets of a universe $U$ indexed by a nonempty set $I$. Define:
$$\bigcup_{i \in I} A_i \equiv \{x \in U \mid \exists i \in I,\, x \in A_i\}, \qquad \bigcap_{i \in I} A_i \equiv \{x \in U \mid \forall i \in I,\, x \in A_i\}.$$
Then the generalized De Morgan Laws hold:
$$\left(\bigcup_{i \in I} A_i\right)^c = \bigcap_{i \in I} A_i^c, \qquad \left(\bigcap_{i \in I} A_i\right)^c = \bigcup_{i \in I} A_i^c.$$`,
      },
      proof: [
        {
          id: R`Untuk sebarang $x \in U$, rantai ekuivalensi biimplikasi berikut memanfaatkan negasi kuantor (Thm 1.3):
$$x \in \left(\bigcup_{i \in I} A_i\right)^c \;\Longleftrightarrow\; \neg\left(x \in \bigcup_{i \in I} A_i\right) \;\Longleftrightarrow\; \neg\big(\exists i \in I,\, x \in A_i\big).$$`,
          en: R`For any $x \in U$, the following chain of equivalences directly invokes quantifier negation (Thm 1.3):
$$x \in \left(\bigcup_{i \in I} A_i\right)^c \;\Longleftrightarrow\; \neg\left(x \in \bigcup_{i \in I} A_i\right) \;\Longleftrightarrow\; \neg\big(\exists i \in I,\, x \in A_i\big).$$`,
        },
        {
          id: R`Dengan Thm 1.3 ($\neg\exists \equiv \forall\neg$):
$$\Longleftrightarrow\; \forall i \in I,\, (x \notin A_i) \;\Longleftrightarrow\; \forall i \in I,\, (x \in A_i^c) \;\Longleftrightarrow\; x \in \bigcap_{i \in I} A_i^c.$$
Dengan Aksioma Ekstensionalitas, kesamaan pertama terbukti; kesamaan kedua analog menggunakan $\neg\forall \equiv \exists\neg$.`,
          en: R`By Thm 1.3 ($\neg\exists \equiv \forall\neg$):
$$\Longleftrightarrow\; \forall i \in I,\, (x \notin A_i) \;\Longleftrightarrow\; \forall i \in I,\, (x \in A_i^c) \;\Longleftrightarrow\; x \in \bigcap_{i \in I} A_i^c.$$
By Extensionality, the first identity holds; the second follows symmetrically via $\neg\forall \equiv \exists\neg$.`,
        },
      ],
      intuition: {
        id: R`Induksi matematika hanya bisa membuktikan De Morgan untuk gabungan *berhingga* ($n$ buah himpunan), sedangkan bukti berbasis kuantor di atas langsung berlaku untuk indeks **tak terbilang** sekalipun (seperti topologi himpunan buka/tutup di $\mathbb{R}$)!`,
        en: R`Mathematical induction can only prove De Morgan for *finite* unions ($n$ sets), whereas this quantifier proof simultaneously handles **uncountable** index families (essential for open/closed sets in Real Analysis & Topology)!`,
      },
      tags: ['indexed families', 'De Morgan', 'keluarga himpunan', 'topology'],
    },
    {
      id: 'stmt-2-4-russell',
      kind: 'theorem',
      code: 'Thm 2.4',
      title: {
        id: 'Paradoks Russell (1901) & Aksioma Spesifikasi Zermelo',
        en: 'Russell’s Paradox (1901) & Zermelo’s Axiom of Separation',
      },
      statement: {
        id: R`Tidak mungkin ada "himpunan dari semua himpunan" maupun prinsip komprehensi tanpa batas (*Unrestricted Comprehension*). Secara khusus, andaikan koleksi
$$R = \{x \mid x \notin x\}$$
adalah sebuah himpunan yang sah, maka timbul kontradiksi logis tak terhindarkan:
$$R \in R \;\Longleftrightarrow\; R \notin R.$$
Dalam teori himpunan aksiomatik **ZFC**, kontradiksi ini dieliminasi dengan **Aksioma Pemisahan (*Axiom Schema of Separation*)**: sifat $\varphi(x)$ hanya boleh membentuk himpunan bagian $\{x \in A \mid \varphi(x)\}$ dari sebuah himpunan $A$ yang sudah ada.`,
        en: R`There exists no "set of all sets" and no Unrestricted Comprehension Principle. Specifically, supposing the collection
$$R = \{x \mid x \notin x\}$$
were a legitimate set yields an inescapable logical contradiction:
$$R \in R \;\Longleftrightarrow\; R \notin R.$$
In axiomatic **ZFC** set theory, this paradox is resolved by **Zermelo’s Axiom Schema of Separation**: a predicate $\varphi(x)$ may only carve out a subset $\{x \in A \mid \varphi(x)\}$ from a pre-existing set $A$.`,
      },
      proof: [
        {
          id: R`Andaikan demi kontradiksi bahwa $R = \{x \mid x \notin x\}$ merupakan himpunan. Maka $R$ sendiri adalah kandidat elemen, sehingga tepat salah satu dari $R \in R$ atau $R \notin R$ harus berlaku.`,
          en: R`Suppose for contradiction that $R = \{x \mid x \notin x\}$ is a valid set. Then either $R \in R$ or $R \notin R$ must hold.`,
        },
        {
          id: R`Jika $R \in R$, maka menurut syarat keanggotaan $R$, ia harus memenuhi $R \notin R$ (kontradiksi). Sebaliknya, jika $R \notin R$, maka $R$ justru memenuhi syarat keanggotaan $R$, sehingga $R \in R$ (kontradiksi). Maka $R$ bukan himpunan.`,
          en: R`If $R \in R$, then by the membership rule of $R$, it must satisfy $R \notin R$ (contradiction). Conversely, if $R \notin R$, then $R$ satisfies its own membership predicate, forcing $R \in R$ (contradiction). Hence $R$ cannot be a set.`,
        },
      ],
      pedagogicalTip: {
        id: R`Analogi terkenal **Paradoks Tukang Cukur** (*"Di sebuah desa, tukang cukur mencukur tepat semua warga yang tidak mencukur dirinya sendiri — apakah ia mencukur dirinya sendiri?"*) membuat mahasiswa langsung memahami mengapa definisi *"himpunan adalah kumpulan benda yang terdefinisi jelas"* di buku sekolah sebenarnya adalah penyederhanaan pedagogis dari ZFC.`,
        en: R`The famous **Barber Paradox** (*"In a village, the barber shaves precisely those who do not shave themselves — does the barber shave himself?"*) vividly shows students why the school definition *"a set is any well-defined collection"* is a pedagogical simplification that requires Zermelo’s Separation Axiom at university level.`,
      },
      tags: ['Russell Paradox', 'ZFC', 'Axiom of Separation', 'foundations', 'paradoks'],
    },
    {
      id: 'stmt-2-5-venn-misconception',
      kind: 'misconception',
      code: 'MER 2.5',
      title: {
        id: 'Batas Didaktik Diagram Venn & Kebingungan $\\in$ vs. $\\subseteq$',
        en: 'Didactical Limits of Venn Diagrams & $\\in$ vs. $\\subseteq$ Confusion',
      },
      statement: {
        id: R`**Dua Miskonsepsi Utama Mahasiswa Baru:**
1. **Bukti Visual Semu:** Menganggap arsiran Diagram Venn adalah bukti formal identitas himpunan. Padahal untuk $n \ge 4$ himpunan, lingkaran biasa bahkan tidak dapat memuat seluruh $2^4 = 16$ irisan wilayah, dan diagram gagal memodelkan keluarga tak hingga $\bigcap_{n=1}^{\infty} (0, 1/n) = \emptyset$.
2. **Kerancuan Tipe ($\in$ vs. $\subseteq$):** Menulis $2 \subseteq \{1, 2, 3\}$ atau $\{1\} \in \{1, 2, 3\}$, padahal $2 \in \{1,2,3\}$ dan $\{1\} \subseteq \{1,2,3\}$ — sementara untuk himpunan bertingkat $B = \{\emptyset, \{\emptyset\}\}$, **keduanya** $\emptyset \in B$ dan $\emptyset \subseteq B$ bernilai benar!`,
        en: R`**Two Core Freshman Misconceptions:**
1. **Visual Pseudo-Proof:** Treating shaded Venn diagrams as formal set-theoretic proofs. Yet for $n \ge 4$ sets, simple circles cannot even capture all $2^4 = 16$ regions, and diagrams cannot prove infinite intersections like $\bigcap_{n=1}^{\infty} (0, 1/n) = \emptyset$.
2. **Type Confusion ($\in$ vs. $\subseteq$):** Writing $2 \subseteq \{1, 2, 3\}$ or $\{1\} \in \{1, 2, 3\}$ instead of $2 \in \{1,2,3\}$ and $\{1\} \subseteq \{1,2,3\}$ — whereas for nested sets like $B = \{\emptyset, \{\emptyset\}\}$, **both** $\emptyset \in B$ and $\emptyset \subseteq B$ hold simultaneously!`,
      },
      pedagogicalTip: {
        id: R`**Strategi Mengajar (Tall & Vinner):** Gunakan analogi **kotak di dalam kotak** untuk membedakan elemen vs. himpunan bagian: $\emptyset$ adalah kotak kosong, sedangkan $\{\emptyset\}$ adalah kotak yang berisi satu kotak kosong di dalamnya. Lalu latih siswa menggunakan Diagram Venn sebagai **alat konjektur** terlebih dahulu sebelum menulis bukti *element-chasing*.`,
        en: R`**Teaching Strategy (Tall & Vinner):** Use a **box-inside-a-box** metaphor to disentangle membership from inclusion: $\emptyset$ is an empty box, while $\{\emptyset\}$ is a box containing one empty box. Train students to use Venn diagrams for **conjecture discovery** before translating intuition into element-chasing proofs.`,
      },
      tags: ['Venn diagram', 'misconception', 'MER', 'membership vs subset', 'Tall Vinner'],
    },
  ],
  workedExamples: [
    {
      id: 'ex-2-1',
      code: 'Ex 2.1',
      title: {
        id: 'Irisan Tak Hingga Interval Buka Bersarang di $\\mathbb{R}$',
        en: 'Infinite Intersection of Nested Open Intervals in $\\mathbb{R}$',
      },
      problem: {
        id: R`Untuk setiap $n \in \mathbb{N} = \{1, 2, 3, \dots\}$, definisikan interval $A_n = \left(0, \frac{1}{n}\right)$ dan $B_n = \left[0, \frac{1}{n}\right)$. Hitung dan buktikan secara formal:
$$\bigcap_{n=1}^{\infty} A_n \qquad \text{dan} \qquad \bigcap_{n=1}^{\infty} B_n.$$`,
        en: R`For each $n \in \mathbb{N} = \{1, 2, 3, \dots\}$, define the intervals $A_n = \left(0, \frac{1}{n}\right)$ and $B_n = \left[0, \frac{1}{n}\right)$. Determine and rigorously prove:
$$\bigcap_{n=1}^{\infty} A_n \qquad \text{and} \qquad \bigcap_{n=1}^{\infty} B_n.$$`,
      },
      strategy: {
        id: R`Gunakan **Sifat Archimedes** bilangan real (untuk setiap $x > 0$, terdapat $N \in \mathbb{N}$ sehingga $\frac{1}{N} < x$) untuk menyingkirkan setiap kandidat bilangan positif $x > 0$ dari irisan tak hingga.`,
        en: R`Invoke the **Archimedean Property** of the real numbers (for any $x > 0$, there exists $N \in \mathbb{N}$ with $\frac{1}{N} < x$) to eliminate every positive candidate $x > 0$ from both infinite intersections.`,
      },
      steps: [
        {
          id: R`**Klaim 1:** $\bigcap_{n=1}^{\infty} \left(0, \frac{1}{n}\right) = \emptyset$. Andaikan demi kontradiksi ada $x \in \bigcap_{n=1}^{\infty} A_n$. Maka $x \in A_1 = (0,1)$, khususnya $x > 0$.`,
          en: R`**Claim 1:** $\bigcap_{n=1}^{\infty} \left(0, \frac{1}{n}\right) = \emptyset$. Suppose for contradiction there exists $x \in \bigcap_{n=1}^{\infty} A_n$. Then $x \in A_1 = (0,1)$, so in particular $x > 0$.`,
        },
        {
          id: R`Berdasarkan Sifat Archimedes, terdapat bilangan asli $N \in \mathbb{N}$ sedemikian sehingga $N > \frac{1}{x}$, yakni $\frac{1}{N} < x$. Akibatnya $x \notin \left(0, \frac{1}{N}\right) = A_N$, bertentangan dengan $x \in \bigcap_{n=1}^{\infty} A_n$. Jadi irisan tersebut kosong.`,
          en: R`By the Archimedean Property, there exists $N \in \mathbb{N}$ with $N > \frac{1}{x}$, i.e., $\frac{1}{N} < x$. Hence $x \notin \left(0, \frac{1}{N}\right) = A_N$, contradicting $x \in \bigcap_{n=1}^{\infty} A_n$. Thus the intersection is empty.`,
        },
        {
          id: R`**Klaim 2:** $\bigcap_{n=1}^{\infty} \left[0, \frac{1}{n}\right) = \{0\}$. Jelas $0 \in B_n$ untuk semua $n \ge 1$, sehingga $\{0\} \subseteq \bigcap_{n=1}^{\infty} B_n$. Sebaliknya, jika $x \in \bigcap_{n=1}^{\infty} B_n$, maka $x \ge 0$; namun jika $x > 0$, argumen Archimedes persis seperti di atas menghasilkan $N$ dengan $x \notin B_N$. Satu-satunya elemen yang tersisa adalah $x = 0$.`,
          en: R`**Claim 2:** $\bigcap_{n=1}^{\infty} \left[0, \frac{1}{n}\right) = \{0\}$. Clearly $0 \in B_n$ for all $n \ge 1$, so $\{0\} \subseteq \bigcap_{n=1}^{\infty} B_n$. Conversely, any $x \in \bigcap_{n=1}^{\infty} B_n$ satisfies $x \ge 0$; if $x > 0$, the exact same Archimedean argument gives $N$ with $x \notin B_N$. Thus $x = 0$ is the unique element.`,
        },
      ],
      takeaway: {
        id: R`Perbedaan satu titik ujung saja — buka $(0, 1/n)$ vs. setengah-tutup $[0, 1/n)$ — mengubah irisan tak hingga dari $\emptyset$ menjadi $\{0\}$! Ini merupakan pengantar langsung menuju Teorema Interval Bersarang Cantor di Analisis Real.`,
        en: R`A single endpoint difference — open $(0, 1/n)$ versus half-closed $[0, 1/n)$ — changes the infinite intersection from $\emptyset$ to $\{0\}$, foreshadowing Cantor’s Nested Interval Theorem in Real Analysis.`,
      },
    },
    {
      id: 'ex-2-2',
      code: 'Ex 2.2',
      title: {
        id: 'Bukti Inklusi Ganda Hukum Distributif Irisan terhadap Gabungan',
        en: 'Double-Inclusion Proof of Distributivity of Intersection over Union',
      },
      problem: {
        id: R`Buktikan secara formal bahwa untuk sebarang himpunan $A, B, C$, berlaku:
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C).$$`,
        en: R`Prove formally that for arbitrary sets $A, B, C$:
$$A \cap (B \cup C) = (A \cap B) \cup (A \cap C).$$`,
      },
      strategy: {
        id: R`Buktikan kedua arah inklusi ($\subseteq$ dan $\supseteq$) dengan mengambil sebarang elemen $x$, menerjemahkan operasi himpunan ke konektif logika ($\land, \lor$), lalu menerapkan distributivitas logika proposisional.`,
        en: R`Prove both inclusions ($\subseteq$ and $\supseteq$) by choosing an arbitrary element $x$, translating set operations into logical connectives ($\land, \lor$), and applying propositional distributivity.`,
      },
      steps: [
        {
          id: R`**($\subseteq$)** Ambil sebarang $x \in A \cap (B \cup C)$. Maka $x \in A$ dan $x \in B \cup C$ (yakni $x \in B$ atau $x \in C$). **Kasus 1:** jika $x \in B$, maka bersama $x \in A$ diperoleh $x \in A \cap B \subseteq (A \cap B) \cup (A \cap C)$. **Kasus 2:** jika $x \in C$, maka bersama $x \in A$ diperoleh $x \in A \cap C \subseteq (A \cap B) \cup (A \cap C)$.`,
          en: R`**($\subseteq$)** Let $x \in A \cap (B \cup C)$. Then $x \in A$ and ($x \in B$ or $x \in C$). **Case 1:** if $x \in B$, then $x \in A \cap B \subseteq (A \cap B) \cup (A \cap C)$. **Case 2:** if $x \in C$, then $x \in A \cap C \subseteq (A \cap B) \cup (A \cap C)$.`,
        },
        {
          id: R`**($\supseteq$)** Ambil sebarang $x \in (A \cap B) \cup (A \cap C)$. Maka $x \in A \cap B$ atau $x \in A \cap C$. Pada kedua kasus pasti $x \in A$, dan sekaligus salah satu dari $x \in B$ atau $x \in C$ benar (yakni $x \in B \cup C$). Jadi $x \in A \cap (B \cup C)$.`,
          en: R`**($\supseteq$)** Let $x \in (A \cap B) \cup (A \cap C)$. Then $x \in A \cap B$ or $x \in A \cap C$. In either case $x \in A$, and at least one of $x \in B$ or $x \in C$ holds (so $x \in B \cup C$). Hence $x \in A \cap (B \cup C)$.`,
        },
        {
          id: R`Karena kedua inklusi terbukti, menurut Aksioma Ekstensionalitas berlaku $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.`,
          en: R`Having established both inclusions, the Axiom of Extensionality concludes $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.`,
        },
      ],
      takeaway: {
        id: R`Perhatikan bagaimana struktur bukti himpunan mencerminkan tepat struktur logika § I: $\cap$ sejajar dengan $\land$, $\cup$ sejajar dengan $\lor$, dan komplemen sejajar dengan $\neg$ (Aljabar Boolean).`,
        en: R`Notice how set proofs mirror § I logic exactly: $\cap$ corresponds to $\land$, $\cup$ to $\lor$, and complement to $\neg$ — forming a Boolean Algebra.`,
      },
    },
  ],
  labId: 'venn-algebra',
  videos: [
    {
      id: 'vid-2-1',
      youtubeId: '5ZhNmKb-dqk',
      title: 'Set Theory | All-in-One Video',
      channel: 'Dr. Will Wood',
      institution: 'Oxford / University of Bristol',
      duration: '29:23',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Kuliah komprehensif standar universitas Inggris tentang notasi pembentuk himpunan, himpunan bagian, operasi himpunan, produk Kartesius, hingga pengantar aksioma teori himpunan.`,
        en: R`A comprehensive UK-university lecture covering set-builder notation, subsets, set operations, Cartesian products, and an introduction to axiomatic set theory.`,
      },
      focusPoints: [
        {
          id: R`Kejelasan sintaksis dalam membaca dan menulis notasi $\{x \in U \mid P(x)\}$.`,
          en: R`Syntactic precision when reading and writing set-builder notation $\{x \in U \mid P(x)\}$.`,
        },
        {
          id: R`Peralihan mulus dari intuisi himpunan hingga konstruksi formal.`,
          en: R`Smooth transition from naive set intuition to formal constructions.`,
        },
      ],
    },
    {
      id: 'vid-2-2',
      youtubeId: 'H5D6EAezsXQ',
      title: 'Subsets and Power Sets — Discrete Mathematics',
      channel: 'TrevTutor',
      institution: 'Discrete Mathematics Series',
      duration: '15:02',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Pembahasan mendetail tentang perbedaan $\in$ vs. $\subseteq$, himpunan kosong $\emptyset$, serta cara membangun himpunan kuasa $\mathcal{P}(A)$ termasuk kasus bersarang seperti $\mathcal{P}(\mathcal{P}(\emptyset))$.`,
        en: R`Detailed walkthrough of $\in$ vs. $\subseteq$, the empty set $\emptyset$, and constructing power sets $\mathcal{P}(A)$ including nested examples such as $\mathcal{P}(\mathcal{P}(\emptyset))$.`,
      },
      focusPoints: [
        {
          id: R`Cara menghitung dan mendaftar seluruh $2^n$ elemen himpunan kuasa tanpa duplikasi.`,
          en: R`Enumerating all $2^n$ elements of a power set without duplication or missing brackets.`,
        },
        {
          id: R`Menghindari jebakan tanda kurung kurawal pada $\emptyset$ vs. $\{\emptyset\}$.`,
          en: R`Avoiding curly-brace pitfalls between $\emptyset$ and $\{\emptyset\}$.`,
        },
      ],
    },
    {
      id: 'vid-2-3',
      youtubeId: 'xauCQpnbNAM',
      title: "Russell's Paradox — A Ripple in the Foundations of Mathematics",
      channel: 'Up and Atom',
      institution: 'Jade Tan-Holmes (Foundations Series)',
      duration: '14:15',
      style: 'Foundations & Paradox',
      summary: {
        id: R`Kisah historis dan analisis logis surat Bertrand Russell kepada Gottlob Frege (1902), bagaimana $R = \{x \mid x \notin x\}$ meruntuhkan teori himpunan naif, dan lahirnya teori tipe serta ZFC.`,
        en: R`The historical story and logical anatomy of Bertrand Russell’s 1902 letter to Gottlob Frege, how $R = \{x \mid x \notin x\}$ broke naive set theory, and the birth of Type Theory and ZFC.`,
      },
      focusPoints: [
        {
          id: R`Mengapa definisi himpunan harus membatasi referensi-diri (*self-reference*).`,
          en: R`Why set formation must restrict unrestricted self-reference.`,
        },
        {
          id: R`Nilai historis krisis fondasi sebagai bahan pengayaan filsafat di kelas Pendidikan Matematika.`,
          en: R`Historical value of the foundational crisis for enriching Philosophy of Mathematics instruction.`,
        },
      ],
    },
  ],
  problems: [
    {
      id: 'prob-2-1',
      code: 'Prob 2.1',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Halmos / UPI Himpunan & Logika',
      prompt: {
        id: R`Tuliskan secara eksplisit seluruh elemen dari himpunan kuasa bertingkat berikut dan tentukan kardinalitas masing-masing:
$$\mathcal{P}(\emptyset), \qquad \mathcal{P}(\mathcal{P}(\emptyset)), \qquad \mathcal{P}(\mathcal{P}(\mathcal{P}(\emptyset))).$$`,
        en: R`Explicitly list all elements of the following iterated power sets and state the cardinality of each:
$$\mathcal{P}(\emptyset), \qquad \mathcal{P}(\mathcal{P}(\emptyset)), \qquad \mathcal{P}(\mathcal{P}(\mathcal{P}(\emptyset))).$$`,
      },
      hint: {
        id: R`Hitung kardinalitasnya dahulu menggunakan rumus $2^{|A|}$: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$. Setiap langkah membungkus himpunan bagian dari langkah sebelumnya.`,
        en: R`Compute the cardinalities first via $2^{|A|}$: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$. Each stage collects all subsets of the previous set.`,
      },
      solution: [
        {
          id: R`1. $\mathcal{P}(\emptyset) = \{\emptyset\}$, dengan kardinalitas $|\mathcal{P}(\emptyset)| = 2^0 = 1$.`,
          en: R`1. $\mathcal{P}(\emptyset) = \{\emptyset\}$, with cardinality $|\mathcal{P}(\emptyset)| = 2^0 = 1$.`,
        },
        {
          id: R`2. $\mathcal{P}(\mathcal{P}(\emptyset)) = \{\emptyset, \{\emptyset\}\}$, dengan kardinalitas $2^1 = 2$.`,
          en: R`2. $\mathcal{P}(\mathcal{P}(\emptyset)) = \{\emptyset, \{\emptyset\}\}$, with cardinality $2^1 = 2$.`,
        },
        {
          id: R`3. $\mathcal{P}(\mathcal{P}(\mathcal{P}(\emptyset))) = \big\{\emptyset,\; \{\emptyset\},\; \{\{\emptyset\}\},\; \{\emptyset, \{\emptyset\}\}\big\}$, dengan kardinalitas $2^2 = 4$.`,
          en: R`3. $\mathcal{P}(\mathcal{P}(\mathcal{P}(\emptyset))) = \big\{\emptyset,\; \{\emptyset\},\; \{\{\emptyset\}\},\; \{\emptyset, \{\emptyset\}\}\big\}$, with cardinality $2^2 = 4$.`,
        },
      ],
    },
    {
      id: 'prob-2-2',
      code: 'Prob 2.2',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Velleman §1.4 / ITB',
      prompt: {
        id: R`Definisikan **selisih simetris** dua himpunan sebagai $A \triangle B = (A \setminus B) \cup (B \setminus A)$. Buktikan secara formal bahwa:
$$A \triangle B = (A \cup B) \setminus (A \cap B).$$`,
        en: R`Define the **symmetric difference** of two sets as $A \triangle B = (A \setminus B) \cup (B \setminus A)$. Prove formally that:
$$A \triangle B = (A \cup B) \setminus (A \cap B).$$`,
      },
      hint: {
        id: R`Tunjukkan bahwa kedua ruas identik dengan kondisi logika $(x \in A \lor x \in B) \land \neg(x \in A \land x \in B)$ (disjungsi eksklusif XOR).`,
        en: R`Show both sides reduce to the exact logical condition $(x \in A \lor x \in B) \land \neg(x \in A \land x \in B)$ (exclusive OR).`,
      },
      solution: [
        {
          id: R`Untuk sebarang $x$, kita dapat menulis rantai biimplikasi berikut (menggunakan $X \setminus Y = X \cap Y^c$ dan distributivitas):
$$x \in (A \setminus B) \cup (B \setminus A) \iff (x \in A \land x \notin B) \lor (x \in B \land x \notin A).$$`,
          en: R`For any $x$, write the chain of biconditionals (using $X \setminus Y = X \cap Y^c$ and distributivity):
$$x \in (A \setminus B) \cup (B \setminus A) \iff (x \in A \land x \notin B) \lor (x \in B \land x \notin A).$$`,
        },
        {
          id: R`Distribusikan disjungsi terhadap konjungsi dan buang kontradiksi $(x \in A \land x \notin A)$ serta $(x \in B \land x \notin B)$:
$$\iff (x \in A \lor x \in B) \land (x \notin B \lor x \notin A) \iff (x \in A \cup B) \land \neg(x \in A \cap B).$$`,
          en: R`Distribute disjunction over conjunction and eliminate the contradictions $(x \in A \land x \notin A)$ and $(x \in B \land x \notin B)$:
$$\iff (x \in A \lor x \in B) \land (x \notin B \lor x \notin A) \iff (x \in A \cup B) \land \neg(x \in A \cap B).$$`,
        },
        {
          id: R`Bentuk terakhir tepat merupakan definisi $x \in (A \cup B) \setminus (A \cap B)$. Maka kedua himpunan sama.`,
          en: R`The final expression is precisely $x \in (A \cup B) \setminus (A \cap B)$. Hence the two sets are equal.`,
        },
      ],
    },
    {
      id: 'prob-2-3',
      code: 'Prob 2.3',
      difficulty: 'Honors',
      category: 'Proof & Rigor',
      source: 'UI Dasar Matematika / Hammack Ch. 1',
      prompt: {
        id: R`Misalkan $A$ dan $B$ adalah himpunan. Buktikan bahwa keempat pernyataan berikut saling ekuivalen:
(i) $A \subseteq B$, \quad (ii) $A \cap B = A$, \quad (iii) $A \cup B = B$, \quad (iv) $B^c \subseteq A^c$.`,
        en: R`Let $A$ and $B$ be subsets of a universe $U$. Prove that the following four statements are pairwise equivalent:
(i) $A \subseteq B$, \quad (ii) $A \cap B = A$, \quad (iii) $A \cup B = B$, \quad (iv) $B^c \subseteq A^c$.`,
      },
      hint: {
        id: R`Alih-alih membuktikan 12 implikasi, cukup bangun **siklus bukti** $(i) \Rightarrow (ii) \Rightarrow (iii) \Rightarrow (iv) \Rightarrow (i)$!`,
        en: R`Rather than proving 12 separate implications, construct an elegant **cyclic proof** $(i) \Rightarrow (ii) \Rightarrow (iii) \Rightarrow (iv) \Rightarrow (i)$!`,
      },
      solution: [
        {
          id: R`**(i) $\Rightarrow$ (ii):** Selalu berlaku $A \cap B \subseteq A$. Jika $A \subseteq B$, maka untuk $x \in A$ kita juga punya $x \in B$, sehingga $x \in A \cap B$. Jadi $A \cap B = A$.`,
          en: R`**(i) $\Rightarrow$ (ii):** Always $A \cap B \subseteq A$. If $A \subseteq B$, then $x \in A$ implies $x \in B$, so $x \in A \cap B$. Thus $A \cap B = A$.`,
        },
        {
          id: R`**(ii) $\Rightarrow$ (iii):** Misalkan $A \cap B = A$. Maka $A \cup B = (A \cap B) \cup B = B$ (dengan hukum absorpsi himpunan).`,
          en: R`**(ii) $\Rightarrow$ (iii):** Assuming $A \cap B = A$, we get $A \cup B = (A \cap B) \cup B = B$ (by absorption).`,
        },
        {
          id: R`**(iii) $\Rightarrow$ (iv):** Misalkan $A \cup B = B$ dan ambil $x \in B^c$, yakni $x \notin B = A \cup B$. Dengan De Morgan, $x \notin A$ dan $x \notin B$, sehingga $x \in A^c$. Maka $B^c \subseteq A^c$.`,
          en: R`**(iii) $\Rightarrow$ (iv):** Assuming $A \cup B = B$, take $x \in B^c$, i.e., $x \notin A \cup B$. By De Morgan, $x \notin A$, so $x \in A^c$. Hence $B^c \subseteq A^c$.`,
        },
        {
          id: R`**(iv) $\Rightarrow$ (i):** Jika $B^c \subseteq A^c$, maka untuk sebarang $x \in A$ berlaku $x \notin A^c$. Berdasarkan kontraposisi dari $B^c \subseteq A^c$, haruslah $x \notin B^c$, yakni $x \in B$. Jadi $A \subseteq B$.`,
          en: R`**(iv) $\Rightarrow$ (i):** If $B^c \subseteq A^c$, then for any $x \in A$ we have $x \notin A^c$. By contraposition of $B^c \subseteq A^c$, $x \notin B^c$, hence $x \in B$. Thus $A \subseteq B$.`,
        },
      ],
    },
    {
      id: 'prob-2-4',
      code: 'Prob 2.4',
      difficulty: 'Challenge',
      category: 'Conceptual & MER',
      source: 'Cambridge IA Numbers & Sets / ZFC',
      prompt: {
        id: R`Buktikan bahwa dengan menggunakan Aksioma Pemisahan Zermelo, **tidak ada himpunan universal** $U$ yang memuat seluruh himpunan (yakni tidak ada himpunan $U$ sehingga $\forall X,\, X \in U$).`,
        en: R`Using Zermelo’s Axiom of Separation, prove that **no universal set** $U$ containing all sets exists (i.e., there is no set $U$ such that $\forall X,\, X \in U$).`,
      },
      hint: {
        id: R`Andaikan himpunan universal $U$ ada. Terapkan Aksioma Pemisahan pada $U$ dengan predikat $\varphi(x): x \notin x$ untuk melahirkan himpunan Russell $R \subseteq U$, lalu uji apakah $R \in R$.`,
        en: R`Assume such a universal set $U$ exists. Apply Separation to $U$ with predicate $\varphi(x): x \notin x$ to form Russell’s set $R \subseteq U$, then test whether $R \in R$.`,
      },
      solution: [
        {
          id: R`Andaikan demi kontradiksi terdapat himpunan $U$ yang memuat semua himpunan.`,
          en: R`Suppose for contradiction that a set $U$ containing every set exists.`,
        },
        {
          id: R`Berdasarkan Aksioma Pemisahan Zermelo, $R = \{x \in U \mid x \notin x\}$ adalah sebuah himpunan yang sah. Karena $U$ memuat semua himpunan, haruslah $R \in U$.`,
          en: R`By Zermelo’s Axiom of Separation, $R = \{x \in U \mid x \notin x\}$ is a legitimate set. Because $U$ contains all sets, we must have $R \in U$.`,
        },
        {
          id: R`Sekarang evaluasi keanggotaan $R$ dalam $R$: $R \in R \iff (R \in U \land R \notin R) \iff R \notin R$, suatu kontradiksi! Oleh karena itu, himpunan universal tidak eksis dalam ZFC (koleksi semua himpunan adalah *proper class*).`,
          en: R`Now test whether $R \in R$: since $R \in U$ is true, $R \in R \iff (R \in U \land R \notin R) \iff R \notin R$, a contradiction! Therefore no set of all sets exists in ZFC (the universe of all sets is a *proper class*).`,
        },
      ],
    },
  ],
};
