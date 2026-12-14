import { CourseSection } from '../../types/course';

const R = String.raw;

export const section04: CourseSection = {
  id: 'sec-04-induction',
  number: '04',
  roman: 'IV',
  unitTag: {
    id: 'Unit IV · Induksi Matematis & Prinsip Terurut Baik',
    en: 'Unit IV · Mathematical Induction & Well-Ordering',
  },
  title: {
    id: 'Induksi Matematis, Induksi Kuat & Prinsip Terurut Baik',
    en: 'Mathematical Induction, Strong Induction & Well-Ordering',
  },
  subtitle: {
    id: 'Ekuivalensi aksiomatik antara Prinsip Induksi Biasa, Induksi Kuat, dan Prinsip Terurut Baik (*Well-Ordering Principle*), invarian rekursif, Teorema Dasar Aritmetika, serta bedah paradoks "semua kuda berwarna sama".',
    en: 'Axiomatic equivalence of Weak Induction, Strong Induction, and the Well-Ordering Principle (WOP), recursive invariants, Fundamental Theorem of Arithmetic, and dissecting the "all horses are the same color" fallacy.',
  },
  estimatedMinutes: 45,
  weeksLabel: {
    id: 'Minggu 9–10 · Induksi & Rekursi',
    en: 'Weeks 9–10 · Induction & Recursion',
  },
  references: [
    'MIT 6.042J · Lectures 2 & 3 (Induction)',
    'ITB / UI Dasar Matematika · Bab 4',
    'Velleman · How to Prove It Ch. 6',
    'Pólya · Induction & Analogy in Mathematics',
  ],
  objectives: [
    {
      id: R`Membuktikan identitas deret, ketaksamaan, keterbagian, dan sifat kombinatorial melalui **Induksi Matematis Biasa** dan **Induksi Kuat** (*Strong Induction*).`,
      en: R`Prove summation identities, inequalities, divisibility properties, and combinatorial bounds via **Weak Induction** and **Strong Induction**.`,
    },
    {
      id: R`Membuktikan ekuivalensi logis antara **Prinsip Terurut Baik (WOP)**, **Induksi Biasa**, dan **Induksi Kuat** pada himpunan bilangan asli $\mathbb{N}$.`,
      en: R`Establish the logical equivalence among the **Well-Ordering Principle (WOP)**, **Weak Induction**, and **Strong Induction** on $\mathbb{N}$.`,
    },
    {
      id: R`Menerapkan Induksi Kuat untuk membuktikan eksistensi faktorisasi prima setiap bilangan bulat $n \ge 2$ dan batas pertumbuhan barisan rekursif (Fibonacci).`,
      en: R`Apply Strong Induction to prove prime factorization existence for every integer $n \ge 2$ and growth bounds for recursive sequences (Fibonacci).`,
    },
    {
      id: R`Mendiagnosis kekeliruan konseptual siswa tentang hipotesis induksi (*"bukankah kita mengasumsikan apa yang mau dibuktikan?"*) dan jebakan langkah basis pada paradoks kuda Pólya.`,
      en: R`Diagnose the classic student objection to the inductive hypothesis (*"aren't we assuming what we want to prove?"*) and base-step breaks in Pólya’s horse paradox.`,
    },
  ],
  overview: [
    {
      id: R`Bagaimana manusia yang berhingga mampu membuktikan secara pasti **tak berhingga banyaknya** pernyataan $P(1), P(2), P(3), \dots$ sekaligus? Jawabannya adalah salah satu permata teragung dalam logika bilangan: **Prinsip Induksi Matematis**, yang merupakan bagian integral dari Aksioma Peano untuk bilangan asli $\mathbb{N}$.`,
      en: R`How can finite human reason establish **infinitely many** statements $P(1), P(2), P(3), \dots$ with absolute certainty? The answer is one of the crown jewels of arithmetic logic: the **Principle of Mathematical Induction**, embedded directly inside the Peano Axioms of $\mathbb{N}$.`,
    },
    {
      id: R`Di kuliah standar universitas riset seperti **MIT 6.042J (Lectures 2–3)** dan **ITB/UI**, induksi bukan sekadar rumus mekanis untuk membuktikan $\sum k = \frac{n(n+1)}{2}$. Kita mempelajari mengapa induksi biasa, induksi kuat, dan **Prinsip Terurut Baik (WOP)** sesungguhnya tiga wajah dari satu aksioma yang sama — sekaligus melatih calon pendidik matematika mengatasi hambatan kognitif paling terkenal di ruang kelas: tuduhan *"penalaran melingkar (circular reasoning)"* pada hipotesis induksi.`,
      en: R`In research-university courses such as **MIT 6.042J (Lectures 2–3)** and **ITB/UI**, induction is far more than a mechanical recipe for $\sum k = \frac{n(n+1)}{2}$. We uncover why weak induction, strong induction, and the **Well-Ordering Principle (WOP)** are three equivalent faces of one axiom — while equipping future teachers to resolve the most famous student objection in proof classrooms: *"isn’t the inductive hypothesis circular reasoning?"*`,
    },
  ],
  statements: [
    {
      id: 'stmt-4-1-wop',
      kind: 'axiom',
      code: 'Ax 4.1',
      title: {
        id: 'Prinsip Terurut Baik (*Well-Ordering Principle* — WOP)',
        en: 'The Well-Ordering Principle (WOP)',
      },
      statement: {
        id: R`Setiap himpunan bagian **tak kosong** $S \subseteq \mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$ memiliki **elemen terkecil** (*least element*), yakni terdapat $m \in S$ sedemikian sehingga $m \le s$ untuk semua $s \in S$.`,
        en: R`Every **nonempty** subset $S \subseteq \mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$ contains a **least element**: there exists $m \in S$ such that $m \le s$ for all $s \in S$.`,
      },
      intuition: {
        id: R`Sifat ini sangat khas untuk $\mathbb{N}_0$ dan **gagal** pada $\mathbb{Z}$ (himpunan bulat negatif tak punya elemen terkecil) maupun pada interval real $(0, 1)$ (tidak ada bilangan real positif terkecil). Untuk membuktikan $\forall n \in \mathbb{N}_0,\, P(n)$ dengan WOP, cukup andaikan himpunan penyangkal $C = \{n \in \mathbb{N}_0 \mid \neg P(n)\}$ tak kosong, ambil **penyangkal terkecil** $m = \min C$, lalu turunkan kontradiksi!`,
        en: R`This property is unique to $\mathbb{N}_0$ and **fails** in $\mathbb{Z}$ (no least integer) and in $(0, 1) \subset \mathbb{R}$ (no smallest positive real). To prove $\forall n \in \mathbb{N}_0,\, P(n)$ by WOP, suppose the counterexample set $C = \{n \mid \neg P(n)\}$ is nonempty, pick the **minimal counterexample** $m = \min C$, and derive a contradiction!`,
      },
      tags: ['Well-Ordering Principle', 'WOP', 'minimal counterexample', 'terurut baik'],
    },
    {
      id: 'stmt-4-2-equivalence',
      kind: 'theorem',
      code: 'Thm 4.2',
      title: {
        id: 'Teorema Ekuivalensi: WOP $\\iff$ Induksi Biasa $\\iff$ Induksi Kuat',
        en: 'Equivalence Theorem: WOP $\\iff$ Weak Induction $\\iff$ Strong Induction',
      },
      statement: {
        id: R`Untuk sebarang predikat $P(n)$ pada $\mathbb{N}_0$, tiga prinsip pembuktian berikut **ekuivalen secara logis**:
1. **Prinsip Terurut Baik (WOP):** Setiap $S \subseteq \mathbb{N}_0$ tak kosong memiliki elemen minimum.
2. **Induksi Biasa (*Weak Induction*):** $\big[P(0) \land \forall k \ge 0,\,(P(k) \to P(k+1))\big] \implies \forall n \in \mathbb{N}_0,\, P(n)$.
3. **Induksi Kuat (*Strong Induction*):** $\big[P(0) \land \forall k \ge 0,\,((\forall j \le k,\, P(j)) \to P(k+1))\big] \implies \forall n \in \mathbb{N}_0,\, P(n)$.`,
        en: R`For any predicate $P(n)$ on $\mathbb{N}_0$, the following three proof principles are **logically equivalent**:
1. **Well-Ordering Principle (WOP):** Every nonempty $S \subseteq \mathbb{N}_0$ has a minimum element.
2. **Weak Induction:** $\big[P(0) \land \forall k \ge 0,\,(P(k) \to P(k+1))\big] \implies \forall n \in \mathbb{N}_0,\, P(n)$.
3. **Strong Induction:** $\big[P(0) \land \forall k \ge 0,\,((\forall j \le k,\, P(j)) \to P(k+1))\big] \implies \forall n \in \mathbb{N}_0,\, P(n)$.`,
      },
      proof: [
        {
          id: R`**(WOP $\Rightarrow$ Induksi Kuat):** Misalkan $P(0)$ benar dan $\forall k \ge 0,\,((\forall j \le k,\, P(j)) \to P(k+1))$. Andaikan demi kontradiksi himpunan penyangkal $C = \{n \in \mathbb{N}_0 \mid \neg P(n)\}$ tak kosong. Dengan WOP, $C$ memiliki elemen terkecil $m = \min C$.`,
          en: R`**(WOP $\Rightarrow$ Strong Induction):** Assume $P(0)$ holds and $\forall k \ge 0,\,((\forall j \le k,\, P(j)) \to P(k+1))$. Suppose for contradiction the counterexample set $C = \{n \in \mathbb{N}_0 \mid \neg P(n)\}$ is nonempty. By WOP, $C$ has a least element $m = \min C$.`,
        },
        {
          id: R`Karena $P(0)$ benar, pasti $m \ge 1$, sehingga $k = m - 1 \ge 0$. Karena $m$ adalah elemen *terkecil* yang salah, seluruh $j \le m - 1$ bernilai benar: $\forall j \le k,\, P(j)$. Maka langkah induksi kuat langsung memaksa $P(k+1) = P(m)$ benar, bertentangan dengan $m \in C$! Jadi $C = \emptyset$.`,
          en: R`Since $P(0)$ is true, $m \ge 1$, so $k = m - 1 \ge 0$. By minimality of $m$, every $j \le m - 1$ satisfies $P(j)$. The strong inductive step immediately forces $P(k+1) = P(m)$ to hold, contradicting $m \in C$! Thus $C = \emptyset$.`,
        },
        {
          id: R`**(Induksi Kuat $\Rightarrow$ Induksi Biasa):** Jika $P(k) \to P(k+1)$ benar, maka $(\forall j \le k,\, P(j)) \to P(k+1)$ jelas juga benar (karena premisnya lebih kuat). **(Induksi Biasa $\Rightarrow$ WOP):** Buktikan kontraposisinya dengan mendefinisikan $Q(n) \equiv$ "tidak ada elemen $S$ yang $\le n$" bila $S$ tak punya elemen minimum; induksi biasa memaksa $S = \emptyset$.`,
          en: R`**(Strong $\Rightarrow$ Weak):** If $P(k) \to P(k+1)$ holds, then $(\forall j \le k,\, P(j)) \to P(k+1)$ automatically holds (stronger hypothesis). **(Weak $\Rightarrow$ WOP):** Prove the contrapositive using $Q(n) \equiv$ "no element of $S$ is $\le n$" whenever $S$ has no least element; weak induction forces $S = \emptyset$.`,
        },
      ],
      tags: ['induction', 'strong induction', 'WOP', 'equivalence', 'induksi kuat'],
    },
    {
      id: 'stmt-4-3-fta-existence',
      kind: 'theorem',
      code: 'Thm 4.3',
      title: {
        id: 'Eksistensi Faktorisasi Prima via Induksi Kuat',
        en: 'Existence of Prime Factorization via Strong Induction',
      },
      statement: {
        id: R`Setiap bilangan bulat $n \ge 2$ dapat dinyatakan sebagai suatu bilangan prima atau hasil kali berhingga dari bilangan-bilangan prima.`,
        en: R`Every integer $n \ge 2$ is either prime or expressible as a finite product of prime numbers.`,
      },
      proof: [
        {
          id: R`**Basis ($n = 2$):** Bilangan $2$ adalah bilangan prima, sehingga klaim $P(2)$ benar.`,
          en: R`**Base Case ($n = 2$):** The integer $2$ is prime, so $P(2)$ holds.`,
        },
        {
          id: R`**Langkah Induksi Kuat:** Ambil $k \ge 2$ dan asumsikan $P(j)$ benar untuk **semua** $j$ dengan $2 \le j \le k$. Tinjau bilangan $k + 1$. Jika $k + 1$ prima, selesai. Jika $k + 1$ komposit, maka terdapat faktor $a, b \in \mathbb{Z}$ dengan $2 \le a, b \le k$ sedemikian sehingga $k + 1 = a \cdot b$.`,
          en: R`**Strong Inductive Step:** Let $k \ge 2$ and assume $P(j)$ holds for **all** $2 \le j \le k$. Consider $k + 1$. If $k + 1$ is prime, we are done. Otherwise $k + 1$ is composite, so $k + 1 = a \cdot b$ for integers $2 \le a, b \le k$.`,
        },
        {
          id: R`Karena kedua faktor $a$ dan $b$ berada di dalam rentang $[2, k]$, hipotesis induksi kuat berlaku untuk keduanya: baik $a$ maupun $b$ adalah hasil kali prima. Akibatnya $k + 1 = a \cdot b$ juga merupakan hasil kali prima. Perhatikan bahwa **induksi biasa tidak cukup** di sini karena $a, b$ belum tentu sama dengan $k$!`,
          en: R`Since both $a$ and $b$ lie in $[2, k]$, the strong inductive hypothesis applies to both: each is a product of primes, hence so is $k + 1 = a \cdot b$. Notice why **weak induction fails** here: the divisors $a, b$ are strictly smaller than $k$, not equal to $k$!`,
        },
      ],
      tags: ['prime factorization', 'strong induction', 'Fundamental Theorem of Arithmetic'],
    },
    {
      id: 'stmt-4-4-strengthening',
      kind: 'principle',
      code: 'Prin 4.4',
      title: {
        id: 'Prinsip Penguatan Hipotesis Induksi (*Induction Loading*)',
        en: 'Strengthening the Inductive Hypothesis (*Induction Loading*)',
      },
      statement: {
        id: R`Terkadang suatu pernyataan lemah $P(n)$ **mustahil** dibuktikan langsung dengan induksi, padahal pernyataan yang **lebih kuat** $Q(n)$ ($Q(n) \implies P(n)$) justru sangat mudah dibuktikan! Alasannya: dalam langkah induksi $Q(k) \to Q(k+1)$, memperkuat pernyataan sekaligus **memperkuat amunisi hipotesis** $Q(k)$ yang boleh kita pakai.`,
        en: R`Paradoxically, a weaker claim $P(n)$ can be **impossible** to prove directly by induction, whereas a **stronger** claim $Q(n)$ ($Q(n) \implies P(n)$) proves effortlessly! Why? In the step $Q(k) \to Q(k+1)$, strengthening the goal simultaneously **strengthens the inductive hypothesis** $Q(k)$ at your disposal.`,
      },
      intuition: {
        id: R`Contoh klasik MIT 6.042J: Cobalah membuktikan $\sum_{i=1}^n \frac{1}{i^2} < 2$ dengan induksi langsung — Anda akan buntu karena $< 2$ ditambah $\frac{1}{(k+1)^2}$ melampaui $2$! Namun jika Anda memperkuat klaim menjadi $\sum_{i=1}^n \frac{1}{i^2} \le 2 - \frac{1}{n}$, langkah induksi mengalir mulus dalam dua baris!`,
        en: R`Classic MIT 6.042J example: trying to prove $\sum_{i=1}^n \frac{1}{i^2} < 2$ directly stalls because adding $\frac{1}{(k+1)^2}$ to $< 2$ overshoots $2$! Yet strengthening the claim to $\sum_{i=1}^n \frac{1}{i^2} \le 2 - \frac{1}{n}$ makes the inductive step glide through in two lines!`,
      },
      tags: ['induction loading', 'strengthening hypothesis', 'MIT 6.042J', 'Pólya'],
    },
    {
      id: 'stmt-4-5-horses-misconception',
      kind: 'misconception',
      code: 'MER 4.5',
      title: {
        id: 'Dua Jebakan Klasik Induksi: "Penalaran Melingkar" & Paradoks Kuda Pólya',
        en: 'Two Classic Induction Pitfalls: "Circularity" & Pólya’s Horse Paradox',
      },
      statement: {
        id: R`**1. Kebingungan Penalaran Melingkar:** Banyak mahasiswa baru protes: *"Di langkah induksi kita mengasumsikan $P(k)$ benar — bukankah kita mengasumsikan apa yang ingin dibuktikan?"* **Klarifikasi Logis:** Kita **tidak** mengasumsikan $\forall n, P(n)$! Kita hanya membuktikan **implikasi** $P(k) \to P(k+1)$ untuk satu indeks $k$ sebarang — sebuah mesin domino yang meneruskan kebenaran satu langkah ke depan.
**2. Paradoks Semua Kuda Berwarna Sama (Pólya):** Klaim $P(n)$: *"Setiap himpunan $n$ ekor kuda memiliki warna sama."* Basis $n=1$ benar. Pada langkah $k \to k+1$, hapus kuda pertama (tersisa $k$ kuda sewarna) dan hapus kuda terakhir (tersisa $k$ kuda sewarna); karena keduanya "beririsan", semua $k+1$ kuda sewarna! **Di mana letak kerusakannya?** Transisi $k = 1 \to k + 1 = 2$ **gagal** karena dua himpunan $\{H_1\}$ dan $\{H_2\}$ **tidak beririsan** ($k - 1 = 0$ kuda di tengah)!`,
        en: R`**1. The "Circular Reasoning" Objection:** Freshmen routinely protest: *"In the inductive step we assume $P(k)$ — aren’t we assuming what we’re trying to prove?"* **Logical Resolution:** We **never** assume $\forall n, P(n)$! We only establish the **conditional bridge** $P(k) \to P(k+1)$ for an arbitrary single $k$ — a domino engine propagating truth one step forward.
**2. Pólya’s "All Horses Are the Same Color" Paradox:** Claim $P(n)$: *"Any set of $n$ horses shares one color."* Base $n=1$ holds. For $k \to k+1$, remove the first horse ($k$ same-colored) and remove the last horse ($k$ same-colored); since the subsets "overlap," all $k+1$ match! **Where does it break?** The transition $k = 1 \to k + 1 = 2$ **collapses** because $\{H_1\}$ and $\{H_2\}$ have **empty overlap** ($k - 1 = 0$ shared horses)!`,
      },
      pedagogicalTip: {
        id: R`**Catatan Didaktik (PCK):** Paradoks kuda Pólya adalah alat bantu pedagogis terbaik untuk menyadarkan siswa bahwa langkah induksi $P(k) \to P(k+1)$ harus berlaku **tanpa celah** mulai tepat dari indeks basis $k = n_0$ — cukup satu celah ($1 \to 2$) runtuh, seluruh rantai domino berhenti!`,
        en: R`**Didactical Note (PCK):** Pólya’s horse paradox is the single sharpest classroom demo showing that the inductive bridge $P(k) \to P(k+1)$ must hold **without a single gap** starting right at the base index $k = n_0$ — break just one link ($1 \to 2$) and the entire domino chain halts!`,
      },
      tags: ['horse paradox', 'Pólya', 'circular reasoning', 'MER', 'misconception', 'domino'],
    },
  ],
  workedExamples: [
    {
      id: 'ex-4-1',
      code: 'Ex 4.1',
      title: {
        id: 'Penguatan Hipotesis Induksi pada Deret Kuadrat Kebalikan $\\sum \\frac{1}{i^2}$',
        en: 'Strengthening the Inductive Hypothesis for $\\sum_{i=1}^n \\frac{1}{i^2} < 2$',
      },
      problem: {
        id: R`Buktikan dengan induksi matematis bahwa untuk setiap bilangan asli $n \ge 1$:
$$\sum_{i=1}^{n} \frac{1}{i^2} \;\le\; 2 - \frac{1}{n},$$
dan simpulkan bahwa deret parsial tersebut selalu kurang dari $2$.`,
        en: R`Prove by mathematical induction that for every positive integer $n \ge 1$:
$$\sum_{i=1}^{n} \frac{1}{i^2} \;\le\; 2 - \frac{1}{n},$$
and deduce that every partial sum is strictly less than $2$.`,
      },
      strategy: {
        id: R`Buktikan pernyataan yang diperkuat $Q(n): \sum_{i=1}^{n} \frac{1}{i^2} \le 2 - \frac{1}{n}$. Di langkah induksi, manfaatkan ketaksamaan sederhana $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$.`,
        en: R`Prove the strengthened bound $Q(n): \sum_{i=1}^{n} \frac{1}{i^2} \le 2 - \frac{1}{n}$. In the inductive step, apply the clean telescopic bound $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$.`,
      },
      steps: [
        {
          id: R`**Basis ($n = 1$):** Ruas kiri $= \frac{1}{1^2} = 1$, dan ruas kanan $= 2 - \frac{1}{1} = 1$. Karena $1 \le 1$, basis $Q(1)$ benar.`,
          en: R`**Base Case ($n = 1$):** Left side $= 1$, right side $= 2 - 1 = 1$. Since $1 \le 1$, $Q(1)$ holds.`,
        },
        {
          id: R`**Hipotesis Induksi:** Misalkan $Q(k)$ benar untuk suatu $k \ge 1$: $\sum_{i=1}^{k} \frac{1}{i^2} \le 2 - \frac{1}{k}$.`,
          en: R`**Inductive Hypothesis:** Assume $Q(k)$ holds for some $k \ge 1$: $\sum_{i=1}^{k} \frac{1}{i^2} \le 2 - \frac{1}{k}$.`,
        },
        {
          id: R`**Langkah Induksi ($k \to k+1$):**
$$\sum_{i=1}^{k+1} \frac{1}{i^2} = \left(\sum_{i=1}^{k} \frac{1}{i^2}\right) + \frac{1}{(k+1)^2} \le 2 - \frac{1}{k} + \frac{1}{(k+1)^2}.$$
Karena $(k+1)^2 > k(k+1)$, maka $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, sehingga:
$$\sum_{i=1}^{k+1} \frac{1}{i^2} < 2 - \frac{1}{k} + \left(\frac{1}{k} - \frac{1}{k+1}\right) = 2 - \frac{1}{k+1}.$$
Jadi $Q(k+1)$ benar. Dengan induksi, $\sum_{i=1}^{n}\frac{1}{i^2} \le 2 - \frac{1}{n} < 2$ untuk semua $n \ge 1$.`,
          en: R`**Inductive Step ($k \to k+1$):**
$$\sum_{i=1}^{k+1} \frac{1}{i^2} = \left(\sum_{i=1}^{k} \frac{1}{i^2}\right) + \frac{1}{(k+1)^2} \le 2 - \frac{1}{k} + \frac{1}{(k+1)^2}.$$
Since $(k+1)^2 > k(k+1)$, we have $\frac{1}{(k+1)^2} < \frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, yielding:
$$\sum_{i=1}^{k+1} \frac{1}{i^2} < 2 - \frac{1}{k} + \left(\frac{1}{k} - \frac{1}{k+1}\right) = 2 - \frac{1}{k+1}.$$
Thus $Q(k+1)$ holds. By induction, $\sum_{i=1}^{n}\frac{1}{i^2} \le 2 - \frac{1}{n} < 2$ for all $n \ge 1$.`,
        },
      ],
      takeaway: {
        id: R`Fakta tambahan yang memukau mahasiswa: nilai eksak deret tak hingganya adalah Masalah Basel Euler $\sum_{i=1}^{\infty} \frac{1}{i^2} = \frac{\pi^2}{6} \approx 1.6449 < 2$, dan bukti induksi 5 baris ini membuktikan keterbatasannya tanpa kalkulus!`,
        en: R`Bonus insight that delights students: Euler’s Basel Problem yields $\sum_{i=1}^{\infty} \frac{1}{i^2} = \frac{\pi^2}{6} \approx 1.6449 < 2$, and this 5-line induction proves boundedness without calculus!`,
      },
    },
    {
      id: 'ex-4-2',
      code: 'Ex 4.2',
      title: {
        id: 'Masalah Perangko (Frobenius Coin Problem) dengan Induksi Kuat & Multi-Basis',
        en: 'The Postage Stamp Problem via Strong Induction with Multiple Base Cases',
      },
      problem: {
        id: R`Buktikan menggunakan **Induksi Kuat** bahwa setiap nilai ongkos kirim bulat $n \ge 12$ rupiah dapat dibayar persis menggunakan perangko pecahan $4$ rupiah dan $5$ rupiah saja (yakni $\forall n \ge 12,\;\exists a, b \in \mathbb{N}_0,\, n = 4a + 5b$).`,
        en: R`Prove via **Strong Induction** that every integer postage $n \ge 12$ can be formed using only $4$-cent and $5$-cent stamps (i.e., $\forall n \ge 12,\;\exists a, b \in \mathbb{N}_0,\, n = 4a + 5b$).`,
      },
      strategy: {
        id: R`Karena penambahan satu perangko $4$ melompat $4$ satuan ($k-3 \mapsto k+1$), kita memerlukan **4 kasus basis berurutan** ($n = 12, 13, 14, 15$) agar hipotesis induksi kuat $P(k-3)$ selalu berada dalam rentang valid $\ge 12$!`,
        en: R`Because adding one $4$-cent stamp jumps $4$ units ($k-3 \mapsto k+1$), verify **4 consecutive base cases** ($n = 12, 13, 14, 15$) so the strong inductive lookback $P(k-3)$ always stays $\ge 12$!`,
      },
      steps: [
        {
          id: R`**Empat Basis Berurutan:**
- $n = 12 = 4(3) + 5(0)$,
- $n = 13 = 4(2) + 5(1)$,
- $n = 14 = 4(1) + 5(2)$,
- $n = 15 = 4(0) + 5(3)$.`,
          en: R`**Four Consecutive Base Cases:**
- $n = 12 = 4(3) + 5(0)$,
- $n = 13 = 4(2) + 5(1)$,
- $n = 14 = 4(1) + 5(2)$,
- $n = 15 = 4(0) + 5(3)$.`,
        },
        {
          id: R`**Langkah Induksi Kuat:** Ambil $k \ge 15$ dan asumsikan $P(j)$ benar untuk semua $12 \le j \le k$. Tinjau $k + 1 \ge 16$.`,
          en: R`**Strong Inductive Step:** Let $k \ge 15$ and assume $P(j)$ holds for every $12 \le j \le k$. Consider $k + 1 \ge 16$.`,
        },
        {
          id: R`Perhatikan bahwa $j = (k + 1) - 4 = k - 3$ memenuhi $12 \le k - 3 \le k$. Berdasarkan hipotesis induksi kuat, terdapat $a, b \in \mathbb{N}_0$ sehingga $k - 3 = 4a + 5b$. Tambahkan satu perangko $4$:
$$k + 1 = (k - 3) + 4 = 4(a + 1) + 5b.$$
Jadi $P(k+1)$ benar, dan menurut Induksi Kuat klaim berlaku untuk semua $n \ge 12$.`,
          en: R`Observe that $j = (k + 1) - 4 = k - 3$ satisfies $12 \le k - 3 \le k$. By the strong inductive hypothesis, $k - 3 = 4a + 5b$ for some $a, b \in \mathbb{N}_0$. Adding one $4$-cent stamp yields:
$$k + 1 = (k - 3) + 4 = 4(a + 1) + 5b.$$
Hence $P(k+1)$ holds, completing the Strong Induction for all $n \ge 12$.`,
        },
      ],
      takeaway: {
        id: R`Mengapa $11$ tidak mungkin dibentuk? Ini adalah bilangan Frobenius $g(4, 5) = 4 \cdot 5 - 4 - 5 = 11$! Soal perangko melatih mahasiswa menentukan *berapa banyak kasus basis* yang benar-benar diperlukan oleh langkah induksi.`,
        en: R`Why is $11$ unreachable? It is the exact Frobenius number $g(4, 5) = 4 \cdot 5 - 4 - 5 = 11$! Stamp problems teach students how to deduce the exact number of required base cases directly from the inductive lookback.`,
      },
    },
  ],
  videos: [
    {
      id: 'vid-4-1',
      youtubeId: 'z8HKWUWS-lA',
      title: 'Lec 2 | MIT 6.042J Mathematics for Computer Science (Induction)',
      channel: 'MIT OpenCourseWare',
      institution: 'MIT · Prof. Tom Leighton',
      duration: '1:19:25',
      style: 'MIT 6.042J Lecture',
      summary: {
        id: R`Kuliah utama MIT tentang Prinsip Induksi Matematis, pembuktian pengubinan papan catur $2^n \times 2^n$ dengan tromino L, penguatan hipotesis induksi, dan bedah menyeluruh paradoks semua kuda berwarna sama.`,
        en: R`Flagship MIT lecture on Mathematical Induction, L-tromino tiling of $2^n \times 2^n$ courtyards, strengthening the inductive hypothesis, and dissecting Pólya’s all-horses-same-color paradox.`,
      },
      focusPoints: [
        {
          id: R`Strategi kreatif penguatan hipotesis pada masalah pengubinan papan catur (menempatkan patung di *mana saja*, bukan hanya di tengah).`,
          en: R`Creative hypothesis strengthening in courtyard tiling (placing the missing tile *anywhere*, not only at the center).`,
        },
        {
          id: R`Template penulisan bukti induksi 4-bagian standar MIT yang bersih dan bebas ambiguitas.`,
          en: R`MIT’s clean 4-part formal induction template eliminating structural ambiguities.`,
        },
      ],
    },
    {
      id: 'vid-4-2',
      youtubeId: 'NuGDkmwEObM',
      title: 'Lec 3 | MIT 6.042J Mathematics for Computer Science (Strong Induction)',
      channel: 'MIT OpenCourseWare',
      institution: 'MIT · Prof. Tom Leighton',
      duration: '1:22:00',
      style: 'MIT 6.042J Lecture',
      summary: {
        id: R`Pembahasan mendalam Induksi Kuat (*Strong Induction*), permainan menumpuk balok (*unstacking game*), ekuivalensi dengan Prinsip Terurut Baik (WOP), dan strategi analisis invarian.`,
        en: R`Deep dive into Strong Induction, the block-unstacking invariant game, axiomatic equivalence with the Well-Ordering Principle, and multi-base-case inductive proofs.`,
      },
      focusPoints: [
        {
          id: R`Kapan Induksi Kuat jauh lebih natural dibanding Induksi Biasa (pemecahan rekursif menjadi dua submasalah).`,
          en: R`When Strong Induction is far more natural than Weak Induction (splitting problems into two smaller subproblems).`,
        },
        {
          id: R`Membuktikan sifat konstan pada permainan kombinatorial melalui invarian kuat.`,
          en: R`Proving constant game scores via strong inductive invariants.`,
        },
      ],
    },
    {
      id: 'vid-4-3',
      youtubeId: 'GdM_iA1Zek4',
      title: 'Intro to Mathematical Induction',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '12:15',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Penjelasan visual efek domino yang sangat ramah mahasiswa mengenai logika di balik induksi matematis, lengkap dengan contoh bukti deret dan analisis mengapa hipotesis induksi bukan penalaran melingkar.`,
        en: R`A crystal-clear domino visualization of induction’s logic, complete with worked summation proofs and a lucid explanation of why the inductive hypothesis is not circular.`,
      },
      focusPoints: [
        {
          id: R`Pemisahan tegas antara kasus basis ($P(1)$) dan implikasi kondisional ($P(k) \to P(k+1)$).`,
          en: R`Sharp separation between the base anchor ($P(1)$) and the conditional bridge ($P(k) \to P(k+1)$).`,
        },
        {
          id: R`Teknik aljabar rapi untuk menyambungkan ruas kiri $k+1$ ke hipotesis induksi.`,
          en: R`Clean algebraic alignment linking the $(k+1)$-th sum to the inductive hypothesis.`,
        },
      ],
    },
    {
      id: 'vid-4-4',
      youtubeId: 'rfA0h9udl7E',
      title: 'Strong Induction // Intro and Full Example',
      channel: 'Dr. Trefor Bazett',
      institution: 'University of Victoria',
      duration: '10:09',
      style: 'University Proof Tutorial',
      summary: {
        id: R`Tutorial terfokus mengenai kapan kita harus menengok lebih dari satu langkah ke belakang (barisan rekursif orde dua & faktorisasi) dengan contoh bukti penuh langkah demi langkah.`,
        en: R`Focused walkthrough showing when proofs must reach multiple steps backward (second-order recurrences & divisibility) with a full worked example.`,
      },
      focusPoints: [
        {
          id: R`Memilih jumlah kasus basis yang persis mencukupi agar indeks mundur tidak jatuh di bawah batas.`,
          en: R`Choosing the exact number of base cases so lookback indices never underflow.`,
        },
      ],
    },
  ],
  problems: [
    {
      id: 'prob-4-1',
      code: 'Prob 4.1',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'ITB / UPI Dasar Matematika',
      prompt: {
        id: R`Buktikan dengan induksi matematis bahwa untuk setiap bilangan asli $n \ge 1$, bilangan $7^n - 2^n$ selalu habis dibagi $5$ (yakni $5 \mid (7^n - 2^n)$).`,
        en: R`Prove by mathematical induction that for every positive integer $n \ge 1$, $7^n - 2^n$ is divisible by $5$ (i.e., $5 \mid (7^n - 2^n)$).`,
      },
      hint: {
        id: R`Pada langkah induksi, sisipkan suku nol cerdik $7^{k+1} - 2^{k+1} = 7(7^k - 2^k) + 5 \cdot 2^k$!`,
        en: R`In the inductive step, insert a clever zero term: $7^{k+1} - 2^{k+1} = 7(7^k - 2^k) + 5 \cdot 2^k$!`,
      },
      solution: [
        {
          id: R`**Basis ($n = 1$):** $7^1 - 2^1 = 5 = 5(1)$, habis dibagi $5$.`,
          en: R`**Base Case ($n = 1$):** $7^1 - 2^1 = 5 = 5(1)$, divisible by $5$.`,
        },
        {
          id: R`**Hipotesis Induksi:** Asumsikan $7^k - 2^k = 5m$ untuk suatu $m \in \mathbb{Z}$.`,
          en: R`**Inductive Hypothesis:** Assume $7^k - 2^k = 5m$ for some $m \in \mathbb{Z}$.`,
        },
        {
          id: R`**Langkah Induksi:**
$$7^{k+1} - 2^{k+1} = 7 \cdot 7^k - 2 \cdot 2^k = 7(7^k - 2^k) + 7 \cdot 2^k - 2 \cdot 2^k = 7(5m) + 5 \cdot 2^k = 5(7m + 2^k).$$
Karena $7m + 2^k \in \mathbb{Z}$, maka $5 \mid (7^{k+1} - 2^{k+1})$. Terbukti oleh induksi.`,
          en: R`**Inductive Step:**
$$7^{k+1} - 2^{k+1} = 7 \cdot 7^k - 2 \cdot 2^k = 7(7^k - 2^k) + 5 \cdot 2^k = 7(5m) + 5 \cdot 2^k = 5(7m + 2^k).$$
Since $7m + 2^k \in \mathbb{Z}$, $5 \mid (7^{k+1} - 2^{k+1})$. Proved by induction.`,
        },
      ],
    },
    {
      id: 'prob-4-2',
      code: 'Prob 4.2',
      difficulty: 'Core',
      category: 'Proof & Rigor',
      source: 'Velleman §6.2 / Ketaksamaan Bernoulli',
      prompt: {
        id: R`Buktikan **Ketaksamaan Bernoulli**: untuk setiap bilangan real $x > -1$ dan setiap bilangan bulat $n \ge 0$, berlaku:
$$(1 + x)^n \;\ge\; 1 + nx.$$`,
        en: R`Prove **Bernoulli’s Inequality**: for every real number $x > -1$ and every integer $n \ge 0$:
$$(1 + x)^n \;\ge\; 1 + nx.$$`,
      },
      hint: {
        id: R`Perhatikan mengapa syarat $x > -1$ sangat krusial di langkah induksi: agar $1 + x > 0$ sehingga mengalikan kedua ruas dengan $(1 + x)$ **tidak membalik** tanda ketaksamaan $\ge$!`,
        en: R`Notice why $x > -1$ is indispensable in the inductive step: it guarantees $1 + x > 0$ so multiplying both sides by $(1 + x)$ preserves the $\ge$ direction!`,
      },
      solution: [
        {
          id: R`**Basis ($n = 0$):** $(1+x)^0 = 1 \ge 1 + 0\cdot x = 1$. Benar.`,
          en: R`**Base Case ($n = 0$):** $(1+x)^0 = 1 \ge 1 + 0\cdot x = 1$. True.`,
        },
        {
          id: R`**Langkah Induksi:** Asumsikan $(1+x)^k \ge 1 + kx$. Karena $x > -1$, maka $1 + x > 0$. Kalikan kedua ruas dengan $(1+x)$:
$$(1+x)^{k+1} = (1+x)^k(1+x) \ge (1 + kx)(1 + x) = 1 + (k+1)x + kx^2.$$`,
          en: R`**Inductive Step:** Assume $(1+x)^k \ge 1 + kx$. Since $x > -1$, $1 + x > 0$. Multiply both sides by $(1+x)$:
$$(1+x)^{k+1} = (1+x)^k(1+x) \ge (1 + kx)(1 + x) = 1 + (k+1)x + kx^2.$$`,
        },
        {
          id: R`Karena $k \ge 0$ dan $x^2 \ge 0$, suku $kx^2 \ge 0$, sehingga $1 + (k+1)x + kx^2 \ge 1 + (k+1)x$. Terbukti.`,
          en: R`Since $k \ge 0$ and $x^2 \ge 0$, we have $kx^2 \ge 0$, hence $1 + (k+1)x + kx^2 \ge 1 + (k+1)x$. Proved.`,
        },
      ],
    },
    {
      id: 'prob-4-3',
      code: 'Prob 4.3',
      difficulty: 'Honors',
      category: 'Proof & Rigor',
      source: 'MIT 6.042J / Barisan Fibonacci',
      prompt: {
        id: R`Barisan Fibonacci didefinisikan oleh $F_1 = 1$, $F_2 = 1$, dan $F_n = F_{n-1} + F_{n-2}$ untuk $n \ge 3$. Buktikan dengan **Induksi Kuat** bahwa untuk semua $n \ge 1$:
$$F_n \;\le\; \left(\frac{7}{4}\right)^{n-1}.$$`,
        en: R`The Fibonacci sequence is defined by $F_1 = 1$, $F_2 = 1$, and $F_n = F_{n-1} + F_{n-2}$ for $n \ge 3$. Prove via **Strong Induction** that for all $n \ge 1$:
$$F_n \;\le\; \left(\frac{7}{4}\right)^{n-1}.$$`,
      },
      hint: {
        id: R`Uji dua basis ($n=1, 2$), lalu pada langkah $k \ge 3$ faktorkan $(7/4)^{k-3}$ dan bandingkan $1 + \frac{7}{4} = \frac{11}{4}$ dengan $\left(\frac{7}{4}\right)^2 = \frac{49}{16}$!`,
        en: R`Verify two base cases ($n=1, 2$), then for $k \ge 3$ factor out $(7/4)^{k-3}$ and compare $1 + \frac{7}{4} = \frac{11}{4} = \frac{44}{16}$ against $\left(\frac{7}{4}\right)^2 = \frac{49}{16}$!`,
      },
      solution: [
        {
          id: R`**Basis:** Untuk $n = 1$: $F_1 = 1 \le (7/4)^0 = 1$. Untuk $n = 2$: $F_2 = 1 \le (7/4)^1 = 7/4$. Keduanya benar.`,
          en: R`**Base Cases:** For $n = 1$: $F_1 = 1 \le 1$. For $n = 2$: $F_2 = 1 \le 7/4$. Both hold.`,
        },
        {
          id: R`**Langkah Induksi Kuat ($n \ge 3$):** Asumsikan $F_j \le (7/4)^{j-1}$ untuk semua $1 \le j < n$. Maka:
$$F_n = F_{n-1} + F_{n-2} \le \left(\frac{7}{4}\right)^{n-2} + \left(\frac{7}{4}\right)^{n-3} = \left(\frac{7}{4}\right)^{n-3}\left(\frac{7}{4} + 1\right) = \left(\frac{7}{4}\right)^{n-3}\cdot\frac{44}{16}.$$`,
          en: R`**Strong Inductive Step ($n \ge 3$):** Assume $F_j \le (7/4)^{j-1}$ for all $1 \le j < n$. Then:
$$F_n = F_{n-1} + F_{n-2} \le \left(\frac{7}{4}\right)^{n-2} + \left(\frac{7}{4}\right)^{n-3} = \left(\frac{7}{4}\right)^{n-3}\left(\frac{7}{4} + 1\right) = \left(\frac{7}{4}\right)^{n-3}\cdot\frac{44}{16}.$$`,
        },
        {
          id: R`Karena $\frac{44}{16} < \frac{49}{16} = \left(\frac{7}{4}\right)^2$, diperoleh $F_n \le \left(\frac{7}{4}\right)^{n-3}\left(\frac{7}{4}\right)^2 = \left(\frac{7}{4}\right)^{n-1}$. Terbukti.`,
          en: R`Since $\frac{44}{16} < \frac{49}{16} = \left(\frac{7}{4}\right)^2$, we obtain $F_n \le \left(\frac{7}{4}\right)^{n-3}\left(\frac{7}{4}\right)^2 = \left(\frac{7}{4}\right)^{n-1}$. Proved.`,
        },
      ],
    },
    {
      id: 'prob-4-4',
      code: 'Prob 4.4',
      difficulty: 'Challenge',
      category: 'Conceptual & MER',
      source: 'UPI / UNY Didaktik Induksi (PCK)',
      prompt: {
        id: R`Tinjau pernyataan palsu $P(n)$: *"$\sum_{i=1}^{n} 2i = n^2 + n + 7$."* Tunjukkan bahwa **langkah induksi** $P(k) \to P(k+1)$ **100% sah secara aljabar** untuk setiap $k \ge 1$, meskipun $P(n)$ salah untuk **semua** $n \in \mathbb{N}$! Jelaskan mengapa contoh ini sangat berharga bagi calon guru SMA/universitas.`,
        en: R`Consider the false formula $P(n)$: *"$\sum_{i=1}^{n} 2i = n^2 + n + 7$."* Show that the **inductive step** $P(k) \to P(k+1)$ is **100% algebraically valid** for every $k \ge 1$, even though $P(n)$ is false for **every** $n \in \mathbb{N}$! Explain why this example is pedagogically priceless for mathematics teachers.`,
      },
      hint: {
        id: R`Tambahkan $2(k+1)$ pada hipotesis $k^2 + k + 7$ dan faktorkan menjadi $(k+1)^2 + (k+1) + 7$ — konstanta $+7$ ikut terbawa utuh tanpa tersentuh!`,
        en: R`Add $2(k+1)$ to the assumed sum $k^2 + k + 7$ and rewrite as $(k+1)^2 + (k+1) + 7$ — the $+7$ shift glides straight through unchanged!`,
      },
      solution: [
        {
          id: R`**Validitas Langkah Induksi:** Asumsikan $\sum_{i=1}^{k} 2i = k^2 + k + 7$. Tambahkan $2(k+1)$ ke kedua ruas:
$$\sum_{i=1}^{k+1} 2i = (k^2 + k + 7) + 2k + 2 = (k^2 + 2k + 1) + (k + 1) + 7 = (k+1)^2 + (k+1) + 7.$$
Jadi implikasi $P(k) \to P(k+1)$ benar secara universal (secara kosong, karena $P(k)$ selalu salah!).`,
          en: R`**Validity of the Inductive Step:** Assuming $\sum_{i=1}^{k} 2i = k^2 + k + 7$, add $2(k+1)$ to both sides:
$$\sum_{i=1}^{k+1} 2i = (k^2 + k + 7) + 2k + 2 = (k^2 + 2k + 1) + (k + 1) + 7 = (k+1)^2 + (k+1) + 7.$$
Thus $P(k) \to P(k+1)$ is universally valid (vacuously, since $P(k)$ is always false!).`,
        },
        {
          id: R`**Nilai Pedagogis (PCK):** Siswa sering menganggap pengecekan kasus basis ($n=1$) hanya formalitas sepele. Contoh ini membuktikan secara dramatis bahwa **tanpa dorongan domino pertama (basis $P(1)$)**, deretan domino $P(k) \to P(k+1)$ yang tersusun sempurna sekalipun tidak akan pernah jatuh!`,
          en: R`**Pedagogical Value (PCK):** Students frequently dismiss the base case ($n=1$) as trivial boilerplate. This counterexample proves dramatically that **without pushing the first domino (base case)**, even an infinitely perfect domino bridge $P(k) \to P(k+1)$ never falls!`,
        },
      ],
    },
  ],
};
