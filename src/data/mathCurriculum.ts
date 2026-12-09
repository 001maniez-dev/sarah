import { MathQuestion, TierConfig } from '../types/game';

export const TIERS: TierConfig[] = [
  // === TAHAP FONDASI (SD) ===
  {
    id: 'sd_1',
    orderLabel: 'Wilayah 1',
    name: 'Lembah Dasar',
    gradeLevel: 'SD Kelas 1–3',
    track: 'foundation',
    trackLabel: 'Fondasi SD',
    topic: 'Penjumlahan, Pengurangan & Suku Hilang',
    shortDesc: 'Bangun kelancaran berhitung bilangan cacah dan melengkapi persamaan sederhana.',
    recommendedLevel: 1,
    killsToBoss: 4,
    prerequisites: [],
    unlocks: ['sd_2'],
    mapTheme: 'valley',
    concepts: ['Penjumlahan 1–20', 'Penjumlahan & Pengurangan Puluhan', 'Suku Hilang (a + □ = b)'],
    guideSummary:
      'Pecah bilangan dua digit menjadi puluhan dan satuan agar penjumlahan maupun pengurangan di kepala terasa lebih ringan.',
    exampleProblem: '27 + 18 = ?',
    exampleSteps: [
      'Pisahkan puluhan dan satuan: (20 + 10) dan (7 + 8).',
      'Jumlahkan puluhan: 20 + 10 = 30.',
      'Jumlahkan satuan: 7 + 8 = 15.',
      'Gabungkan: 30 + 15 = 45.',
    ],
  },
  {
    id: 'sd_2',
    orderLabel: 'Wilayah 2',
    name: 'Hutan Faktor',
    gradeLevel: 'SD Kelas 3–5',
    track: 'foundation',
    trackLabel: 'Fondasi SD',
    topic: 'Perkalian, Pembagian, FPB & KPK',
    shortDesc: 'Kuasai tabel perkalian, pembagian bulat, bilangan bulat negatif, serta FPB & KPK.',
    recommendedLevel: 3,
    killsToBoss: 4,
    prerequisites: ['sd_1'],
    unlocks: ['sd_3'],
    mapTheme: 'forest',
    concepts: ['Perkalian & Pembagian Bulat', 'Bilangan Bulat Negatif', 'FPB & KPK'],
    guideSummary:
      'KPK adalah kelipatan persekutuan terkecil, sedangkan FPB adalah faktor pembagi terbesar yang sama dari dua bilangan.',
    exampleProblem: 'KPK dari 12 dan 18 = ?',
    exampleSteps: [
      'Faktorisasi prima 12 = 2² × 3.',
      'Faktorisasi prima 18 = 2 × 3².',
      'Ambil pangkat terbesar tiap faktor prima: 2² × 3².',
      'Hasil: 4 × 9 = 36.',
    ],
  },
  {
    id: 'sd_3',
    orderLabel: 'Wilayah 3',
    name: 'Ngarai KABATAKU',
    gradeLevel: 'SD Kelas 5–6',
    track: 'foundation',
    trackLabel: 'Fondasi SD',
    topic: 'Operasi Campuran, Pecahan & Persentase',
    shortDesc: 'Terapkan urutan KABATAKU, hitung persentase praktis, desimal, dan perbandingan senilai.',
    recommendedLevel: 5,
    killsToBoss: 5,
    prerequisites: ['sd_2'],
    unlocks: ['smp_4'],
    mapTheme: 'canyon',
    concepts: ['Prioritas Operasi (KABATAKU)', 'Persentase & Desimal', 'Perbandingan Senilai'],
    guideSummary:
      'Urutan prioritas selalu: Kurung → Kali/Bagi (kiri ke kanan) → Tambah/Kurang. Untuk persentase, gunakan patokan 10% dan 50%.',
    exampleProblem: '6 + 4 × 5 = ?',
    exampleSteps: [
      'Kerjakan perkalian terlebih dahulu: 4 × 5 = 20.',
      'Jumlahkan hasilnya dengan 6: 6 + 20 = 26.',
    ],
  },

  // === TAHAP MENENGAH (SMP) ===
  {
    id: 'smp_4',
    orderLabel: 'Wilayah 4',
    name: 'Benteng Aljabar & Geometri',
    gradeLevel: 'SMP Kelas 7–9',
    track: 'smp',
    trackLabel: 'Menengah SMP',
    topic: 'Persamaan Linear, Pythagoras, Gradien & Peluang',
    shortDesc: 'Masuki dunia variabel x, gradien garis lurus, Teorema Pythagoras, dan luas bangun datar.',
    recommendedLevel: 7,
    killsToBoss: 5,
    prerequisites: ['sd_3'],
    unlocks: ['sma_w1', 'sma_s1', 'smk_k1'],
    mapTheme: 'fortress',
    concepts: ['Persamaan Linear 1 Variabel', 'Teorema Pythagoras', 'Gradien & Bangun Datar'],
    guideSummary:
      'Pada segitiga siku-siku berlaku a² + b² = c² (c = sisi miring). Untuk persamaan linear, lakukan operasi seimbang di kedua ruas.',
    exampleProblem: 'Segitiga siku-siku dengan sisi 6 dan 8, sisi miring c = ?',
    exampleSteps: [
      'Gunakan Teorema Pythagoras: c² = 6² + 8².',
      'Hitung kuadrat: c² = 36 + 64 = 100.',
      'Akar kuadratkan: c = √100 = 10.',
    ],
  },

  // === JALUR A: MATEMATIKA WAJIB SMA/SMK (KELAS 10-12) ===
  {
    id: 'sma_w1',
    orderLabel: 'Jalur Wajib 1',
    name: 'Menara Eksponen & SPLDV',
    gradeLevel: 'Kelas 10 (Wajib)',
    track: 'sma_wajib',
    trackLabel: 'Matematika Wajib',
    topic: 'Eksponen, Logaritma, SPLDV & Barisan',
    shortDesc: 'Kuasai sifat pangkat, logaritma dasar, sistem persamaan dua variabel, dan deret aritmatika.',
    recommendedLevel: 9,
    killsToBoss: 5,
    prerequisites: ['smp_4'],
    unlocks: ['sma_w2'],
    mapTheme: 'citadel',
    concepts: ['Eksponen & Logaritma', 'SPLDV (x dan y)', 'Barisan & Deret Aritmatika/Geometri'],
    guideSummary:
      'Ingat bahwa ᵃlog(b) = c berarti aᶜ = b. Pada barisan aritmatika, suku ke-n adalah Uₙ = a + (n - 1)b.',
    exampleProblem: '²log 8 + ³log 9 = ?',
    exampleSteps: [
      '2 pangkat berapa yang menghasilkan 8? 2³ = 8 → ²log 8 = 3.',
      '3 pangkat berapa yang menghasilkan 9? 3² = 9 → ³log 9 = 2.',
      'Jumlahkan: 3 + 2 = 5.',
    ],
  },
  {
    id: 'sma_w2',
    orderLabel: 'Jalur Wajib 2',
    name: 'Kubah Trigonometri & Matriks',
    gradeLevel: 'Kelas 10–11 (Wajib)',
    track: 'sma_wajib',
    trackLabel: 'Matematika Wajib',
    topic: 'Trigonometri Dasar, Fungsi Kuadrat & Matriks',
    shortDesc: 'Hitung sudut istimewa trigonometri, akar persamaan kuadrat, determinan matriks, dan transformasi.',
    recommendedLevel: 12,
    killsToBoss: 5,
    prerequisites: ['sma_w1'],
    unlocks: ['sma_w3'],
    mapTheme: 'observatory',
    concepts: ['Sudut Istimewa sin/cos/tan', 'Diskriminan & Akar Kuadrat', 'Determinan Matriks 2×2'],
    guideSummary:
      'Determinan matriks [[a, b], [c, d]] adalah (ad - bc). Hafalkan nilai sin dan cos sudut istimewa 0°, 30°, 45°, 60°, 90°.',
    exampleProblem: 'Determinan matriks [[5, 2], [3, 4]] = ?',
    exampleSteps: [
      'Kalikan diagonal utama: 5 × 4 = 20.',
      'Kalikan diagonal sekunder: 2 × 3 = 6.',
      'Kurangkan: 20 - 6 = 14.',
    ],
  },
  {
    id: 'sma_w3',
    orderLabel: 'Jalur Wajib 3',
    name: 'Puncak Statistika & Peluang',
    gradeLevel: 'Kelas 12 (Wajib)',
    track: 'sma_wajib',
    trackLabel: 'Matematika Wajib',
    topic: 'Statistika, Permutasi, Kombinasi & Peluang',
    shortDesc: 'Tuntaskan Matematika Wajib kelas 12: ukuran pemusatan data, kaidah pencacahan, dan peluang.',
    recommendedLevel: 15,
    killsToBoss: 6,
    prerequisites: ['sma_w2'],
    unlocks: [],
    mapTheme: 'citadel',
    concepts: ['Mean, Median & Modus', 'Permutasi P(n,r) & Kombinasi C(n,r)', 'Peluang Kejadian'],
    guideSummary:
      'Gunakan Permutasi jika urutan diperhatikan (P(n,r) = n!/(n-r)!), dan Kombinasi jika urutan tidak berpengaruh (C(n,r) = n!/[r!(n-r)!]).',
    exampleProblem: 'C(5, 2) = ?',
    exampleSteps: [
      'Rumus Kombinasi: 5! / (2! × 3!).',
      'Sederhanakan: (5 × 4) / (2 × 1).',
      'Hasil: 20 / 2 = 10.',
    ],
  },

  // === JALUR B: MATEMATIKA PEMINATAN / LANJUT SMA (KELAS 11-12) ===
  {
    id: 'sma_s1',
    orderLabel: 'Jalur SMA 1',
    name: 'Observatorium Polinomial & Lingkaran',
    gradeLevel: 'SMA Kelas 11 (Lanjut)',
    track: 'sma_lanjut',
    trackLabel: 'Matematika SMA Lanjut',
    topic: 'Polinomial (Teorema Sisa), Lingkaran & Vektor',
    shortDesc: 'Analisis suku banyak dengan Teorema Sisa, jari-jari lingkaran, dan hasil kali skalar vektor.',
    recommendedLevel: 11,
    killsToBoss: 5,
    prerequisites: ['smp_4'],
    unlocks: ['sma_s2'],
    mapTheme: 'observatory',
    concepts: ['Teorema Sisa Polinomial', 'Persamaan Lingkaran', 'Dot Product & Panjang Vektor'],
    guideSummary:
      'Teorema Sisa menyatakan sisa pembagian P(x) oleh (x - k) adalah P(k). Dot product u·v = u₁v₁ + u₂v₂.',
    exampleProblem: 'Sisa pembagian P(x) = x² + 3x + 5 oleh (x - 2) = ?',
    exampleSteps: [
      'Substitusi x = 2 ke P(x).',
      'P(2) = 2² + 3(2) + 5 = 4 + 6 + 5.',
      'Sisa pembagian = 15.',
    ],
  },
  {
    id: 'sma_s2',
    orderLabel: 'Jalur SMA 2',
    name: 'Puncak Kalkulus SMA',
    gradeLevel: 'SMA Kelas 12 (Lanjut)',
    track: 'sma_lanjut',
    trackLabel: 'Matematika SMA Lanjut',
    topic: 'Limit Fungsi, Turunan (Diferensial) & Integral',
    shortDesc: 'Taklukkan materi puncak kelas 12 SMA: limit tak tentu, turunan pangkat, dan integral tentu.',
    recommendedLevel: 15,
    killsToBoss: 6,
    prerequisites: ['sma_s1'],
    unlocks: [],
    mapTheme: 'citadel',
    concepts: ['Limit Fungsi Aljabar', "Turunan f'(x) = n·axⁿ⁻¹", 'Integral Tentu ∫ₐᵇ f(x) dx'],
    guideSummary:
      'Turunan dari axⁿ adalah a·n·xⁿ⁻¹. Kebalikannya, integral dari axⁿ adalah [a/(n+1)]·xⁿ⁺¹ + C.',
    exampleProblem: "Jika f(x) = 2x³ + 5x, berapa f'(2)?",
    exampleSteps: [
      "Turunkan tiap suku: f'(x) = 3·2x² + 5 = 6x² + 5.",
      "Substitusi x = 2: f'(2) = 6(2²) + 5.",
      'Hitung: 6(4) + 5 = 24 + 5 = 29.',
    ],
  },

  // === JALUR C: MATEMATIKA TERAPAN SMK (KELAS 10-12) ===
  {
    id: 'smk_k1',
    orderLabel: 'Jalur SMK 1',
    name: 'Bursa Aritmatika Niaga & Bunga',
    gradeLevel: 'SMK Kelas 10–11',
    track: 'smk',
    trackLabel: 'Matematika SMK',
    topic: 'Bunga Tunggal, Bunga Majemuk, Diskon & Pajak',
    shortDesc: 'Hitung bunga pinjaman/tabungan, diskon bertingkat, PPN, dan perhitungan laba-rugi kejuruan.',
    recommendedLevel: 10,
    killsToBoss: 5,
    prerequisites: ['smp_4'],
    unlocks: ['smk_k2'],
    mapTheme: 'workshop',
    concepts: ['Bunga Tunggal & Majemuk', 'Diskon & Pajak Pertambahan Nilai', 'Bruto, Netto & Laba'],
    guideSummary:
      'Bunga tunggal dihitung dari modal awal: B = M × i × t. Bunga majemuk dihitung berbunga: Mₜ = M₀(1 + i)ᵗ.',
    exampleProblem: 'Modal Rp2.000.000 bunga tunggal 5%/tahun selama 2 tahun, total bunga?',
    exampleSteps: [
      'Gunakan rumus B = M × i × t.',
      'B = 2.000.000 × 5% × 2.',
      '5% × 2.000.000 = 100.000 per tahun → 2 tahun = 200.000.',
    ],
  },
  {
    id: 'smk_k2',
    orderLabel: 'Jalur SMK 2',
    name: 'Bengkel Program Linear & Logika Teknik',
    gradeLevel: 'SMK Kelas 11–12',
    track: 'smk',
    trackLabel: 'Matematika SMK',
    topic: 'Program Linear, Logika Matematika & Skala Teknik',
    shortDesc: 'Tuntaskan materi SMK kelas 12: nilai optimum fungsi objektif, tabel kebenaran logika, dan rasio teknik.',
    recommendedLevel: 14,
    killsToBoss: 6,
    prerequisites: ['smk_k1'],
    unlocks: [],
    mapTheme: 'workshop',
    concepts: ['Nilai Optimum Program Linear', 'Logika (Implikasi & Negasi)', 'Skala & Trigonometri Lapangan'],
    guideSummary:
      'Dalam Program Linear, substitusi titik pojok daerah himpunan penyelesaian ke fungsi tujuan f(x, y) = ax + by untuk mencari maksimum/minimum.',
    exampleProblem: 'Nilai maksimum f(x,y) = 4x + 3y pada titik (2,5) dan (4,2)?',
    exampleSteps: [
      'Uji titik (2, 5): 4(2) + 3(5) = 8 + 15 = 23.',
      'Uji titik (4, 2): 4(4) + 3(2) = 16 + 6 = 22.',
      'Nilai maksimumnya adalah 23.',
    ],
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeId(): string {
  return `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function buildNumericChoices(correct: number, candidates: number[], isDecimal = false): string[] {
  const fmt = (v: number) => (isDecimal ? Number(v.toFixed(2)).toString() : Math.round(v).toString());
  const correctStr = fmt(correct);
  const set = new Set<string>([correctStr]);

  for (const c of candidates) {
    if (set.size >= 4) break;
    if (!Number.isFinite(c)) continue;
    const str = fmt(c);
    if (str !== correctStr) set.add(str);
  }

  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const delta = isDecimal
      ? randInt(1, 6) * 0.5
      : randInt(1, Math.max(4, Math.round(Math.abs(correct) * 0.25) + 3));
    const sign = Math.random() > 0.5 ? 1 : -1;
    const val = correct + sign * delta;
    if (!isDecimal && correct >= 0 && val < 0) continue;
    set.add(fmt(val));
  }

  return Array.from(set).sort(() => Math.random() - 0.5);
}

function buildTextChoices(correct: string, distractors: string[]): string[] {
  const set = new Set<string>([correct]);
  for (const d of distractors) {
    if (set.size >= 4) break;
    if (d && d !== correct) set.add(d);
  }
  return Array.from(set).sort(() => Math.random() - 0.5);
}

// === WILAYAH 1: SD DASAR ===
function genSd1(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    const isAdd = Math.random() > 0.35;
    if (isAdd) {
      const a = randInt(5, 19);
      const b = randInt(3, 16);
      const ans = a + b;
      return {
        id,
        tierId: 'sd_1',
        subStage,
        conceptLabel: 'Penjumlahan Dasar',
        question: `${a} + ${b} = ?`,
        answer: String(ans),
        numericAnswer: ans,
        choices: buildNumericChoices(ans, [ans + 1, ans - 1, ans + 2, ans + 10]),
        hint: `Mulai dari ${a}, hitung maju sebanyak ${b}.`,
        explanation: `${a} + ${b} = ${ans}.`,
        allowsTyping: true,
      };
    }
    const b = randInt(4, 13);
    const ans = randInt(3, 16);
    const a = b + ans;
    return {
      id,
      tierId: 'sd_1',
      subStage,
      conceptLabel: 'Pengurangan Dasar',
      question: `${a} - ${b} = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [ans + 1, ans - 1, a + b, ans + 3]),
      hint: `Cari selisih antara ${a} dan ${b}.`,
      explanation: `${a} - ${b} = ${ans}, karena ${ans} + ${b} = ${a}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    const a = randInt(18, 67);
    const b = randInt(14, 48);
    const ans = a + b;
    return {
      id,
      tierId: 'sd_1',
      subStage,
      conceptLabel: 'Penjumlahan Puluhan',
      question: `${a} + ${b} = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [ans - 10, ans + 10, ans + 2, ans - 1]),
      hint: `Pisahkan puluhan (${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}) dan satuannya (${a % 10} + ${b % 10}).`,
      explanation: `${Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10} + ${(a % 10) + (b % 10)} = ${ans}.`,
      allowsTyping: true,
    };
  }

  const x = randInt(12, 34);
  const a = randInt(15, 45);
  const sum = a + x;
  return {
    id,
    tierId: 'sd_1',
    subStage: 3,
    conceptLabel: 'Melengkapi Suku Hilang',
    question: `${a} + □ = ${sum}`,
    answer: String(x),
    numericAnswer: x,
    choices: buildNumericChoices(x, [sum + a, x + 10, x - 2, x + 2]),
    hint: `Nilai □ didapat dengan mengurangkan ${sum} dengan ${a}.`,
    explanation: `□ = ${sum} - ${a} = ${x}.`,
    allowsTyping: true,
  };
}

