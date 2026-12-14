import { CourseSection } from '../../types/course';

const R = String.raw;

export const section03: CourseSection = {
  id: 'sec-03-proofs',
  number: '03',
  roman: 'III',
  unitTag: {
    id: 'Unit III · Arsitektur Bukti & Skema Pembuktian (UTS)',
    en: 'Unit III · Architecture of Proof & Proof Schemes (Midterm)',
  },
  title: {
    id: 'Metode Pembuktian Matematis & Taksonomi Skema Bukti',
    en: 'Methods of Mathematical Proof & Harel–Sowder Proof Schemes',
  },
  subtitle: {
    id: 'Menyusun argumen deduktif berstandar publikasi: bukti langsung, kontraposisi, kontradiksi (*reductio ad absurdum*), pembagian kasus, eksistensi non-konstruktif, dan kerangka riset Harel–Sowder.',
    en: 'Crafting publication-grade deductive arguments: direct proof, contraposition, contradiction (*reductio ad absurdum*), exhaustion by cases, non-constructive existence, and Harel–Sowder proof schemes.',
  },
  estimatedMinutes: 50,
  weeksLabel: {
    id: 'Minggu 5–7 · Menuju UTS',
    en: 'Weeks 5–7 · Toward Midterm',
  },
  references: [
    'MIT 6.042J · Lecture 1 (Proofs)',
    'Velleman · How to Prove It Ch. 3',
    'Hammack · Book of Proof Ch. 4–7',
    'Harel & Sowder (1998) · Students’ Proof Schemes',
  ],
  objectives: [
    {
      id: R`Memilih dan menulis bukti formal yang jernih dengan metode **langsung**, **kontraposisi**, **kontradiksi**, serta **pembagian kasus** (paritas, modulo, ketaksamaan).`,
      en: R`Select and write clean formal proofs using **direct proof**, **contraposition**, **contradiction**, and **proof by cases** (parity, remainders, inequalities).`,
    },
    {
      id: R`Membuktikan teorema klasik kanonik seperti irasionalitas $\sqrt{2}$ (Pythagoras/Euclid) dan ketakhinggaan bilangan prima (Euclid *Elements* IX.20).`,
      en: R`Prove canonical landmark theorems including the irrationality of $\sqrt{2}$ and Euclid’s theorem on the infinitude of prime numbers (*Elements* IX.20).`,
    },
    {
      id: R`Membedakan bukti eksistensi **konstruktif** vs. **non-konstruktif**, bukti ketunggalan (*uniqueness*), serta penyangkalan melalui contoh penyangkal (*counterexample*).`,
      en: R`Distinguish **constructive** versus **non-constructive** existence proofs, **uniqueness** proofs, and refutation by **counterexample**.`,
    },
    {
      id: R`Mengklasifikasikan tingkat penalaran siswa berdasarkan **Taksonomi Skema Bukti Harel & Sowder** (*External Conviction*, *Empirical*, dan *Analytical/Deductive*) untuk merancang asesmen pembuktian.`,
      en: R`Classify student reasoning using the **Harel & Sowder Proof Schemes Taxonomy** (*External Conviction*, *Empirical*, and *Analytical/Deductive*) to design proof-oriented assessments.`,
    },
  ],
  overview: [
    {
      id: R`Jika logika adalah tata bahasa dan teori himpunan adalah kosakata, maka **pembuktian (*proof*) adalah jantung kehidupan matematika**. Sebagaimana ditegaskan Prof. Tom Leighton di kuliah pembuka MIT 6.042J, sebuah klaim matematika tidak pernah menjadi benar hanya karena diuji pada sejuta kasus komputer — ia baru memperoleh kepastian abadi setelah dibuktikan melalui rantai deduksi yang tak terbantahkan dari aksioma dan definisi.`,
      en: R`If logic is the grammar and set theory the vocabulary, then **mathematical proof is the lifeblood of mathematics**. As Prof. Tom Leighton emphasizes in the opening lecture of MIT 6.042J, a mathematical claim never becomes certain by checking a million computer cases — it earns permanent certainty only through an unbroken chain of deduction from axioms and definitions.`,
    },
    {
      id: R`Bagi calon guru **Pendidikan Matematika**, menguasai teknik pembuktian saja belum memadai: kita harus memahami **mengapa siswa sangat sulit beralih dari verifikasi empiris** (*"saya coba $n=1,2,3,4$ dan semuanya benar!"*) menuju bukti deduktif. Melalui kerangka riset klasik **Guershon Harel & Larry Sowder (1998)** dan heuristik **George Pólya**, bagian ini membedah arsitektur bukti formal sekaligus strategi membimbing budaya pembuktian di ruang kelas.`,
      en: R`For future **Mathematics Educators**, writing proofs yourself is only half the craft: you must also understand **why learners cling to empirical verification** (*"I checked $n=1,2,3,4$ and they all worked!"*) instead of deductive proof. Anchored in **Guershon Harel & Larry Sowder’s (1998)** research taxonomy and **George Pólya’s** heuristics, this section dissects formal proof architecture alongside strategies for cultivating classroom proof culture.`,
    },
  ],
  statements: [
    {
      id: 'stmt-3-1-architectures',
      kind: 'principle',
      code: 'Prin 3.1',
      title: {
        id: 'Empat Arsitektur Utama Pembuktian Implikasi $P \\to Q$',
        en: 'Four Core Proof Architectures for $P \\to Q$',
      },
      statement: {
        id: R`Untuk membuktikan pernyataan universal $\forall x \in D,\;(P(x) \to Q(x))$, pilih salah satu arsitektur deduktif yang paling alami bagi struktur premis:
1. **Bukti Langsung (*Direct Proof*):** Asumsikan $P(x)$ benar untuk sebarang $x \in D$, lalu turunkan $Q(x)$ secara deduktif.
2. **Bukti Kontraposisi (*Contraposition*):** Asumsikan $\neg Q(x)$ benar, lalu turunkan $\neg P(x)$ (sah berdasarkan $(P \to Q) \equiv (\neg Q \to \neg P)$).
3. **Bukti Kontradiksi (*Reductio ad Absurdum*):** Asumsikan $P(x) \land \neg Q(x)$ benar, lalu turunkan suatu kontradiksi $R \land \neg R$.
4. **Bukti Eksistensi & Ketunggalan ($\exists! x, P(x)$):** Buktikan dua bagian terpisah — (i) **Eksistensi**: ada $x_0$ dengan $P(x_0)$; (ii) **Ketunggalan**: jika $P(x_1)$ dan $P(x_2)$, maka $x_1 = x_2$.`,
        en: R`To establish a universal conditional $\forall x \in D,\;(P(x) \to Q(x))$, select the deductive architecture best suited to the hypothesis:
1. **Direct Proof:** Assume $P(x)$ holds for arbitrary $x \in D$, and deduce $Q(x)$.
2. **Contraposition:** Assume $\neg Q(x)$ holds, and deduce $\neg P(x)$ (valid since $(P \to Q) \equiv (\neg Q \to \neg P)$).
3. **Contradiction (*Reductio ad Absurdum*):** Assume $P(x) \land \neg Q(x)$, and derive a contradiction $R \land \neg R$.
4. **Existence & Uniqueness ($\exists! x, P(x)$):** Prove two parts — (i) **Existence**: produce $x_0$ with $P(x_0)$; (ii) **Uniqueness**: assume $P(x_1)$ and $P(x_2)$, and prove $x_1 = x_2$.`,
      },
      intuition: {
        id: R`Kapan memilih kontraposisi dibanding bukti langsung? Apabila hipotesis $P$ berupa pernyataan rumit atau berbentuk "negatif" (seperti "$n^2$ genap" atau "$x+y$ irasional"), membalik ke $\neg Q$ ("$n$ ganjil" atau "$x, y$ rasional") memberi pegangan aljabar eksplisit ($n = 2k+1$)!`,
        en: R`When should you prefer contraposition over direct proof? Whenever the hypothesis $P$ is awkward or negative (e.g., "$n^2$ is even" or "$x+y$ is irrational"), flipping to $\neg Q$ ("$n$ is odd" or "$x, y$ are rational") hands you an explicit algebraic formula ($n = 2k+1$)!`,
      },
      tags: ['direct proof', 'contrapositive', 'contradiction', 'uniqueness', 'bukti'],
    },
    {
      id: 'stmt-3-2-sqrt2',
      kind: 'theorem',
      code: 'Thm 3.2',
      title: {
        id: 'Irasionalitas $\\sqrt{2}$ (Bukti Kontradiksi Klasik)',
        en: 'Irrationality of $\\sqrt{2}$ (Classical Proof by Contradiction)',
      },
      statement: {
        id: R`Bilangan real $\sqrt{2}$ bersifat **irasional**, yakni tidak terdapat bilangan bulat $p, q \in \mathbb{Z}$ ($q \neq 0$) sedemikian sehingga $\sqrt{2} = \frac{p}{q}$.`,
        en: R`The real number $\sqrt{2}$ is **irrational**: there exist no integers $p, q \in \mathbb{Z}$ ($q \neq 0$) such that $\sqrt{2} = \frac{p}{q}$.`,
      },
      proof: [
        {
          id: R`Andaikan demi kontradiksi bahwa $\sqrt{2} \in \mathbb{Q}$. Maka $\sqrt{2} = \frac{p}{q}$ untuk suatu $p, q \in \mathbb{Z}$, $q \neq 0$, yang telah disederhanakan ke bentuk paling sederhana sehingga $\gcd(p, q) = 1$ (tidak keduanya genap).`,
          en: R`Suppose for contradiction that $\sqrt{2} \in \mathbb{Q}$. Write $\sqrt{2} = \frac{p}{q}$ in lowest terms with $p, q \in \mathbb{Z}$, $q \neq 0$, and $\gcd(p, q) = 1$ (so $p$ and $q$ are not both even).`,
        },
        {
          id: R`Kuadratkan kedua ruas untuk memperoleh $p^2 = 2q^2$. Artinya $p^2$ bilangan genap. Dengan kontraposisi (jika $p$ ganjil maka $p^2 = (2k+1)^2 = 2(2k^2+2k)+1$ ganjil), haruslah $p$ genap, sehingga $p = 2m$ untuk suatu $m \in \mathbb{Z}$.`,
          en: R`Squaring both sides gives $p^2 = 2q^2$, so $p^2$ is even. By contraposition (if $p$ is odd then $p^2 = (2k+1)^2 = 2(2k^2+2k)+1$ is odd), $p$ must be even: write $p = 2m$ for some $m \in \mathbb{Z}$.`,
        },
        {
          id: R`Substitusikan $p = 2m$ ke $p^2 = 2q^2$: diperoleh $4m^2 = 2q^2 \implies q^2 = 2m^2$. Dengan argumen paritas yang sama, $q$ juga harus genap. Maka $2 \mid p$ dan $2 \mid q$, bertentangan dengan asumsi $\gcd(p, q) = 1$. Kontradiksi! Jadi $\sqrt{2} \notin \mathbb{Q}$.`,
          en: R`Substituting $p = 2m$ into $p^2 = 2q^2$ yields $4m^2 = 2q^2 \implies q^2 = 2m^2$. By the same parity lemma, $q$ must also be even. Hence $2 \mid p$ and $2 \mid q$, contradicting $\gcd(p, q) = 1$. Therefore $\sqrt{2} \notin \mathbb{Q}$.`,
        },
      ],
      intuition: {
        id: R`Bukti ini memicu krisis pertama matematika Yunani Kuno (aliran Pythagoras) karena diagonal persegi bersisi $1$ ternyata tidak dapat dinyatakan sebagai rasio dua bilangan bulat (*incommensurable*).`,
        en: R`This proof triggered the first foundational crisis of Ancient Greek mathematics (the Pythagoreans), proving that the diagonal of a unit square is incommensurable with its side.`,
      },
      tags: ['irrationality', 'sqrt 2', 'contradiction', 'Pythagoras', 'irasional'],
    },
    {
      id: 'stmt-3-3-euclid-primes',
      kind: 'theorem',
      code: 'Thm 3.3',
      title: {
        id: 'Teorema Euclid tentang Ketakhinggaan Bilangan Prima (*Elements* IX.20)',
        en: 'Euclid’s Theorem on the Infinitude of Primes (*Elements* IX.20)',
      },
      statement: {
        id: R`Himpunan seluruh bilangan prima $\mathbb{P} = \{2, 3, 5, 7, 11, \dots\}$ adalah **tak berhingga** (*infinitely many primes exist*).`,
        en: R`The set of all prime numbers $\mathbb{P} = \{2, 3, 5, 7, 11, \dots\}$ is **infinite** (*there exist infinitely many primes*).`,
      },
      proof: [
        {
          id: R`Andaikan demi kontradiksi bahwa hanya ada berhingga banyak bilangan prima, sebutlah daftar lengkapnya $p_1, p_2, \dots, p_n$.`,
          en: R`Suppose for contradiction that there are only finitely many primes, listed exhaustively as $p_1, p_2, \dots, p_n$.`,
        },
        {
          id: R`Konstruksikan bilangan bulat baru $N = (p_1 p_2 \cdots p_n) + 1$. Karena $N \ge 2 + 1 = 3 > 1$, menurut Teorema Dasar Aritmetika (atau prinsip pembagi terkecil $>1$), $N$ memiliki sedikitnya satu pembagi prima $q$.`,
          en: R`Construct the integer $N = (p_1 p_2 \cdots p_n) + 1$. Since $N \ge 2 + 1 = 3 > 1$, $N$ has at least one prime divisor $q$ (its smallest divisor greater than $1$).`,
        },
        {
          id: R`Karena $q$ bilangan prima, $q$ harus sama dengan salah satu $p_i$ dalam daftar lengkap tersebut, sehingga $q \mid (p_1 p_2 \cdots p_n)$. Namun $q \mid N$ juga, akibatnya $q \mid \big(N - p_1 p_2 \cdots p_n\big) = 1$. Mustahil suatu bilangan prima $q \ge 2$ membagi $1$! Kontradiksi.`,
          en: R`Since $q$ is prime, $q$ must equal some $p_i$ in our complete list, so $q \mid (p_1 p_2 \cdots p_n)$. Yet $q \mid N$ as well, forcing $q \mid \big(N - p_1 p_2 \cdots p_n\big) = 1$. No prime $q \ge 2$ divides $1$! Contradiction.`,
        },
      ],
      pedagogicalTip: {
        id: R`**Peringatan Miskonsepsi Klasik (PCK):** Banyak mahasiswa salah mengingat bukti Euclid sebagai *"maka $N = p_1\cdots p_n + 1$ pasti bilangan prima!"* **Salah!** Contoh penyangkal: $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509$ adalah **komposit**! Yang benar adalah $N$ pasti memiliki **faktor prima** yang tidak berada di daftar $\{p_1, \dots, p_n\}$.`,
        en: R`**Classic Misconception Warning (PCK):** Many students misremember Euclid’s proof as claiming *"therefore $N = p_1\cdots p_n + 1$ must itself be prime!"* **False!** Counterexample: $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509$ is **composite**! The exact claim is that $N$ must have some **prime divisor** outside $\{p_1, \dots, p_n\}$.`,
      },
      tags: ['Euclid', 'infinitely many primes', 'contradiction', 'bilangan prima'],
    },
    {
      id: 'stmt-3-4-nonconstructive',
      kind: 'theorem',
      code: 'Thm 3.4',
      title: {
        id: 'Bukti Eksistensi Non-Konstruktif: $a^b \\in \\mathbb{Q}$ untuk $a, b \\notin \\mathbb{Q}$',
        en: 'Non-Constructive Existence Proof: Irrational $a, b$ with Rational $a^b$',
      },
      statement: {
        id: R`Terdapat bilangan irasional $a, b \in \mathbb{R} \setminus \mathbb{Q}$ sedemikian sehingga $a^b \in \mathbb{Q}$ adalah bilangan rasional.`,
        en: R`There exist irrational numbers $a, b \in \mathbb{R} \setminus \mathbb{Q}$ such that $a^b \in \mathbb{Q}$ is rational.`,
      },
      proof: [
        {
          id: R`Tinjau bilangan $x = \sqrt{2}^{\sqrt{2}}$. Berdasarkan *Law of Excluded Middle*, tepat salah satu dari dua kasus berikut terjadi:`,
          en: R`Consider the number $x = \sqrt{2}^{\sqrt{2}}$. By the Law of Excluded Middle, exactly one of two cases holds:`,
        },
        {
          id: R`**Kasus 1:** $x = \sqrt{2}^{\sqrt{2}} \in \mathbb{Q}$. Maka pilih langsung $a = \sqrt{2}$ dan $b = \sqrt{2}$ (keduanya irasional menurut Thm 3.2), dan $a^b \in \mathbb{Q}$ terpenuhi.`,
          en: R`**Case 1:** $x = \sqrt{2}^{\sqrt{2}} \in \mathbb{Q}$. Choose $a = \sqrt{2}$ and $b = \sqrt{2}$ (both irrational by Thm 3.2), satisfying $a^b \in \mathbb{Q}$.`,
        },
        {
          id: R`**Kasus 2:** $x = \sqrt{2}^{\sqrt{2}} \notin \mathbb{Q}$. Maka pilih $a = \sqrt{2}^{\sqrt{2}}$ (irasional) dan $b = \sqrt{2}$ (irasional). Kita hitung:
$$a^b = \left(\sqrt{2}^{\sqrt{2}}\right)^{\sqrt{2}} = \sqrt{2}^{(\sqrt{2}\cdot\sqrt{2})} = \sqrt{2}^2 = 2 \in \mathbb{Q}.$$
Pada kedua kasus, pasangan $(a, b)$ pasti eksis — meskipun bukti ini tidak memberi tahu kasus mana yang sesungguhnya terjadi!`,
          en: R`**Case 2:** $x = \sqrt{2}^{\sqrt{2}} \notin \mathbb{Q}$. Choose $a = \sqrt{2}^{\sqrt{2}}$ (irrational) and $b = \sqrt{2}$ (irrational). Then:
$$a^b = \left(\sqrt{2}^{\sqrt{2}}\right)^{\sqrt{2}} = \sqrt{2}^{(\sqrt{2}\cdot\sqrt{2})} = \sqrt{2}^2 = 2 \in \mathbb{Q}.$$
In either case, a valid pair $(a, b)$ exists — even without knowing which case actually obtains!`,
        },
      ],
      intuition: {
        id: R`Sebagai catatan sejarah menakjubkan, pada 1934 Teorema Gelfond–Schneider akhirnya membuktikan bahwa $\sqrt{2}^{\sqrt{2}}$ memang transendental (jadi Kasus 2 lah yang nyata), namun bukti 4 baris di atas sama sekali tidak membutuhkan mesin berat itu!`,
        en: R`Historically, the 1934 Gelfond–Schneider Theorem proved $\sqrt{2}^{\sqrt{2}}$ is transcendental (so Case 2 actually holds), yet this 4-line proof never needed that deep machinery!`,
      },
      tags: ['non-constructive proof', 'existence', 'Law of Excluded Middle', 'proof by cases'],
    },
    {
      id: 'stmt-3-5-harel-sowder',
      kind: 'pedagogy',
      code: 'MER 3.5',
      title: {
        id: 'Taksonomi Skema Bukti Harel & Sowder (1998) dalam Pendidikan Matematika',
        en: 'Harel & Sowder (1998) Taxonomy of Students’ Proof Schemes',
      },
      statement: {
        id: R`Dalam riset pendidikan matematika tingkat universitas, **Skema Bukti (*Proof Scheme*)** adalah apa yang diyakini seseorang cukup untuk meyakinkan dirinya dan orang lain bahwa suatu pernyataan matematis benar. Harel & Sowder memetakannya ke dalam tiga kategori utama:
1. **External Conviction Proof Schemes:** Meyakini kebenaran semata karena otoritas dosen/buku (*authoritarian*), ritual tampilan simbolik (*ritual*), atau manipulasi rumus tanpa makna (*symbolic*).
2. **Empirical Proof Schemes:** Meyakini kebenaran umum hanya dengan mengecek beberapa angka (*inductive*) atau mengukur gambar dengan busur (*perceptual*). Contoh klasik kegagalan empiris: polinomial Euler $p(n) = n^2 + n + 41$ menghasilkan bilangan prima untuk **40 nilai berurutan** $n = 0, 1, \dots, 39$, tetapi **gagal total** pada $n = 40$ ($40^2 + 40 + 41 = 41^2$)!
3. **Analytical (Deductive) Proof Schemes:** Transformasional (menalar secara umum atas struktur definisi) dan Aksiomatik (deduksi formal dari sistem aksioma).`,
        en: R`In undergraduate mathematics education research, a learner’s **Proof Scheme** is what constitutes ascertaining and persuading for them. Harel & Sowder classify proof schemes into three overarching tiers:
1. **External Conviction Proof Schemes:** Accepting truth purely from teacher/textbook authority (*authoritarian*), surface formatting (*ritual*), or blind symbol pushing (*symbolic*).
2. **Empirical Proof Schemes:** Believing a universal claim after testing a few examples (*inductive*) or measuring a sketch (*perceptual*). Classic refutation: Euler’s polynomial $p(n) = n^2 + n + 41$ outputs primes for **40 consecutive integers** $n = 0, 1, \dots, 39$, yet **fails** at $n = 40$ ($40^2 + 40 + 41 = 41^2$)!
3. **Analytical (Deductive) Proof Schemes:** Transformational (general structural reasoning) and Axiomatic (formal deduction within an axiom system).`,
      },
      pedagogicalTip: {
        id: R`**Strategi Kelas Calon Guru:** Tampilkan polinomial Euler $n^2 + n + 41$ (atau pembagian lingkaran oleh $n$ titik: $1, 2, 4, 8, 16, \mathbf{31}$!) di awal semester untuk mengguncang skema bukti empiris siswa secara menyenangkan — menciptakan kebutuhan intelektual autentik akan bukti deduktif (*Necessity Principle*, Harel).`,
        en: R`**Educator Classroom Strategy:** Present Euler’s $n^2 + n + 41$ (or Moser’s circle-chord sequence $1, 2, 4, 8, 16, \mathbf{31}$!) early in the semester to shatter empirical complacency dramatically — creating an authentic intellectual need for deductive proof (*Harel’s Necessity Principle*).`,
      },
      tags: ['Harel Sowder', 'proof schemes', 'MER', 'PCK', 'empirical proof', 'Euler polynomial'],
    },
  ],
  workedExamples: [
    {
      id: 'ex-3-1',
      code: 'Ex 3.1',
      title: {
        id: 'Bukti dengan Pembagian Kasus: $n^2 \\equiv 0$ atau $1 \\pmod 4$ untuk Semua $n \\in \\mathbb{Z}$',
        en: 'Proof by Cases: Every Integer Square Satisfies $n^2 \\equiv 0$ or $1 \\pmod 4$',
      },
      problem: {
        id: R`Buktikan bahwa kuadrat sebarang bilangan bulat $n \in \mathbb{Z}$ selalu berbentuk $4k$ atau $4k + 1$ untuk suatu $k \in \mathbb{Z}$. Akibatnya, tunjukkan bahwa persamaan Diophantine $x^2 + y^2 = 4003$ **tidak memiliki solusi bulat**.`,
        en: R`Prove that the square of any integer $n \in \mathbb{Z}$ has the form $4k$ or $4k + 1$ for some $k \in \mathbb{Z}$. Deduce as a corollary that the Diophantine equation $x^2 + y^2 = 4003$ has **no integer solutions**.`,
      },
      strategy: {
        id: R`Partisi seluruh bilangan bulat ke dalam dua kasus yang saling lepas dan tuntas (*exhaustive*): $n$ genap ($n = 2m$) atau $n$ ganjil ($n = 2m + 1$). Kemudian periksa seluruh kemungkinan sisa $x^2 + y^2$ dibagi $4$.`,
        en: R`Partition all integers into two exhaustive, mutually exclusive cases: $n$ even ($n = 2m$) or $n$ odd ($n = 2m + 1$). Then inspect every possible remainder of $x^2 + y^2$ modulo $4$.`,
      },
      steps: [
        {
          id: R`**Kasus 1 ($n$ genap):** Tulis $n = 2m$ ($m \in \mathbb{Z}$). Maka $n^2 = 4m^2 = 4k$ dengan $k = m^2 \in \mathbb{Z}$.`,
          en: R`**Case 1 ($n$ even):** Write $n = 2m$ ($m \in \mathbb{Z}$). Then $n^2 = 4m^2 = 4k$ where $k = m^2 \in \mathbb{Z}$.`,
        },
        {
          id: R`**Kasus 2 ($n$ ganjil):** Tulis $n = 2m + 1$ ($m \in \mathbb{Z}$). Maka $n^2 = 4m^2 + 4m + 1 = 4(m^2 + m) + 1 = 4k + 1$ dengan $k = m^2 + m \in \mathbb{Z}$.`,
          en: R`**Case 2 ($n$ odd):** Write $n = 2m + 1$ ($m \in \mathbb{Z}$). Then $n^2 = 4m^2 + 4m + 1 = 4(m^2 + m) + 1 = 4k + 1$ where $k = m^2 + m \in \mathbb{Z}$.`,
        },
        {
          id: R`**Akibat:** Untuk sebarang $x, y \in \mathbb{Z}$, sisa pembagian $x^2$ dan $y^2$ oleh $4$ masing-masing hanya $0$ atau $1$. Maka sisa $x^2 + y^2$ dibagi $4$ hanya mungkin $0+0=0$, $0+1=1$, atau $1+1=2$ — **tidak pernah $3$**. Namun $4003 = 4(1000) + 3$ bersisa $3$ dibagi $4$. Jadi tidak ada $x, y \in \mathbb{Z}$ yang memenuhi $x^2 + y^2 = 4003$.`,
          en: R`**Corollary:** For any $x, y \in \mathbb{Z}$, $x^2$ and $y^2$ leave remainder $0$ or $1$ modulo $4$. Thus $x^2 + y^2$ leaves remainder $0, 1,$ or $2$ modulo $4$ — **never $3$**. Since $4003 = 4(1000) + 3$ leaves remainder $3$, no integers satisfy $x^2 + y^2 = 4003$.`,
        },
      ],
      takeaway: {
        id: R`Bukti berbasis paritas/modulo mengubah masalah pencarian tak hingga ($x, y \in \mathbb{Z}$) menjadi verifikasi 3 kasus berhingga yang tuntas dan elegan.`,
        en: R`Parity and modular case splits compress an infinite search space ($x, y \in \mathbb{Z}$) into three exhaustive, crystal-clear finite checks.`,
      },
    },
    {
      id: 'ex-3-2',
      code: 'Ex 3.2',
      title: {
        id: 'Bukti Ketaksamaan AM–GM Dua Variabel (Arah Balik Pólya ke Bukti Langsung)',
        en: 'Proof of the Two-Variable AM–GM Inequality (Pólya Backward-to-Forward Craft)',
      },
      problem: {
        id: R`Buktikan bahwa untuk semua bilangan real tak negatif $x, y \ge 0$, berlaku:
$$\frac{x + y}{2} \;\ge\; \sqrt{xy},$$
dan kesamaan terjadi **jika dan hanya jika** $x = y$.`,
        en: R`Prove that for all nonnegative real numbers $x, y \ge 0$:
$$\frac{x + y}{2} \;\ge\; \sqrt{xy},$$
with equality **if and only if** $x = y$.`,
      },
      strategy: {
        id: R`**Peringatan Pedagogis Pólya:** Di kertas buram kita boleh bekerja *mundur* dari target menuju $(\sqrt{x} - \sqrt{y})^2 \ge 0$, tetapi dalam **bukti final** kita wajib menulis *maju* dari fakta yang sudah pasti benar menuju kesimpulan agar terhindar dari kesesatan *assuming the conclusion*!`,
        en: R`**Pólya’s Pedagogical Caution:** On scratch paper you may work *backward* from the goal to $(\sqrt{x} - \sqrt{y})^2 \ge 0$, yet the **final proof** must flow *forward* from established truths to the conclusion to avoid circular reasoning!`,
      },
      steps: [
        {
          id: R`Karena $x \ge 0$ dan $y \ge 0$, akar real $\sqrt{x}, \sqrt{y} \in \mathbb{R}$ terdefinisi, sehingga kuadrat selisihnya tak negatif:
$$\left(\sqrt{x} - \sqrt{y}\right)^2 \ge 0.$$`,
          en: R`Since $x \ge 0$ and $y \ge 0$, the real roots $\sqrt{x}, \sqrt{y} \in \mathbb{R}$ exist, so the square of their difference is nonnegative:
$$\left(\sqrt{x} - \sqrt{y}\right)^2 \ge 0.$$`,
        },
        {
          id: R`Jabarkan ruas kiri: $x - 2\sqrt{xy} + y \ge 0$. Tambahkan $2\sqrt{xy}$ pada kedua ruas lalu bagi dengan $2$:
$$x + y \ge 2\sqrt{xy} \;\Longrightarrow\; \frac{x + y}{2} \ge \sqrt{xy}.$$`,
          en: R`Expand the left-hand side: $x - 2\sqrt{xy} + y \ge 0$. Add $2\sqrt{xy}$ to both sides and divide by $2$:
$$x + y \ge 2\sqrt{xy} \;\Longrightarrow\; \frac{x + y}{2} \ge \sqrt{xy}.$$`,
        },
        {
          id: R`**Syarat kesamaan:** Setiap langkah di atas reversibel ($\iff$), sehingga $\frac{x+y}{2} = \sqrt{xy} \iff (\sqrt{x}-\sqrt{y})^2 = 0 \iff \sqrt{x} = \sqrt{y} \iff x = y$.`,
          en: R`**Equality condition:** Every step above is reversible ($\iff$), so $\frac{x+y}{2} = \sqrt{xy} \iff (\sqrt{x}-\sqrt{y})^2 = 0 \iff \sqrt{x} = \sqrt{y} \iff x = y$.`,
        },
      ],
      takeaway: {
        id: R`Kesalahan terbesar mahasiswa baru dalam membuktikan ketaksamaan adalah memulai dengan menulis kesimpulan lalu menurunkannya menjadi $0 \ge 0$ (*affirming the consequent*). Membedakan *scratchwork* (eksplorasi mundur) vs. *proof exposition* (deduksi maju) adalah keterampilan pedagogis krusial.`,
        en: R`The #1 freshman mistake in inequality proofs is starting with the conclusion and reducing it to $0 \ge 0$. Separating *scratchwork* (backward exploration) from *proof exposition* (forward deduction) is a vital mathematical habit.`,
      },
    },
  ],
  videos: [
    {
      id: 'vid-3-1',
      youtubeId: 'L3LMbpZIKhQ',
      title: 'Lec 1 | MIT 6.042J Mathematics for Computer Science (Introduction & Proofs)',
      channel: 'MIT OpenCourseWare',
      institution: 'MIT · Prof. Tom Leighton',
      duration: '44:09',
      style: 'MIT 6.042J Lecture',
      summary: {
        id: R`Kuliah pembuka legendaris MIT 6.042J tentang hakikat bukti matematis, aksioma, contoh penyangkal konjektur Euler ($a^4+b^4+c^4=d^4$), bukti kontradiksi $\sqrt{2}$, dan jebakan "bukti palsu" $1 = -1$.`,
        en: R`The legendary MIT 6.042J opening lecture on the nature of proof, axioms, Euler’s disproved conjecture ($a^4+b^4+c^4=d^4$), contradiction proof of $\sqrt{2}$, and bogus-proof diagnostics.`,
      },
      focusPoints: [
        {
          id: R`Mengapa pola yang benar untuk ribuan kasus tetap bisa salah (konjektur jumlah pangkat empat Euler).`,
          en: R`Why patterns holding for thousands of cases can still fail (Euler’s sum of powers conjecture).`,
        },
        {
          id: R`Anatomi bukti palsu (pembagian dengan nol / akar kuadrat negatif) untuk melatih ketelitian calon guru.`,
          en: R`Anatomy of bogus proofs (hidden division by zero / complex square roots) to sharpen teacher vigilance.`,
        },
      ],
    },
    {
      id: 'vid-3-2',
      youtubeId: '0YqZIHFmVzg',
      title: 'Proof by Contrapositive | Method & First Example',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '3:38',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Panduan ringkas dan jernih mengenai struktur pembuktian kontraposisi ($P \to Q$ via $\neg Q \to \neg P$) dengan contoh aljabar paritas bilangan bulat.`,
        en: R`A crisp guide to proof by contrapositive ($P \to Q$ via $\neg Q \to \neg P$) with a clean integer parity example.`,
      },
      focusPoints: [
        {
          id: R`Kapan strategi kontraposisi membuat bukti jauh lebih pendek daripada bukti langsung.`,
          en: R`Recognizing when contraposition dramatically simplifies a direct proof.`,
        },
        {
          id: R`Etika penulisan kalimat pembuka bukti formal yang eksplisit bagi pembaca.`,
          en: R`Signposting proof methods explicitly at the start of formal mathematical writing.`,
        },
      ],
    },
    {
      id: 'vid-3-3',
      youtubeId: 'huGWXh4l1M0',
      title: 'Proof by Contradiction | Method & First Example',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '8:59',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Membedah logika *reductio ad absurdum* dari pengandaian $\neg(\text{klaim})$ hingga memunculkan kontradiksi $R \land \neg R$, lengkap dengan bukti irasionalitas $\sqrt{2}$.`,
        en: R`Breaks down *reductio ad absurdum* from assuming the negation to deriving $R \land \neg R$, featuring the full irrationality proof of $\sqrt{2}$.`,
      },
      focusPoints: [
        {
          id: R`Perbedaan halus antara bukti kontraposisi dan bukti kontradiksi.`,
          en: R`Subtle structural differences between contraposition and contradiction.`,
        },
        {
          id: R`Peran asumsi bentuk pecahan paling sederhana $\gcd(p,q)=1$.`,
          en: R`The pivotal role of the lowest-terms assumption $\gcd(p,q)=1$.`,
        },
      ],
    },
    {
      id: 'vid-3-4',
      youtubeId: 'HeQX2HjkcNo',
      title: "Math's Fundamental Flaw",
      channel: 'Veritasium',
      institution: 'Dr. Derek Muller · Foundations Documentary',
      duration: '33:59',
      style: 'Foundations & Paradox',
      summary: {
        id: R`Dokumenter brilian tentang program aksiomatisasi David Hilbert, Paradoks Russell, hingga Teorema Ketidaklengkapan Kurt Gödel (1931) — memperlihatkan cakrawala dan batas sistem bukti formal.`,
        en: R`An acclaimed documentary tracing David Hilbert’s axiomatic program, Russell’s Paradox, and Kurt Gödel’s Incompleteness Theorems (1931) — revealing both the power and boundaries of formal proof systems.`,
      },
      focusPoints: [
        {
          id: R`Hubungan antara konsistensi, kelengkapan (*completeness*), dan desidabilitas (*decidability*).`,
          en: R`The interplay of consistency, completeness, and decidability in formal systems.`,
        },
        {
          id: R`Perspektif filosofis bagi calon pendidik matematika mengenai sifat kebenaran matematis.`,
          en: R`Philosophical perspective for future educators on the nature of mathematical truth.`,
        },
      ],
    },
  ],
  problems: [
    {
      id: 'prob-3-1',
      code: 'Prob 3.1',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Velleman §3.2 / ITB',
      prompt: {
        id: R`Buktikan dengan **kontraposisi** bahwa untuk setiap bilangan bulat $n \in \mathbb{Z}$, jika $3n + 2$ adalah bilangan ganjil, maka $n$ adalah bilangan ganjil.`,
        en: R`Prove by **contraposition** that for every integer $n \in \mathbb{Z}$, if $3n + 2$ is odd, then $n$ is odd.`,
      },
      hint: {
        id: R`Kontraposisinya berbunyi: "Jika $n$ genap, maka $3n + 2$ genap." Substitusikan $n = 2k$.`,
        en: R`The contrapositive states: "If $n$ is even, then $3n + 2$ is even." Substitute $n = 2k$.`,
      },
      solution: [
        {
          id: R`Kita buktikan kontraposisinya: asumsikan $n$ bukan ganjil, yakni $n$ bilangan genap.`,
          en: R`We prove the contrapositive: assume $n$ is not odd, so $n$ is even.`,
        },
        {
          id: R`Terdapat $k \in \mathbb{Z}$ sedemikian sehingga $n = 2k$. Maka:
$$3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k + 1).$$`,
          en: R`There exists $k \in \mathbb{Z}$ with $n = 2k$. Then:
$$3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k + 1).$$`,
        },
        {
          id: R`Karena $3k + 1 \in \mathbb{Z}$, maka $3n + 2$ adalah bilangan genap (tidak ganjil). Secara kontrapositif, pernyataan semula terbukti.`,
          en: R`Since $3k + 1 \in \mathbb{Z}$, $3n + 2$ is even (not odd). By contraposition, the original implication holds.`,
        },
      ],
    },
    {
      id: 'prob-3-2',
      code: 'Prob 3.2',
      difficulty: 'Honors',
      category: 'Proof & Rigor',
      source: 'Hammack Ch. 6 / UI Dasar Matematika',
      prompt: {
        id: R`Buktikan dengan **kontradiksi** bahwa $\log_2 3$ adalah bilangan irasional ($\log_2 3 \notin \mathbb{Q}$).`,
        en: R`Prove by **contradiction** that $\log_2 3$ is irrational ($\log_2 3 \notin \mathbb{Q}$).`,
      },
      hint: {
        id: R`Andaikan $\log_2 3 = \frac{p}{q}$ dengan $p, q \in \mathbb{N}$ (mengapa keduanya positif?), lalu eksponensiasikan kedua ruas menjadi $2^p = 3^q$ dan periksa paritasnya!`,
        en: R`Assume $\log_2 3 = \frac{p}{q}$ with $p, q \in \mathbb{N}$ (why positive?), rewrite as $2^p = 3^q$, and compare parity!`,
      },
      solution: [
        {
          id: R`Andaikan $\log_2 3 \in \mathbb{Q}$. Karena $3 > 1$, jelas $\log_2 3 > 0$, sehingga kita dapat menulis $\log_2 3 = \frac{p}{q}$ untuk suatu bilangan asli positif $p, q \in \mathbb{N}$ ($p, q \ge 1$).`,
          en: R`Suppose $\log_2 3 \in \mathbb{Q}$. Since $3 > 1$, $\log_2 3 > 0$, so we may write $\log_2 3 = \frac{p}{q}$ with positive integers $p, q \in \mathbb{N}$.`,
        },
        {
          id: R`Dari definisi logaritma, $2^{p/q} = 3$. Pangkatkan kedua ruas dengan $q$:
$$2^p = 3^q.$$`,
          en: R`By the definition of logarithm, $2^{p/q} = 3$. Raising both sides to the $q$-th power gives:
$$2^p = 3^q.$$`,
        },
        {
          id: R`Karena $p \ge 1$, ruas kiri $2^p$ adalah bilangan **genap**. Namun hasil kali bilangan ganjil $3^q$ selalu **ganjil**. Sebuah bilangan bulat tidak mungkin sekaligus genap dan ganjil — kontradiksi! Maka $\log_2 3$ irasional.`,
          en: R`Since $p \ge 1$, the left-hand side $2^p$ is **even**, while the product of odd numbers $3^q$ is **odd**. An integer cannot be simultaneously even and odd — contradiction! Hence $\log_2 3$ is irrational.`,
        },
      ],
    },
    {
      id: 'prob-3-3',
      code: 'Prob 3.3',
      difficulty: 'Honors',
      category: 'Conceptual & MER',
      source: 'MIT 6.042J / Bogus Proof Analysis (PCK)',
      prompt: {
        id: R`Temukan **tepat di langkah mana** argumen palsu berikut melanggar aturan deduksi formal, dan jelaskan bagaimana Anda akan memanfaatkannya untuk melatih ketelitian aljabar mahasiswa:
1. Misalkan $a = b$ (dengan $a, b \neq 0$).
2. Kalikan $a$: $a^2 = ab$.
3. Kurangi $b^2$: $a^2 - b^2 = ab - b^2$.
4. Faktorkan: $(a - b)(a + b) = b(a - b)$.
5. Bagi dengan $(a - b)$: $a + b = b$.
6. Substitusikan $a = b$: $2b = b \implies 2 = 1$.`,
        en: R`Pinpoint the **exact step** where the following bogus proof breaks formal deduction, and explain how you would use it pedagogically to sharpen algebraic precision:
1. Let $a = b$ (with $a, b \neq 0$).
2. Multiply by $a$: $a^2 = ab$.
3. Subtract $b^2$: $a^2 - b^2 = ab - b^2$.
4. Factor: $(a - b)(a + b) = b(a - b)$.
5. Divide by $(a - b)$: $a + b = b$.
6. Substitute $a = b$: $2b = b \implies 2 = 1$.`,
      },
      hint: {
        id: R`Ingat bahwa sifat pembatalan perkalian ($cx = cy \implies x = y$) mensyaratkan syarat tersembunyi $c \neq 0$.`,
        en: R`Recall that multiplicative cancellation ($cx = cy \implies x = y$) carries the hidden precondition $c \neq 0$.`,
      },
      solution: [
        {
          id: R`**Letak Kesalahan:** **Langkah 5**. Karena asumsi Langkah 1 adalah $a = b$, maka faktor $(a - b) = 0$. Hukum pembatalan di medan $\mathbb{R}$ hanya berlaku untuk faktor tak nol; membagi dengan $a - b$ adalah pembagian dengan nol yang tersamar dalam huruf aljabar.`,
          en: R`**Location of Fallacy:** **Step 5**. By Step 1 ($a = b$), the factor $(a - b)$ equals $0$. Multiplicative cancellation in $\mathbb{R}$ strictly requires a nonzero factor; dividing by $(a - b)$ is disguised division by zero.`,
        },
        {
          id: R`**Pemanfaatan Pedagogis (PCK):** Di kelas, jangan langsung memberi tahu di mana kesalahannya. Minta siswa menguji setiap transisi langkah dengan angka konkret $a = b = 3$: mereka akan melihat langkah 4 menjadi $0 \cdot 6 = 3 \cdot 0$ (benar), lalu langkah 5 melompat menjadi $6 = 3$ (salah) — menanamkan kebiasaan memeriksa **syarat batas domain** sebelum membagi variabel!`,
          en: R`**Pedagogical Value (PCK):** In class, refrain from pointing immediately to Step 5. Ask students to evaluate each line at $a = b = 3$: Step 4 reads $0 \cdot 6 = 3 \cdot 0$ (true), while Step 5 leaps to $6 = 3$ (false) — instilling the habit of checking **nonzero domain conditions** before cancelling any algebraic factor!`,
        },
      ],
    },
    {
      id: 'prob-3-4',
      code: 'Prob 3.4',
      difficulty: 'Challenge',
      category: 'Proof & Rigor',
      source: 'Cambridge IA Numbers & Sets',
      prompt: {
        id: R`Buktikan modifikasi Teorema Euclid bahwa terdapat **tak berhingga banyaknya bilangan prima** yang berbentuk $4k + 3$ (yakni kongruen dengan $3$ modulo $4$: $3, 7, 11, 19, 23, \dots$).`,
        en: R`Prove Euclid’s modular refinement: there exist **infinitely many prime numbers** of the form $4k + 3$ (congruent to $3$ modulo $4$: $3, 7, 11, 19, 23, \dots$).`,
      },
      hint: {
        id: R`Andaikan hanya ada berhingga prima berbentuk $4k+3$, yakni $p_1, \dots, p_n$. Konstruksikan $N = 4(p_1 p_2 \cdots p_n) - 1$ (atau $4 p_1 \cdots p_n + 3$ tanpa $3$) dan perhatikan bahwa hasil kali bilangan-bilangan berbentuk $4m+1$ selalu tetap berbentuk $4m+1$!`,
        en: R`Assume finitely many primes $p_1, \dots, p_n$ of form $4k+3$. Construct $N = 4(p_1 p_2 \cdots p_n) - 1$ and observe that any product of primes of the form $4m+1$ remains of the form $4m+1$!`,
      },
      solution: [
        {
          id: R`Andaikan hanya ada berhingga prima berbentuk $4k+3$, sebutlah $p_1, p_2, \dots, p_n$ (termasuk $3$). Konstruksikan $N = 4(p_1 p_2 \cdots p_n) - 1 \ge 11$.`,
          en: R`Suppose finitely many primes of form $4k+3$ exist, say $p_1, p_2, \dots, p_n$ (including $3$). Form $N = 4(p_1 p_2 \cdots p_n) - 1 \ge 11$.`,
        },
        {
          id: R`Perhatikan bahwa $N = 4(p_1\cdots p_n - 1) + 3$ adalah bilangan ganjil berbentuk $4m + 3$. Setiap faktor prima $q$ dari $N$ pasti ganjil, sehingga berbentuk $4j + 1$ atau $4j + 3$.`,
          en: R`Note that $N = 4(p_1\cdots p_n - 1) + 3$ is odd and congruent to $3 \pmod 4$. Every prime factor $q$ of $N$ is odd, hence either $4j + 1$ or $4j + 3$.`,
        },
        {
          id: R`Jika *semua* faktor prima $N$ berbentuk $4j + 1$, maka hasil kalinya juga berbentuk $(4a+1)(4b+1) = 4(4ab+a+b)+1 \equiv 1 \pmod 4$, mustahil karena $N \equiv 3 \pmod 4$. Maka $N$ wajib memiliki minimal satu faktor prima $q \equiv 3 \pmod 4$.`,
          en: R`If *all* prime factors of $N$ were $\equiv 1 \pmod 4$, their product would satisfy $(4a+1)(4b+1) \equiv 1 \pmod 4$, contradicting $N \equiv 3 \pmod 4$. Hence $N$ has at least one prime divisor $q \equiv 3 \pmod 4$.`,
        },
        {
          id: R`Namun $q$ tidak mungkin sama dengan salah satu $p_i$, sebab jika $p_i \mid N$ dan $p_i \mid 4(p_1\cdots p_n)$, maka $p_i \mid 1$, mustahil. Kontradiksi! Jadi ada tak hingga prima berbentuk $4k+3$.`,
          en: R`Yet $q$ cannot equal any $p_i$, because $p_i \mid N$ and $p_i \mid 4(p_1\cdots p_n)$ would force $p_i \mid 1$, impossible. Contradiction! Thus infinitely many primes of form $4k+3$ exist.`,
        },
      ],
    },
  ],
};