// === WILAYAH 2: SD FAKTOR, BILANGAN BULAT, FPB/KPK ===
function genSd2(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    const a = randInt(3, 9);
    const b = randInt(4, 12);
    const ans = a * b;
    return {
      id,
      tierId: 'sd_2',
      subStage,
      conceptLabel: 'Perkalian Dasar',
      question: `${a} × ${b} = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [ans + a, ans - b, ans + 4, a + b]),
      hint: `Kalikan ${a} dengan ${b} atau pecah ${b} menjadi 10 + ${b - 10} jika > 10.`,
      explanation: `${a} × ${b} = ${ans}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Operasi bilangan bulat negatif
    const a = randInt(-12, -3);
    const b = randInt(5, 18);
    const ans = a + b;
    return {
      id,
      tierId: 'sd_2',
      subStage,
      conceptLabel: 'Bilangan Bulat Negatif',
      question: `(${a}) + ${b} = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [a - b, -ans, ans + 2, ans - 2]),
      hint: `Mulai dari posisi ${a} pada garis bilangan, lalu bergeser ke kanan sebanyak ${b}.`,
      explanation: `${a} + ${b} = ${b} - ${Math.abs(a)} = ${ans}.`,
      allowsTyping: true,
    };
  }

  // SubStage 3: FPB & KPK
  const bank = [
    { q: 'KPK dari 6 dan 8 = ?', ans: 24, d: [12, 48, 16], hint: 'Cari kelipatan bersama terkecil dari 6 (6,12,18,24) dan 8 (8,16,24).', exp: 'Kelipatan 6 = 6,12,18,24; Kelipatan 8 = 8,16,24. KPK = 24.' },
    { q: 'FPB dari 18 dan 24 = ?', ans: 6, d: [3, 12, 8], hint: 'Cari bilangan terbesar yang dapat membagi habis 18 dan 24 sekaligus.', exp: 'Faktor 18 = {1,2,3,6,9,18}, Faktor 24 = {1,2,3,4,6,8,12,24}. FPB = 6.' },
    { q: 'KPK dari 12 dan 15 = ?', ans: 60, d: [30, 45, 90], hint: '12 = 2²×3 dan 15 = 3×5. Kalikan semua faktor pangkat tertinggi.', exp: 'KPK = 2² × 3 × 5 = 60.' },
    { q: 'FPB dari 20 dan 30 = ?', ans: 10, d: [5, 15, 60], hint: 'Pembagi terbesar yang membagi habis 20 dan 30 adalah...', exp: '20 ÷ 10 = 2 dan 30 ÷ 10 = 3. FPB = 10.' },
    { q: 'KPK dari 9 dan 12 = ?', ans: 36, d: [18, 27, 72], hint: 'Kelipatan 12: 12, 24, 36. Apakah 36 habis dibagi 9?', exp: '36 habis dibagi 9 dan 12. Jadi KPK = 36.' },
  ];
  const pick = bank[randInt(0, bank.length - 1)];
  return {
    id,
    tierId: 'sd_2',
    subStage: 3,
    conceptLabel: 'FPB & KPK',
    question: pick.q,
    answer: String(pick.ans),
    numericAnswer: pick.ans,
    choices: buildNumericChoices(pick.ans, pick.d),
    hint: pick.hint,
    explanation: pick.exp,
    allowsTyping: true,
  };
}

// === WILAYAH 3: SD KABATAKU & RASIO ===
function genSd3(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    const a = randInt(4, 15);
    const b = randInt(2, 8);
    const c = randInt(3, 9);
    const ans = a + b * c;
    return {
      id,
      tierId: 'sd_3',
      subStage,
      conceptLabel: 'Prioritas KABATAKU',
      question: `${a} + ${b} × ${c} = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [(a + b) * c, ans + c, ans - b]),
      hint: `Kerjakan perkalian (${b} × ${c}) lebih dulu sebelum penjumlahan.`,
      explanation: `${a} + (${b} × ${c}) = ${a} + ${b * c} = ${ans}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    const pct = [10, 20, 25, 50, 75][randInt(0, 4)];
    const base = pct === 25 || pct === 75 ? randInt(3, 12) * 4 : randInt(3, 16) * 10;
    const ans = (pct * base) / 100;
    return {
      id,
      tierId: 'sd_3',
      subStage,
      conceptLabel: 'Persentase Praktis',
      question: `${pct}% dari ${base} = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [ans * 2, Math.max(1, Math.round(ans / 2)), base - ans]),
      hint: `Ubah ${pct}% menjadi pecahan (${pct}/100), lalu kalikan ${base}.`,
      explanation: `(${pct}/100) × ${base} = ${ans}.`,
      allowsTyping: true,
    };
  }

  // Perbandingan senilai
  const unitCost = randInt(3, 8);
  const qty1 = randInt(2, 5);
  const qty2 = qty1 + randInt(2, 4);
  const val1 = unitCost * qty1;
  const ans = unitCost * qty2;
  return {
    id,
    tierId: 'sd_3',
    subStage: 3,
    conceptLabel: 'Perbandingan Senilai',
    question: `${qty1} buku = ${val1} ribu. ${qty2} buku = ? ribu`,
    answer: String(ans),
    numericAnswer: ans,
    choices: buildNumericChoices(ans, [ans + unitCost, ans - unitCost, val1 + qty2]),
    hint: `Cari harga 1 buku dulu (${val1} ÷ ${qty1}), lalu kalikan ${qty2}.`,
    explanation: `Harga 1 buku = ${val1} ÷ ${qty1} = ${unitCost} ribu. Maka ${qty2} buku = ${qty2} × ${unitCost} = ${ans} ribu.`,
    allowsTyping: true,
  };
}

// === WILAYAH 4: SMP (ALJABAR, PYTHAGORAS, GRADIEN, GEOMETRI) ===
function genSmp4(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    const a = randInt(2, 6);
    const x = randInt(2, 11);
    const b = randInt(3, 14);
    const isPlus = Math.random() > 0.4;
    const rhs = isPlus ? a * x + b : a * x - b;
    return {
      id,
      tierId: 'smp_4',
      subStage,
      conceptLabel: 'Persamaan Linear 1 Variabel',
      question: `${a}x ${isPlus ? '+' : '-'} ${b} = ${rhs}, nilai x = ?`,
      answer: String(x),
      numericAnswer: x,
      choices: buildNumericChoices(x, [x + 1, x - 1, Math.max(1, Math.round(rhs / a)), x + 3]),
      hint: isPlus ? `Kurangi ${rhs} dengan ${b}, lalu bagi dengan ${a}.` : `Tambah ${rhs} dengan ${b}, lalu bagi dengan ${a}.`,
      explanation: `${a}x = ${a * x} → x = ${a * x} ÷ ${a} = ${x}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Pythagoras triple scaled
    const triples: [number, number, number][] = [
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17],
      [9, 12, 15],
    ];
    const [a, b, c] = triples[randInt(0, triples.length - 1)];
    return {
      id,
      tierId: 'smp_4',
      subStage,
      conceptLabel: 'Teorema Pythagoras',
      question: `Sisi siku-siku ${a} & ${b}. Sisi miring c = ?`,
      answer: String(c),
      numericAnswer: c,
      choices: buildNumericChoices(c, [a + b, c + 2, c - 1, Math.abs(b - a)]),
      hint: `Gunakan c = √(${a}² + ${b}²).`,
      explanation: `c² = ${a * a} + ${b * b} = ${c * c}, sehingga c = √${c * c} = ${c}.`,
      allowsTyping: true,
    };
  }

  // SubStage 3: Gradien garis & Luas Bangun
  if (Math.random() > 0.45) {
    const x1 = randInt(1, 4);
    const y1 = randInt(1, 5);
    const m = randInt(2, 5);
    const dx = randInt(2, 4);
    const x2 = x1 + dx;
    const y2 = y1 + m * dx;
    return {
      id,
      tierId: 'smp_4',
      subStage: 3,
      conceptLabel: 'Gradien Garis Lurus',
      question: `Gradien garis melalui (${x1},${y1}) & (${x2},${y2}) = ?`,
      answer: String(m),
      numericAnswer: m,
      choices: buildNumericChoices(m, [m + 1, m - 1, dx, m * dx]),
      hint: `Rumus gradien m = (y₂ - y₁) / (x₂ - x₁).`,
      explanation: `m = (${y2} - ${y1}) / (${x2} - ${x1}) = ${y2 - y1} / ${dx} = ${m}.`,
      allowsTyping: true,
    };
  }

  const d1 = randInt(3, 8) * 2;
  const d2 = randInt(4, 10);
  const luas = (d1 * d2) / 2;
  return {
    id,
    tierId: 'smp_4',
    subStage: 3,
    conceptLabel: 'Luas Segitiga',
    question: `Luas segitiga alas ${d1} dan tinggi ${d2} = ?`,
    answer: String(luas),
    numericAnswer: luas,
    choices: buildNumericChoices(luas, [d1 * d2, luas + d1, luas - 2]),
    hint: `Luas segitiga = 1/2 × alas × tinggi.`,
    explanation: `L = 1/2 × ${d1} × ${d2} = ${luas}.`,
    allowsTyping: true,
  };
}

// === JALUR WAJIB 1 (KELAS 10): EKSPONEN, LOGARITMA, SPLDV, BARISAN ===
function genSmaW1(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    // Eksponen & Logaritma
    const base = [2, 3, 5][randInt(0, 2)];
    const exp = base === 2 ? randInt(2, 5) : randInt(2, 3);
    const val = Math.pow(base, exp);
    const supMap: Record<number, string> = { 2: '²', 3: '³', 5: '⁵' };
    return {
      id,
      tierId: 'sma_w1',
      subStage,
      conceptLabel: 'Logaritma Dasar',
      question: `${supMap[base]}log(${val}) = ?`,
      answer: String(exp),
      numericAnswer: exp,
      choices: buildNumericChoices(exp, [exp + 1, exp - 1, base, val / base]),
      hint: `${base} dipangkatkan berapa agar hasilnya ${val}?`,
      explanation: `Karena ${base}^${exp} = ${val}, maka ${supMap[base]}log(${val}) = ${exp}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // SPLDV sederhana: x + y = S, x - y = D
    const x = randInt(4, 12);
    const y = randInt(1, x - 1);
    const sum = x + y;
    const diff = x - y;
    const askX = Math.random() > 0.4;
    const target = askX ? x : y;
    return {
      id,
      tierId: 'sma_w1',
      subStage,
      conceptLabel: 'Sistem Persamaan Linear (SPLDV)',
      question: `x + y = ${sum} dan x - y = ${diff}. Nilai ${askX ? 'x' : 'y'} = ?`,
      answer: String(target),
      numericAnswer: target,
      choices: buildNumericChoices(target, [askX ? y : x, target + 2, target - 1]),
      hint: `Jumlahkan kedua persamaan untuk mengeliminasi y: 2x = ${sum} + ${diff}.`,
      explanation: `2x = ${sum + diff} → x = ${x}, sehingga y = ${sum} - ${x} = ${y}.`,
      allowsTyping: true,
    };
  }

  // Barisan Aritmatika: U_n = a + (n-1)b
  const a = randInt(2, 9);
  const b = randInt(3, 7);
  const n = randInt(6, 11);
  const ans = a + (n - 1) * b;
  return {
    id,
    tierId: 'sma_w1',
    subStage: 3,
    conceptLabel: 'Barisan Aritmatika',
    question: `Barisan ${a}, ${a + b}, ${a + 2 * b}, ... Suku ke-${n} = ?`,
    answer: String(ans),
    numericAnswer: ans,
    choices: buildNumericChoices(ans, [ans + b, ans - b, a + n * b]),
    hint: `Gunakan Uₙ = a + (n - 1)b dengan a = ${a}, b = ${b}, n = ${n}.`,
    explanation: `U${n} = ${a} + (${n} - 1)×${b} = ${a} + ${(n - 1) * b} = ${ans}.`,
    allowsTyping: true,
  };
}

// === JALUR WAJIB 2 (KELAS 10-11): TRIGONOMETRI, KUADRAT, MATRIKS ===
function genSmaW2(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    const bank = [
      { q: '2·sin(30°) + cos(60°) = ?', ans: 1.5, d: [1, 2, 0.5], dec: true, hint: 'Ingat sin(30°) = 0.5 dan cos(60°) = 0.5.', exp: '2(0.5) + 0.5 = 1 + 0.5 = 1.5.' },
      { q: 'tan(45°) + 2·cos(0°) = ?', ans: 3, d: [2, 1, 4], dec: false, hint: 'Ingat tan(45°) = 1 dan cos(0°) = 1.', exp: '1 + 2(1) = 3.' },
      { q: '4·sin(90°) - 2·cos(60°) = ?', ans: 3, d: [2, 4, 1], dec: false, hint: 'Ingat sin(90°) = 1 dan cos(60°) = 0.5.', exp: '4(1) - 2(0.5) = 4 - 1 = 3.' },
      { q: 'sin²(45°) + cos²(45°) = ?', ans: 1, d: [2, 0.5, 0], dec: false, hint: 'Identitas trigonometri dasar: sin²α + cos²α selalu bernilai...', exp: 'sin²α + cos²α = 1 untuk setiap sudut α.' },
    ];
    const p = bank[randInt(0, bank.length - 1)];
    return {
      id,
      tierId: 'sma_w2',
      subStage,
      conceptLabel: 'Trigonometri Sudut Istimewa',
      question: p.q,
      answer: String(p.ans),
      numericAnswer: p.ans,
      choices: buildNumericChoices(p.ans, p.d, p.dec),
      hint: p.hint,
      explanation: p.exp,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Determinan Matriks 2x2
    const a = randInt(2, 7);
    const b = randInt(1, 5);
    const c = randInt(1, 5);
    const d = randInt(2, 7);
    const det = a * d - b * c;
    return {
      id,
      tierId: 'sma_w2',
      subStage,
      conceptLabel: 'Determinan Matriks 2×2',
      question: `Det [[${a}, ${b}], [${c}, ${d}]] = ?`,
      answer: String(det),
      numericAnswer: det,
      choices: buildNumericChoices(det, [a * d + b * c, b * c - a * d, det + 2]),
      hint: `Determinan matriks 2×2 adalah (a×d) - (b×c).`,
      explanation: `Det = (${a}×${d}) - (${b}×${c}) = ${a * d} - ${b * c} = ${det}.`,
      allowsTyping: true,
    };
  }

  // SubStage 3: Diskriminan Persamaan Kuadrat / Jumlah Akar
  const r1 = randInt(1, 6);
  const r2 = randInt(2, 7);
  const b = -(r1 + r2);
  const c = r1 * r2;
  const sumRoots = r1 + r2;
  return {
    id,
    tierId: 'sma_w2',
    subStage: 3,
    conceptLabel: 'Jumlah Akar Persamaan Kuadrat',
    question: `Jika x₁, x₂ akar dari x² - ${sumRoots}x + ${c} = 0, maka x₁ + x₂ = ?`,
    answer: String(sumRoots),
    numericAnswer: sumRoots,
    choices: buildNumericChoices(sumRoots, [-sumRoots, c, Math.abs(b) + 2]),
    hint: `Untuk ax² + bx + c = 0, jumlah akar adalah -b/a.`,
    explanation: `x₁ + x₂ = -(${b})/1 = ${sumRoots}.`,
    allowsTyping: true,
  };
}

// === JALUR WAJIB 3 (KELAS 12): STATISTIKA, KOMBINATORIKA, PELUANG ===
function genSmaW3(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    // Mean data tunggal
    const m = randInt(6, 12);
    const d1 = randInt(1, 3);
    const d2 = randInt(1, 3);
    const arr = [m - d1, m, m + d2, m + d1 - d2];
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return {
      id,
      tierId: 'sma_w3',
      subStage,
      conceptLabel: 'Statistika: Rata-rata (Mean)',
      question: `Mean dari data ${shuffled.join(', ')} = ?`,
      answer: String(m),
      numericAnswer: m,
      choices: buildNumericChoices(m, [m + 1, m - 1, m + 2]),
      hint: `Jumlahkan semua angka, lalu bagi dengan banyaknya data (4).`,
      explanation: `(${shuffled.join(' + ')}) ÷ 4 = ${m * 4} ÷ 4 = ${m}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Kombinasi & Permutasi
    const bank = [
      { q: 'Nilai Kombinasi C(6, 2) = ?', ans: 15, d: [30, 12, 20], hint: 'C(6,2) = (6 × 5) ÷ (2 × 1).', exp: '6! / (2!4!) = (6×5)/2 = 15.' },
      { q: 'Nilai Permutasi P(5, 2) = ?', ans: 20, d: [10, 25, 15], hint: 'P(5,2) = 5! ÷ 3! = 5 × 4.', exp: '5! / (5-2)! = 5 × 4 = 20.' },
      { q: 'Nilai Kombinasi C(5, 3) = ?', ans: 10, d: [15, 20, 60], hint: 'C(5,3) sama dengan C(5,2) = (5 × 4) ÷ 2.', exp: '5! / (3!2!) = (5×4)/2 = 10.' },
      { q: 'Nilai Permutasi P(4, 3) = ?', ans: 24, d: [12, 4, 16], hint: 'P(4,3) = 4 × 3 × 2.', exp: '4! / 1! = 4 × 3 × 2 = 24.' },
    ];
    const p = bank[randInt(0, bank.length - 1)];
    return {
      id,
      tierId: 'sma_w3',
      subStage,
      conceptLabel: 'Permutasi & Kombinasi',
      question: p.q,
      answer: String(p.ans),
      numericAnswer: p.ans,
      choices: buildNumericChoices(p.ans, p.d),
      hint: p.hint,
      explanation: p.exp,
      allowsTyping: true,
    };
  }

  // Peluang kejadian
  const bank = [
    { q: 'Peluang muncul mata dadu genap pada 1 lemparan dadu = ?', ans: '1/2', d: ['1/3', '1/6', '2/3'], hint: 'Mata dadu genap ada 3 (2, 4, 6) dari total 6 sisi.', exp: 'P = 3/6 = 1/2.' },
    { q: '2 koin dilempar bersama. Peluang muncul 2 Gambar = ?', ans: '1/4', d: ['1/2', '3/4', '1/3'], hint: 'Ruang sampel 2 koin ada 4: {AA, AG, GA, GG}.', exp: 'Hanya 1 kejadian GG dari 4 kemungkinan, jadi P = 1/4.' },
    { q: 'Kantong berisi 3 bola merah & 7 biru. Peluang terambil merah = ?', ans: '3/10', d: ['3/7', '7/10', '1/3'], hint: 'Total bola = 3 + 7 = 10.', exp: 'P(Merah) = 3 / 10.' },
  ];
  const p = bank[randInt(0, bank.length - 1)];
  return {
    id,
    tierId: 'sma_w3',
    subStage: 3,
    conceptLabel: 'Peluang Kejadian',
    question: p.q,
    answer: p.ans,
    numericAnswer: null,
    choices: buildTextChoices(p.ans, p.d),
    hint: p.hint,
    explanation: p.exp,
    allowsTyping: false,
  };
}

// === JALUR SMA LANJUT 1 (KELAS 11): POLINOMIAL, LINGKARAN, VEKTOR ===
function genSmaS1(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    // Teorema Sisa: P(x) = x^2 + ax + b dibagi (x - k)
    const a = randInt(2, 5);
    const b = randInt(1, 7);
    const k = randInt(1, 4);
    const ans = k * k + a * k + b;
    return {
      id,
      tierId: 'sma_s1',
      subStage,
      conceptLabel: 'Teorema Sisa Polinomial',
      question: `Sisa P(x) = x² + ${a}x + ${b} dibagi (x - ${k}) = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [ans + k, ans - b, k * k - a * k + b]),
      hint: `Substitusikan x = ${k} ke dalam polinomial P(x).`,
      explanation: `P(${k}) = ${k}² + ${a}(${k}) + ${b} = ${k * k} + ${a * k} + ${b} = ${ans}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Jari-jari lingkaran (x - h)^2 + (y - k)^2 = r^2
    const r = randInt(3, 11);
    const h = randInt(1, 5);
    const k = randInt(1, 5);
    return {
      id,
      tierId: 'sma_s1',
      subStage,
      conceptLabel: 'Persamaan Lingkaran',
      question: `Jari-jari lingkaran (x - ${h})² + (y + ${k})² = ${r * r} adalah ?`,
      answer: String(r),
      numericAnswer: r,
      choices: buildNumericChoices(r, [r * r, r + 2, Math.max(1, r - 1)]),
      hint: `Bentuk baku lingkaran adalah (x - a)² + (y - b)² = r².`,
      explanation: `r² = ${r * r}, maka r = √${r * r} = ${r}.`,
      allowsTyping: true,
    };
  }

  // Dot product vektor 2D
  const u1 = randInt(2, 6);
  const u2 = randInt(1, 5);
  const v1 = randInt(1, 5);
  const v2 = randInt(2, 6);
  const dot = u1 * v1 + u2 * v2;
  return {
    id,
    tierId: 'sma_s1',
    subStage: 3,
    conceptLabel: 'Perkalian Skalar Vektor',
    question: `u = (${u1}, ${u2}) dan v = (${v1}, ${v2}). Nilai u · v = ?`,
    answer: String(dot),
    numericAnswer: dot,
    choices: buildNumericChoices(dot, [u1 * v2 + u2 * v1, u1 * v1 - u2 * v2, dot + 3]),
    hint: `Kalikan komponen seletak lalu jumlahkan: (u₁×v₁) + (u₂×v₂).`,
    explanation: `u · v = (${u1}×${v1}) + (${u2}×${v2}) = ${u1 * v1} + ${u2 * v2} = ${dot}.`,
    allowsTyping: true,
  };
}

// === JALUR SMA LANJUT 2 (KELAS 12): LIMIT, TURUNAN, INTEGRAL ===
function genSmaS2(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    // Limit (x^2 - a^2) / (x - a) saat x -> a = 2a
    const a = randInt(2, 9);
    const ans = 2 * a;
    return {
      id,
      tierId: 'sma_s2',
      subStage,
      conceptLabel: 'Limit Fungsi Aljabar',
      question: `lim (x→${a}) dari (x² - ${a * a}) / (x - ${a}) = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [a, a * a, ans + 2, 0]),
      hint: `Faktorkan pembilang menjadi (x - ${a})(x + ${a}) lalu coret (x - ${a}).`,
      explanation: `(x² - ${a * a})/(x - ${a}) = x + ${a}. Saat x → ${a}, nilainya ${a} + ${a} = ${ans}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Turunan f(x) = a*x^2 + b*x, cari f'(k)
    const a = randInt(2, 5);
    const b = randInt(2, 7);
    const k = randInt(1, 4);
    const ans = 2 * a * k + b;
    return {
      id,
      tierId: 'sma_s2',
      subStage,
      conceptLabel: 'Turunan Pertama Fungsi',
      question: `f(x) = ${a}x² + ${b}x. Nilai f'(${k}) = ?`,
      answer: String(ans),
      numericAnswer: ans,
      choices: buildNumericChoices(ans, [a * k * k + b * k, 2 * a + b, ans + 2]),
      hint: `Turunkan pangkat dulu: f'(x) = ${2 * a}x + ${b}, lalu masukkan x = ${k}.`,
      explanation: `f'(x) = ${2 * a}x + ${b} → f'(${k}) = ${2 * a}(${k}) + ${b} = ${ans}.`,
      allowsTyping: true,
    };
  }

  // Integral tentu ∫_0^b (c * x^2) dx = (c/3)*b^3 (pilih c kelipatan 3)
  const k = randInt(1, 3);
  const c = 3 * k;
  const upper = randInt(2, 3);
  const ans = k * Math.pow(upper, 3);
  return {
    id,
    tierId: 'sma_s2',
    subStage: 3,
    conceptLabel: 'Integral Tentu',
    question: `∫₀^${upper} ${c}x² dx = ?`,
    answer: String(ans),
    numericAnswer: ans,
    choices: buildNumericChoices(ans, [c * upper * upper, ans + k, ans * 2]),
    hint: `Integral dari ${c}x² adalah ${k}x³, lalu hitung batas atas ${upper} dikurangi batas bawah 0.`,
    explanation: `[${k}x³]₀^${upper} = ${k}(${upper}³) - 0 = ${k} × ${Math.pow(upper, 3)} = ${ans}.`,
    allowsTyping: true,
  };
}

// === JALUR SMK 1 (KELAS 10-11): BUNGA, DISKON, PAJAK, LABA ===
function genSmkK1(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    // Bunga tunggal dalam ribuan / jutaan
    const modal = randInt(2, 8) * 100; // dalam ribu
    const rate = [5, 10, 12][randInt(0, 2)];
    const years = randInt(2, 3);
    const interest = (modal * rate * years) / 100;
    return {
      id,
      tierId: 'smk_k1',
      subStage,
      conceptLabel: 'Bunga Tunggal',
      question: `Modal ${modal}rb, bunga ${rate}%/thn selama ${years} thn. Bunga = ? rb`,
      answer: String(interest),
      numericAnswer: interest,
      choices: buildNumericChoices(interest, [interest / years, modal + interest, interest + 20]),
      hint: `Rumus bunga tunggal: Modal × Suku Bunga × Lama (tahun).`,
      explanation: `B = ${modal} × ${rate}% × ${years} = ${interest} ribu.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Diskon & PPN
    const price = randInt(2, 9) * 50; // dalam ribu
    const disc = [10, 20, 30][randInt(0, 2)];
    const finalPrice = price - (price * disc) / 100;
    return {
      id,
      tierId: 'smk_k1',
      subStage,
      conceptLabel: 'Diskon Niaga',
      question: `Harga ${price}rb didiskon ${disc}%. Harga bayar = ? rb`,
      answer: String(finalPrice),
      numericAnswer: finalPrice,
      choices: buildNumericChoices(finalPrice, [(price * disc) / 100, price - disc, finalPrice + 10]),
      hint: `Hitung potongan (${disc}% × ${price}), lalu kurangkan dari harga awal.`,
      explanation: `Potongan = ${(price * disc) / 100}rb, sehingga harga bayar = ${price} - ${(price * disc) / 100} = ${finalPrice}rb.`,
      allowsTyping: true,
    };
  }

  // Bunga majemuk 2 periode
  const modal = [100, 200, 500][randInt(0, 2)];
  const ans = Math.round(modal * 1.1 * 1.1);
  return {
    id,
    tierId: 'smk_k1',
    subStage: 3,
    conceptLabel: 'Bunga Majemuk',
    question: `Modal ${modal}rb bunga majemuk 10%/thn selama 2 thn = ? rb`,
    answer: String(ans),
    numericAnswer: ans,
    choices: buildNumericChoices(ans, [Math.round(modal * 1.2), modal + 20, ans + 10]),
    hint: `Gunakan M₂ = M₀ × (1 + 0.1)² = M₀ × 1.21.`,
    explanation: `Tahun 1 = ${Math.round(modal * 1.1)}rb. Tahun 2 = ${Math.round(modal * 1.1)} × 1.1 = ${ans}rb.`,
    allowsTyping: true,
  };
}

// === JALUR SMK 2 (KELAS 11-12): PROGRAM LINEAR, LOGIKA, SKALA TEKNIK ===
function genSmkK2(subStage: number): MathQuestion {
  const id = makeId();
  if (subStage === 1) {
    // Nilai optimum titik pojok program linear
    const a = randInt(3, 6);
    const b = randInt(2, 5);
    const p1: [number, number] = [randInt(2, 5), randInt(1, 4)];
    const p2: [number, number] = [randInt(1, 3), randInt(4, 7)];
    const v1 = a * p1[0] + b * p1[1];
    const v2 = a * p2[0] + b * p2[1];
    const maxVal = Math.max(v1, v2);
    return {
      id,
      tierId: 'smk_k2',
      subStage,
      conceptLabel: 'Program Linear: Nilai Maksimum',
      question: `Maksimum f(x,y) = ${a}x + ${b}y di titik (${p1[0]},${p1[1]}) & (${p2[0]},${p2[1]}) = ?`,
      answer: String(maxVal),
      numericAnswer: maxVal,
      choices: buildNumericChoices(maxVal, [Math.min(v1, v2), maxVal + a, maxVal - b]),
      hint: `Hitung nilai f(x,y) di kedua titik, lalu pilih hasil terbesar.`,
      explanation: `Titik (${p1[0]},${p1[1]}) = ${v1}, Titik (${p2[0]},${p2[1]}) = ${v2}. Nilai maksimum = ${maxVal}.`,
      allowsTyping: true,
    };
  }

  if (subStage === 2) {
    // Logika Matematika SMK
    const bank = [
      { q: 'Negasi dari pernyataan "Semua siswa lulus" adalah...', ans: 'Ada siswa tidak lulus', d: ['Semua siswa tidak lulus', 'Tidak ada siswa lulus', 'Semua siswa rajin'], hint: 'Negasi kuantor universal (Semua) menjadi kuantor eksistensial (Ada/Beberapa ... tidak).', exp: 'Ingkaran "Semua p" adalah "Ada yang tidak p".' },
      { q: 'Jika p = Benar dan q = Salah, nilai kebenaran (p → q) adalah...', ans: 'Salah', d: ['Benar', 'Ragu', 'Tidak Terdefinisi'], hint: 'Implikasi p → q hanya bernilai Salah jika p Benar dan q Salah.', exp: 'B → S bernilai Salah (S).' },
      { q: 'Kontraposisi dari implikasi (p → q) adalah...', ans: '~q → ~p', d: ['q → p', '~p → ~q', 'p ∧ ~q'], hint: 'Tukar posisi p dan q, lalu negasikan keduanya.', exp: 'Kontraposisi dari p → q adalah ~q → ~p.' },
    ];
    const p = bank[randInt(0, bank.length - 1)];
    return {
      id,
      tierId: 'smk_k2',
      subStage,
      conceptLabel: 'Logika Matematika',
      question: p.q,
      answer: p.ans,
      numericAnswer: null,
      choices: buildTextChoices(p.ans, p.d),
      hint: p.hint,
      explanation: p.exp,
      allowsTyping: false,
    };
  }

  // Skala gambar teknik
  const scaleDenom = [100, 200, 500][randInt(0, 2)];
  const mapCm = randInt(3, 9);
  const actualMeters = (mapCm * scaleDenom) / 100;
  return {
    id,
    tierId: 'smk_k2',
    subStage: 3,
    conceptLabel: 'Skala Gambar Teknik',
    question: `Skala 1:${scaleDenom}, panjang denah ${mapCm} cm. Panjang asli = ? m`,
    answer: String(actualMeters),
    numericAnswer: actualMeters,
    choices: buildNumericChoices(actualMeters, [actualMeters * 10, actualMeters * 2, mapCm]),
    hint: `Kalikan ${mapCm} cm dengan ${scaleDenom}, lalu bagi 100 untuk mengubah cm ke meter.`,
    explanation: `${mapCm} × ${scaleDenom} = ${mapCm * scaleDenom} cm = ${actualMeters} meter.`,
    allowsTyping: true,
  };
}

export function generateMathQuestion(tierId: string, killsInTier: number, isBoss: boolean): MathQuestion {
  let subStage = 1;
  if (isBoss) {
    subStage = Math.random() > 0.35 ? 3 : 2;
  } else if (killsInTier >= 2) {
    subStage = Math.random() > 0.4 ? 3 : 2;
  } else if (killsInTier >= 1) {
    subStage = Math.random() > 0.45 ? 2 : 1;
  }

  switch (tierId) {
    case 'sd_1':
      return genSd1(subStage);
    case 'sd_2':
      return genSd2(subStage);
    case 'sd_3':
      return genSd3(subStage);
    case 'smp_4':
      return genSmp4(subStage);
    case 'sma_w1':
      return genSmaW1(subStage);
    case 'sma_w2':
      return genSmaW2(subStage);
    case 'sma_w3':
      return genSmaW3(subStage);
    case 'sma_s1':
      return genSmaS1(subStage);
    case 'sma_s2':
      return genSmaS2(subStage);
    case 'smk_k1':
      return genSmkK1(subStage);
    case 'smk_k2':
      return genSmkK2(subStage);
    default:
      return genSd1(1);
  }
}
