const STORAGE_KEY = "little_sprouts_math_v12";
    const QUESTIONS_PER_LEVEL = 20;
    const MAX_HISTORY_PER_NAME = 3;
    const MAX_AUDIT_TRAIL = 200;
    const QUALITY_GATE_MIN_ACC = 70;
    const MAX_FAILED_ATTEMPTS = 3;
    const COOLDOWN_SECONDS = 15;
    const AGES = ["2-3", "4-5", "6-8", "8-10", "11"];
    const LEVELS = ["easy", "medium", "hard"];
    const LOCALE_MAP = { id: "id-ID", en: "en-US", es: "es-ES", zh: "zh-CN" };
    const SPEECH_LOCALE_MAP = { id: "id-ID", en: "en-US", es: "es-ES", zh: "zh-CN" };
    const TOKENS = ["🍎", "⭐", "🦋", "🌸", "🐢", "🎈"];
    const OP_ORDER = ["add", "sub", "mul", "div"];
    const OP_SYM = { add: "+", sub: "−", mul: "×", div: "÷" };

    const CULTURAL_STORIES_BY_AGE = {
      id: {
        "2-3": [
          { tag: "PAUD · Mainan Kayu", tpl: (a, sym, b) => `Adik memegang ${a} mainan kayu ${sym} ${b} mainan kayu di tikar.` },
          { tag: "PAUD · Kue Bantal", tpl: (a, sym, b) => `Ada ${a} kue bantal ${sym} ${b} kue bantal di piring rotan.` }
        ],
        "4-5": [
          { tag: "TK · Lampion Desa", tpl: (a, sym, b) => `Anak-anak menggantung ${a} lampion kertas ${sym} ${b} lampion di balai.` },
          { tag: "TK · Wayang Kertas", tpl: (a, sym, b) => `Di kelas seni, ada ${a} wayang kertas ${sym} ${b} wayang kertas.` }
        ],
        "6-8": [
          { tag: "SD Awal · Batik Nusantara", tpl: (a, sym, b) => `Pengrajin batik di Pekalongan menyiapkan ${a} kain ${sym} ${b} kain untuk pameran.` },
          { tag: "SD Awal · Pasar Rakyat", tpl: (a, sym, b) => `Di pasar tradisional, Ibu Sari menata ${a} keranjang buah ${sym} ${b} keranjang.` }
        ],
        "8-10": [
          { tag: "SD Lanjut · Festival Subak", tpl: (a, sym, b) => `Kelompok tani mencatat ${a} petak sawah ${sym} ${b} petak pada jadwal irigasi.` },
          { tag: "SD Lanjut · Sanggar Tari", tpl: (a, sym, b) => `Sanggar budaya menyiapkan ${a} set kostum ${sym} ${b} set untuk pentas daerah.` }
        ],
        "11": [
          { tag: "Pra-SMP · Koperasi Batik", tpl: (q) => `Koperasi tenun menargetkan nilai x pada persamaan ${q.equation} untuk menyeimbangkan kuota kain motif daerah.` },
          { tag: "Pra-SMP · Angklung & Harmoni", tpl: (q) => `Koordinator sanggar menghitung variabel x dari ${q.equation} agar jumlah nada bambu sesuai aransemen.` },
          { tag: "Pra-SMP · Pameran Kuliner", tpl: (q) => `Panitia bazar kuliner menyelesaikan ${q.equation} untuk menentukan jumlah paket oleh-oleh khas daerah (x).` }
        ]
      },
      en: {
        "2-3": [{ tag: "Toddler · Wood Blocks", tpl: (a, sym, b) => `${a} wooden blocks ${sym} ${b} blocks on the mat.` }],
        "4-5": [{ tag: "Preschool · Lanterns", tpl: (a, sym, b) => `${a} paper lanterns ${sym} ${b} lanterns in the hall.` }],
        "6-8": [{ tag: "Early · Woven Craft", tpl: (a, sym, b) => `Weavers prepared ${a} textiles ${sym} ${b} textiles for the fair.` }],
        "8-10": [{ tag: "Upper · Harvest Guild", tpl: (a, sym, b) => `Farmers logged ${a} terraces ${sym} ${b} terraces for irrigation.` }],
        "11": [{ tag: "Age 11 · Guild Algebra", tpl: (q) => `Cultural guild balance: solve ${q.equation} to find x for the festival batch.` }]
      },
      es: {
        "2-3": [{ tag: "Inicial · Bloques", tpl: (a, sym, b) => `${a} bloques ${sym} ${b} bloques.` }],
        "4-5": [{ tag: "Preescolar · Faroles", tpl: (a, sym, b) => `${a} faroles ${sym} ${b} faroles.` }],
        "6-8": [{ tag: "Primaria · Telares", tpl: (a, sym, b) => `${a} tejidos ${sym} ${b} tejidos.` }],
        "8-10": [{ tag: "Intermedio · Huerta", tpl: (a, sym, b) => `${a} parcelas ${sym} ${b} parcelas.` }],
        "11": [{ tag: "11 años · Álgebra", tpl: (q) => `Resuelve ${q.equation} para hallar x en el taller cultural.` }]
      },
      zh: {
        "2-3": [{ tag: "启蒙 · 积木", tpl: (a, sym, b) => `${a} 块积木 ${sym} ${b} 块。` }],
        "4-5": [{ tag: "学前 · 灯笼", tpl: (a, sym, b) => `${a} 盏灯笼 ${sym} ${b} 盏。` }],
        "6-8": [{ tag: "低龄 · 织物", tpl: (a, sym, b) => `${a} 件织物 ${sym} ${b} 件。` }],
        "8-10": [{ tag: "中高龄 · 梯田", tpl: (a, sym, b) => `${a} 块梯田 ${sym} ${b} 块。` }],
        "11": [{ tag: "11岁 · 代数故事", tpl: (q) => `民俗工坊计算：解方程 ${q.equation} 求 x。` }]
      }
    };

    const TOPIC_LABELS = {
      add: "Penjumlahan (+)",
      sub: "Pengurangan (−)",
      mul: "Perkalian (×)",
      div: "Pembagian (÷)",
      algebra: "Aljabar Linear (x)",
      geo_rectArea: "Geometri: Luas Persegi Panjang",
      geo_rectPerim: "Geometri: Keliling Persegi Panjang",
      geo_triArea: "Geometri: Luas Segitiga",
      geo_boxVol: "Geometri: Volume Balok",
      geo_cubeVol: "Geometri: Volume Kubus",
      geo_cubeSurf: "Geometri: Luas Permukaan Kubus",
      geo_cylVol: "Geometri: Volume Tabung"
    };

    const I18N = {
      id: {
        htmlLang: "id",
        title: "Studio Matematika Tunas Muda",
        subtitle: "Aritmetika · Cerita Budaya Lokal · Aksesibilitas · Rantai Audit SHA-256",
        modeArith: "Mode: Aritmetika & Aljabar",
        modeGeo: "Mode: Bangun & Ruang",
        historyBtn: (n) => `Histori (${n})`,
        auditBtn: (n) => `Audit Trail (${n})`,
        clear: "Hapus Penyimpanan",
        levelEasy: "Mudah",
        levelMedium: "Menengah",
        levelHard: "Lanjutan",
        progress: "Soal",
        stars: "Bintang",
        solved: "Dikerjakan",
        streak: "Runtunan",
        timer: "Kilat",
        throughput: "Laju Jawab",
        qualityGate: "Standar Kualitas",
        gatePass: (acc) => `MEMENUHI (${acc}%)`,
        gateWarn: (acc) => `PERLU EVALUASI (${acc}%)`,
        autoAdvance: "Lanjut Otomatis (saat Memenuhi)",
        recapThroughput: "Laju Jawab",
        recapGate: "Standar Kualitas",
        recapStopResume: "Jeda / Lanjut",
        recapCompliance: "Kepatuhan Histori",
        recapSigTs: "Waktu TTD",
        complianceOk: "PATUH (≤3/nama)",
        complianceWarn: "PERIKSA BATAS",
        reviewBadge: "Sesi Pengulangan",
        reviewReady: (count, name) => `Pemicu aktif (3 histori "${name}"): ${count} butir evaluasi terakhir siap diulang.`,
        reviewNotTriggered: (count, name) => `Memerlukan 3 histori untuk "${name}" sebagai pemicu pengulangan (butir salah: ${count}).`,
        startReview: "Mulai Sesi Pengulangan",
        exitReview: "Keluar Pengulangan",
        reviewDone: "Sesi pengulangan selesai. Kembali ke bank soal utama.",
        opNames: { add: "Penjumlahan (+)", sub: "Pengurangan (−)", mul: "Perkalian (×)", div: "Pembagian (÷)" },
        algName: "Aljabar Linear (Cari x)",
        geoNames: {
          rectArea: "Luas Persegi Panjang",
          rectPerim: "Keliling Persegi Panjang",
          triArea: "Luas Segitiga",
          boxVol: "Volume Balok",
          cubeVol: "Volume Kubus",
          cubeSurf: "Luas Permukaan Kubus",
          cylVol: "Volume Tabung (π≈3)"
        },
        shapeLabels: { rect: "Persegi Panjang (2D)", tri: "Segitiga (2D)", circle: "Lingkaran (2D)", box: "Balok (3D)", cube: "Kubus (3D)", cylinder: "Tabung (3D)" },
        questionPrompt: (idx, a, sym, b) => `Soal ${idx}: Berapa hasil dari ${a} ${sym} ${b}?`,
        algPrompt: (idx, eq) => `Soal ${idx}: Tentukan nilai x dari ${eq}`,
        algSub: "Selesaikan persamaan linear sederhana untuk memperoleh nilai x.",
        geoPrompt: (idx, label, dims) => `Soal ${idx}: Hitung ${label} dengan ${dims}.`,
        visualSub: "Ilustrasi visual objek (maksimal 24 ikon tampil agar tetap rapi)",
        geoSub: "Ilustrasi bangun datar & bangun ruang (8–10 & 11 fokus geometri & pengukuran)",
        hintBtn: "Petunjuk Konsep",
        hintText: (q, age) => age === "2-3" ? `Tahap 2–3: Hitung objek ${q.token} secara berurutan (${q.a} ${OP_SYM[q.op]} ${q.b}).` : `Strategi: Evaluasi ${q.a} ${OP_SYM[q.op]} ${q.b} menggunakan pengelompokan visual.`,
        algHint: (q) => `Langkah aljabar (${q.equation}): ${q.stepHint}.`,
        geoHint: (q) => `Rumus ${q.label}: ${q.formula}.`,
        gameToggleStart: "Mulai Kilat",
        gameToggleStop: "Hentikan",
        resumeBtn: "Lanjutkan",
        stoppedBadge: "Sesi Dijeda",
        prevBtn: "Sebelumnya",
        nextBtn: "Berikutnya",
        ok: "Jawaban tepat. Tercatat pada histori, peta kompetensi, dan rantai audit.",
        err: "Jawaban belum tepat. Tercatat pada peta kesalahan, antrean ulang, dan rantai audit.",
        stoppedMsg: "Sesi dijeda. Status terakhir tersimpan untuk laporan dan sertifikat.",
        resumedMsg: "Sesi dilanjutkan.",
        learnTitle: "Strategi Pembelajaran Bertahap",
        learnDesc: "2–3 penghitungan objek; 4–5 pengelompokan; 6–8 perkalian, pembagian & nilai tempat; 8–10 geometri bertingkat; 11 aljabar linear & soal cerita.",
        playTitle: "Tantangan Kilat (60 Detik)",
        playDesc: "Selesaikan soal sebanyak mungkin sebelum waktu berakhir.",
        startSprint: "Mulai Tantangan 60d",
        sprintScore: (s, best) => `Skor Kilat: ${s} | Terbaik: ${best}`,
        exploreTitle: "Laboratorium Nilai Tempat & Pola",
        exploreNumLabel: "Angka (0–99):",
        tensLabel: "Puluhan",
        onesLabel: "Satuan",
        newPattern: "Pola Baru",
        simTitle: "Simulator Blok & Kelompok (+, −, ×)",
        geoLabTitle: "Kalkulator Bangun Datar & Bangun Ruang (8–10 & 11)",
        geoP: "p / alas / r:",
        geoL: "l / tinggi:",
        geoT: "t (3D):",
        geoAreaLbl: "Luas / Luas Permukaan",
        geoPerimLbl: "Keliling",
        geoVolLbl: "Volume (π≈3,14)",
        certHeading: "Sertifikat Capaian",
        nameLabel: "Nama Peserta Didik",
        namePlaceholder: "Masukkan nama lengkap peserta didik",
        birthYearLabel: "Tahun Lahir (Wajib)",
        applyBirthYear: "Terapkan",
        birthModalTitle: "Verifikasi Tahun Lahir",
        birthModalDesc: "Masukkan tahun lahir peserta didik agar tingkat soal menyesuaikan usia secara otomatis.",
        saveBirthModal: "Simpan & Mulai",
        birthInvalid: (maxYear) => `Masukkan tahun lahir valid antara 1900 dan ${maxYear}.`,
        birthApplied: (year, age) => `Tahun lahir ${year} diterapkan (kelompok usia ${age}).`,
        sigLabel: "Tanda Tangan Digital (Luring)",
        sigSaved: "Tanda tangan tersimpan luring",
        sigEmpty: "Belum ada tanda tangan digital",
        sigTsPrefix: (ts) => `Waktu TTD: ${ts}`,
        clearSig: "Hapus TTD",
        sigPrintLabel: "Tanda Tangan Digital (Luring)",
        lblLastAction: "Aktivitas Terakhir Tercatat",
        initialAction: "Belum ada aktivitas latihan",
        actAnswered: (lvl, idx, ok) => `Menjawab ${lvl} Soal #${idx} (${ok ? "Tepat" : "Belum Tepat"})`,
        actStopped: (lvl, idx) => `Menjeda pada ${lvl} Soal #${idx}`,
        actResumed: (lvl, idx) => `Melanjutkan ${lvl} Soal #${idx}`,
        actSprintEnd: (score) => `Mengakhiri Tantangan Kilat (Skor ${score})`,
        actCleared: "Menghapus penyimpanan lokal dan histori",
        printPdf: "Cetak / Simpan PDF",
        downloadJpg: "Unduh JPG",
        storageNote: "Dilengkapi audio, cerita budaya per usia (termasuk 11 thn), skala teks, rantai audit SHA-256, jeda 3x gagal (15 detik), dan preview PDF/JPG.",
        needName: "Masukkan nama peserta didik sebelum mengekspor sertifikat.",
        cleared: "Penyimpanan lokal dan histori telah dibersihkan.",
        unnamed: "Peserta Didik",
        certTitle: "Sertifikat Capaian Matematika",
        presented: "Diberikan kepada",
        certBody: (age, levelLabel, attempted, uniqueSolved, acc, stars, lastAction, stopCnt, resumeCnt, sigTs) =>
          `Capaian latihan matematika (Usia ${age}, Tingkat ${levelLabel}), ${attempted} percobaan (${uniqueSolved} butir tuntas, akurasi ${acc}%), ${stars} bintang, Jeda/Lanjut: ${stopCnt}/${resumeCnt}, TTD: ${sigTs}. Aktivitas terakhir: ${lastAction}.`,
        certDate: (date, ip, tz) => `Tanggal: ${date} · IP: ${ip} · Zona: ${tz}`,
        historyTitle: "Histori Pengerjaan (Maks 3 / Nama)",
        auditTitle: "Audit Trail Berantai (Seq, Hash SHA-256 & Zona Waktu)",
        closeBtn: "Tutup",
        clearAudit: "Bersihkan Audit Trail",
        th: ["Waktu", "Nama", "Usia", "Tingkat", "Soal", "Jawaban", "Status", "IP"],
        okTag: "Tepat",
        errTag: "Belum Tepat"
      },
      en: {
        htmlLang: "en",
        title: "Little Sprouts Math Studio",
        subtitle: "Arithmetic · Cultural Stories · Accessibility · Hash Chain Audit",
        modeArith: "Mode: Arithmetic & Algebra",
        modeGeo: "Mode: Shapes & Solids",
        historyBtn: (n) => `History (${n})`,
        auditBtn: (n) => `Audit Trail (${n})`,
        clear: "Clear Storage",
        levelEasy: "Foundation",
        levelMedium: "Intermediate",
        levelHard: "Advanced",
        progress: "Item", stars: "Stars", solved: "Attempts", streak: "Streak", timer: "Sprint",
        throughput: "Throughput", qualityGate: "Quality Gate",
        gatePass: (acc) => `PASS (${acc}%)`, gateWarn: (acc) => `REVIEW (${acc}%)`,
        autoAdvance: "Auto Advance (on PASS)",
        recapThroughput: "Throughput", recapGate: "Quality Gate", recapStopResume: "Pause / Resume", recapCompliance: "History Limit", recapSigTs: "Sig Time",
        complianceOk: "COMPLIANT (≤3)", complianceWarn: "CHECK LIMIT",
        reviewBadge: "Review Session",
        reviewReady: (count, name) => `Triggered (3 records for "${name}"): ${count} missed item(s) ready.`,
        reviewNotTriggered: (count, name) => `Requires 3 records for "${name}" (missed: ${count}).`,
        startReview: "Start Review", exitReview: "Exit Review", reviewDone: "Review completed.",
        opNames: { add: "Addition (+)", sub: "Subtraction (−)", mul: "Multiplication (×)", div: "Division (÷)" },
        algName: "Linear Algebra (Solve x)",
        geoNames: { rectArea: "Rectangle Area", rectPerim: "Rectangle Perimeter", triArea: "Triangle Area", boxVol: "Cuboid Volume", cubeVol: "Cube Volume", cubeSurf: "Cube Surface Area", cylVol: "Cylinder Volume (π≈3)" },
        shapeLabels: { rect: "Rectangle (2D)", tri: "Triangle (2D)", circle: "Circle (2D)", box: "Cuboid (3D)", cube: "Cube (3D)", cylinder: "Cylinder (3D)" },
        questionPrompt: (idx, a, sym, b) => `Item ${idx}: Calculate ${a} ${sym} ${b}.`,
        algPrompt: (idx, eq) => `Item ${idx}: Solve for x in ${eq}.`,
        algSub: "Solve the linear equation.",
        geoPrompt: (idx, label, dims) => `Item ${idx}: Compute ${label} (${dims}).`,
        visualSub: "Visual object aid (up to 24 icons)", geoSub: "2D shapes & 3D solids visual",
        hintBtn: "Concept Hint",
        hintText: (q) => `Strategy: ${q.a} ${OP_SYM[q.op]} ${q.b}.`,
        algHint: (q) => `Step (${q.equation}): ${q.stepHint}.`,
        geoHint: (q) => `Formula: ${q.formula}.`,
        gameToggleStart: "Start Sprint", gameToggleStop: "Pause", resumeBtn: "Resume", stoppedBadge: "Paused",
        prevBtn: "Previous", nextBtn: "Next",
        ok: "Correct.", err: "Incorrect.", stoppedMsg: "Session paused.", resumedMsg: "Session resumed.",
        learnTitle: "Progressive Learning Framework", learnDesc: "Age-calibrated stories, geometry, and linear algebra.",
        playTitle: "60-Second Sprint", playDesc: "Answer accurately before the timer expires.", startSprint: "Start 60s Sprint",
        sprintScore: (s, best) => `Sprint: ${s} | Best: ${best}`,
        exploreTitle: "Place Value & Pattern Lab", exploreNumLabel: "Number (0–99):", tensLabel: "Tens", onesLabel: "Ones", newPattern: "New Pattern",
        simTitle: "Block Simulator (+, −, ×)", geoLabTitle: "2D & 3D Calculator", geoP: "l / base / r:", geoL: "w / h:", geoT: "h (3D):",
        geoAreaLbl: "Area / Surface", geoPerimLbl: "Perimeter", geoVolLbl: "Volume (π≈3.14)",
        certHeading: "Achievement Certificate", nameLabel: "Learner Name", namePlaceholder: "Enter learner full name",
        birthYearLabel: "Birth Year (Required)", applyBirthYear: "Apply",
        birthModalTitle: "Birth Year Verification", birthModalDesc: "Enter birth year to calibrate age-appropriate items.", saveBirthModal: "Save & Continue",
        birthInvalid: (maxYear) => `Enter a valid year between 1900 and ${maxYear}.`, birthApplied: (year, age) => `Birth year ${year} applied (age ${age}).`,
        sigLabel: "Digital Signature (Offline)", sigSaved: "Saved offline", sigEmpty: "No signature", sigTsPrefix: (ts) => `Sig time: ${ts}`,
        clearSig: "Clear", sigPrintLabel: "Digital Signature (Offline)", lblLastAction: "Last Recorded Action", initialAction: "No practice activity yet",
        actAnswered: (lvl, idx, ok) => `Answered ${lvl} #${idx} (${ok ? "Correct" : "Incorrect"})`, actStopped: (lvl, idx) => `Paused at ${lvl} #${idx}`,
        actResumed: (lvl, idx) => `Resumed ${lvl} #${idx}`, actSprintEnd: (score) => `Ended Sprint (${score})`, actCleared: "Cleared local storage & history",
        printPdf: "Print / PDF", downloadJpg: "Download JPG",
        storageNote: "Includes age-specific stories, font scaling, SHA-256 audit chain, and preview export.",
        needName: "Enter learner name before exporting.", cleared: "Local storage cleared.", unnamed: "Learner",
        certTitle: "Certificate of Achievement", presented: "Awarded to",
        certBody: (age, levelLabel, attempted, uniqueSolved, acc, stars, lastAction, stopCnt, resumeCnt, sigTs) =>
          `Math practice (${age}, ${levelLabel}), ${attempted} attempts (${uniqueSolved} completed, ${acc}%), ${stars} stars, Pause/Resume: ${stopCnt}/${resumeCnt}, Sig: ${sigTs}. Last: ${lastAction}.`,
        certDate: (date, ip, tz) => `Date: ${date} · IP: ${ip} · ${tz}`,
        historyTitle: "Attempt History (Max 3 / Name)", auditTitle: "Chained Audit Trail (Seq, SHA-256 & TZ)",
        closeBtn: "Close", clearAudit: "Clear Audit",
        th: ["Time", "Name", "Age", "Level", "Item", "Answer", "Status", "IP"], okTag: "Correct", errTag: "Incorrect"
      },
      es: {
        htmlLang: "es", title: "Estudio Matemático Brotes", subtitle: "Aritmética · Relatos Culturales · Accesibilidad · Cadena Hash",
        modeArith: "Modo: Aritmética y Álgebra", modeGeo: "Modo: Figuras y Cuerpos",
        historyBtn: (n) => `Historial (${n})`, auditBtn: (n) => `Auditoría (${n})`, clear: "Borrar Almacenamiento",
        levelEasy: "Básico", levelMedium: "Intermedio", levelHard: "Avanzado",
        progress: "Ítem", stars: "Estrellas", solved: "Intentos", streak: "Racha", timer: "Sprint",
        throughput: "Rendimiento", qualityGate: "Control Calidad", gatePass: (acc) => `APTO (${acc}%)`, gateWarn: (acc) => `REVISAR (${acc}%)`,
        autoAdvance: "Avance auto (si APTO)", recapThroughput: "Rendimiento", recapGate: "Calidad", recapStopResume: "Pausa / Seguir", recapCompliance: "Límite Hist.", recapSigTs: "Hora Firma",
        complianceOk: "CUMPLE (≤3)", complianceWarn: "REVISAR", reviewBadge: "Repaso",
        reviewReady: (count, name) => `Activado (${name}): ${count} error(es).`, reviewNotTriggered: (count, name) => `Requiere 3 registros para ${name} (${count}).`,
        startReview: "Iniciar Repaso", exitReview: "Salir", reviewDone: "Repaso completado.",
        opNames: { add: "Suma (+)", sub: "Resta (−)", mul: "Multiplicación (×)", div: "División (÷)" }, algName: "Álgebra Lineal (x)",
        geoNames: { rectArea: "Área Rectángulo", rectPerim: "Perímetro Rectángulo", triArea: "Área Triángulo", boxVol: "Volumen Prisma", cubeVol: "Volumen Cubo", cubeSurf: "Área Cubo", cylVol: "Volumen Cilindro" },
        shapeLabels: { rect: "Rectángulo (2D)", tri: "Triángulo (2D)", circle: "Círculo (2D)", box: "Prisma (3D)", cube: "Cubo (3D)", cylinder: "Cilindro (3D)" },
        questionPrompt: (idx, a, sym, b) => `Ítem ${idx}: ${a} ${sym} ${b}.`, algPrompt: (idx, eq) => `Ítem ${idx}: Resuelve ${eq}.`, algSub: "Ecuación lineal.",
        geoPrompt: (idx, label, dims) => `Ítem ${idx}: ${label} (${dims}).`, visualSub: "Apoyo visual", geoSub: "Figuras 2D y 3D",
        hintBtn: "Pista", hintText: (q) => `${q.a} ${OP_SYM[q.op]} ${q.b}.`, algHint: (q) => q.stepHint, geoHint: (q) => q.formula,
        gameToggleStart: "Iniciar", gameToggleStop: "Pausar", resumeBtn: "Reanudar", stoppedBadge: "Pausado",
        prevBtn: "Anterior", nextBtn: "Siguiente", ok: "Correcto.", err: "Incorrecto.", stoppedMsg: "Sesión pausada.", resumedMsg: "Sesión reanudada.",
        learnTitle: "Aprendizaje Progresivo", learnDesc: "Relatos por edad.", playTitle: "Reto 60s", playDesc: "Responde antes de que termine el tiempo.", startSprint: "Iniciar 60s",
        sprintScore: (s, best) => `Sprint: ${s} | Mejor: ${best}`, exploreTitle: "Valor Posicional", exploreNumLabel: "Número (0–99):", tensLabel: "Decenas", onesLabel: "Unidades", newPattern: "Nuevo Patrón",
        simTitle: "Simulador (+, −, ×)", geoLabTitle: "Calculadora 2D y 3D", geoP: "l / base / r:", geoL: "a / h:", geoT: "h (3D):",
        geoAreaLbl: "Área", geoPerimLbl: "Perímetro", geoVolLbl: "Volumen",
        certHeading: "Certificado", nameLabel: "Nombre", namePlaceholder: "Nombre completo", birthYearLabel: "Año de nacimiento", applyBirthYear: "Aplicar",
        birthModalTitle: "Año de nacimiento", birthModalDesc: "Ingrese el año de nacimiento.", saveBirthModal: "Guardar",
        birthInvalid: (maxYear) => `Entre 1900 y ${maxYear}.`, birthApplied: (year, age) => `Año ${year} (${age}).`,
        sigLabel: "Firma Digital", sigSaved: "Guardada", sigEmpty: "Sin firma", sigTsPrefix: (ts) => `Hora: ${ts}`, clearSig: "Borrar", sigPrintLabel: "Firma Digital",
        lblLastAction: "Última acción", initialAction: "Sin acciones", actAnswered: (lvl, idx, ok) => `${lvl} #${idx} (${ok ? "OK" : "Error"})`,
        actStopped: (lvl, idx) => `Pausa ${lvl} #${idx}`, actResumed: (lvl, idx) => `Reanudado ${lvl} #${idx}`, actSprintEnd: (score) => `Fin Sprint (${score})`, actCleared: "Borrado",
        printPdf: "Imprimir / PDF", downloadJpg: "Descargar JPG", storageNote: "Auditoría encadenada y vista previa.",
        needName: "Ingrese el nombre.", cleared: "Almacenamiento borrado.", unnamed: "Estudiante",
        certTitle: "Certificado de Logro", presented: "Otorgado a",
        certBody: (age, levelLabel, attempted, uniqueSolved, acc, stars, lastAction, stopCnt, resumeCnt, sigTs) =>
          `${age}, ${levelLabel}, ${attempted} intentos (${uniqueSolved}, ${acc}%), ${stars} estrellas, Pausa/Seguir: ${stopCnt}/${resumeCnt}, Firma: ${sigTs}. Última: ${lastAction}.`,
        certDate: (date, ip, tz) => `Fecha: ${date} · IP: ${ip} · ${tz}`, historyTitle: "Historial (Máx 3)", auditTitle: "Auditoría Encadenada",
        closeBtn: "Cerrar", clearAudit: "Limpiar", th: ["Hora", "Nombre", "Edad", "Nivel", "Ítem", "Resp.", "Estado", "IP"], okTag: "OK", errTag: "Error"
      },
      zh: {
        htmlLang: "zh-CN", title: "萌芽数学启蒙工作室", subtitle: "运算 · 本土文化题库 · 无障碍缩放 · 哈希审计链",
        modeArith: "模式：四则运算与代数", modeGeo: "模式：图形与立体",
        historyBtn: (n) => `历史 (${n})`, auditBtn: (n) => `审计 (${n})`, clear: "清除存储",
        levelEasy: "基础", levelMedium: "进阶", levelHard: "高阶",
        progress: "题号", stars: "星星", solved: "作答", streak: "连对", timer: "冲刺",
        throughput: "吞吐率", qualityGate: "质量门控", gatePass: (acc) => `达标 (${acc}%)`, gateWarn: (acc) => `复查 (${acc}%)`,
        autoAdvance: "达标自动下一题", recapThroughput: "吞吐率", recapGate: "质量门控", recapStopResume: "暂停/继续", recapCompliance: "历史合规", recapSigTs: "签名时间",
        complianceOk: "合规 (≤3)", complianceWarn: "需检查", reviewBadge: "复练",
        reviewReady: (count, name) => `已触发（${name}）：${count} 道错题。`, reviewNotTriggered: (count, name) => `需3条记录（${name}，错题：${count}）。`,
        startReview: "开始复练", exitReview: "退出", reviewDone: "复练完成。",
        opNames: { add: "加法 (+)", sub: "减法 (−)", mul: "乘法 (×)", div: "除法 (÷)" }, algName: "线性代数 (x)",
        geoNames: { rectArea: "长方形面积", rectPerim: "长方形周长", triArea: "三角形面积", boxVol: "长方体体积", cubeVol: "正方体体积", cubeSurf: "正方体表面积", cylVol: "圆柱体积" },
        shapeLabels: { rect: "长方形 (2D)", tri: "三角形 (2D)", circle: "圆形 (2D)", box: "长方体 (3D)", cube: "正方体 (3D)", cylinder: "圆柱 (3D)" },
        questionPrompt: (idx, a, sym, b) => `第 ${idx} 题：${a} ${sym} ${b}。`, algPrompt: (idx, eq) => `第 ${idx} 题：求 ${eq}。`, algSub: "解方程。",
        geoPrompt: (idx, label, dims) => `第 ${idx} 题：${label}（${dims}）。`, visualSub: "图示辅助", geoSub: "平面与立体图形",
        hintBtn: "提示", hintText: (q) => `${q.a} ${OP_SYM[q.op]} ${q.b}。`, algHint: (q) => q.stepHint, geoHint: (q) => q.formula,
        gameToggleStart: "开始冲刺", gameToggleStop: "暂停", resumeBtn: "继续", stoppedBadge: "已暂停",
        prevBtn: "上一题", nextBtn: "下一题", ok: "回答正确。", err: "回答有误。", stoppedMsg: "已暂停。", resumedMsg: "已继续。",
        learnTitle: "分龄学习", learnDesc: "含分龄文化故事。", playTitle: "60秒冲刺", playDesc: "限时作答。", startSprint: "开始 60秒",
        sprintScore: (s, best) => `本轮：${s} | 最佳：${best}`, exploreTitle: "数位实验室", exploreNumLabel: "数字 (0–99)：", tensLabel: "十位", onesLabel: "个位", newPattern: "新规律",
        simTitle: "模拟器 (+, −, ×)", geoLabTitle: "几何计算器", geoP: "长/底/半径:", geoL: "宽/高:", geoT: "高(3D):",
        geoAreaLbl: "面积", geoPerimLbl: "周长", geoVolLbl: "体积",
        certHeading: "成就证书", nameLabel: "姓名", namePlaceholder: "请输入姓名", birthYearLabel: "出生年份", applyBirthYear: "应用",
        birthModalTitle: "出生年份", birthModalDesc: "请输入出生年份。", saveBirthModal: "保存",
        birthInvalid: (maxYear) => `1900 至 ${maxYear}。`, birthApplied: (year, age) => `${year}（${age}）。`,
        sigLabel: "电子签名", sigSaved: "已保存", sigEmpty: "无签名", sigTsPrefix: (ts) => `时间：${ts}`, clearSig: "清除", sigPrintLabel: "电子签名",
        lblLastAction: "最近操作", initialAction: "暂无记录", actAnswered: (lvl, idx, ok) => `${lvl} #${idx}（${ok ? "对" : "错"}）`,
        actStopped: (lvl, idx) => `暂停 ${lvl} #${idx}`, actResumed: (lvl, idx) => `继续 ${lvl} #${idx}`, actSprintEnd: (score) => `结束冲刺（${score}）`, actCleared: "已清除",
        printPdf: "打印 / PDF", downloadJpg: "下载 JPG", storageNote: "含哈希审计链与预览导出。",
        needName: "请先输入姓名。", cleared: "已清除。", unnamed: "学员",
        certTitle: "数学成就证书", presented: "兹授予",
        certBody: (age, levelLabel, attempted, uniqueSolved, acc, stars, lastAction, stopCnt, resumeCnt, sigTs) =>
          `${age}，${levelLabel}，${attempted} 次（${uniqueSolved}，${acc}%），${stars} 星，停/继：${stopCnt}/${resumeCnt}，签名：${sigTs}。最近：${lastAction}。`,
        certDate: (date, ip, tz) => `日期：${date} · IP：${ip} · ${tz}`, historyTitle: "历史（最多3条）", auditTitle: "哈希审计链",
        closeBtn: "关闭", clearAudit: "清空", th: ["时间", "姓名", "年龄", "难度", "题目", "答案", "状态", "IP"], okTag: "正确", errTag: "错误"
      }
    };

    function getTimeZoneLabel() {
      try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch { return "UTC"; }
    }

    function buildOptions(answer, seed, stepBase) {
      const distractors = new Set([answer]);
      const offsets = [stepBase, -stepBase, stepBase * 2, -stepBase * 2, 1, -1, 3, 5];
      for (const off of offsets) {
        if (distractors.size >= 4) break;
        const cand = answer + off;
        if (cand >= 0 && cand !== answer) distractors.add(cand);
      }
      let extra = 2;
      while (distractors.size < 4) { distractors.add(answer + extra * stepBase + 1); extra += 1; }
      return Array.from(distractors).sort((x, y) => ((x * 37 + seed * 13) % 17) - ((y * 37 + seed * 13) % 17) || x - y);
    }

    function buildAgeQuestionBank() {
      const bank = {};
      AGES.forEach((age, aIdx) => {
        bank[age] = {};
        LEVELS.forEach((level, lIdx) => {
          const list = [];
          for (let i = 0; i < QUESTIONS_PER_LEVEL; i++) {
            const k = Math.floor(i / 4) + 1;
            if (age === "11") {
              const x = level === "easy" ? ((i * 2 + 3) % 15) + 2 : level === "medium" ? ((i * 3 + 5) % 22) + 4 : ((i * 5 + 7) % 30) + 6;
              let equation = "", stepHint = "";
              const kind = (i + lIdx) % (level === "easy" ? 3 : 4);
              if (kind === 0) { const b = (i % 9) + 4 + lIdx * 5; equation = `x + ${b} = ${x + b}`; stepHint = `x = ${x + b} − ${b}`; }
              else if (kind === 1) { const a = x + (i % 8) + 6 + lIdx * 4; equation = `${a} − x = ${a - x}`; stepHint = `x = ${a} − ${a - x}`; }
              else if (kind === 2) { const m = level === "easy" ? (i % 3) + 2 : (i % 4) + 3; equation = `${m}x = ${m * x}`; stepHint = `x = ${m * x} ÷ ${m}`; }
              else { const d = (i % 6) + 3 + lIdx * 2; const m = (i % 2) + 2; equation = `${m}x + ${d} = ${m * x + d}`; stepHint = `x = (${m * x + d} − ${d}) ÷ ${m}`; }
              list.push({ id: `alg-11-${level}-${i + 1}`, index: i + 1, age, level, type: "algebra", topic: "algebra", equation, stepHint, answer: x, options: buildOptions(x, i * 19 + lIdx * 29 + 7, level === "hard" ? 3 : 2) });
              continue;
            }
            let op = OP_ORDER[i % 4], a = 1, b = 1, answer = 1;
            if (age === "2-3") {
              op = (level === "easy" || i % 3 !== 0) ? "add" : "sub";
              const cap = level === "easy" ? 5 : level === "medium" ? 7 : 9;
              b = (i % 2) + 1;
              if (op === "add") { a = Math.max(1, Math.min(cap - b, (i % cap) + 1)); answer = a + b; }
              else { a = Math.max(b + 1, Math.min(cap, b + (i % 3) + 1)); answer = a - b; }
            } else if (age === "4-5") {
              op = i % 5 === 0 ? "div" : OP_ORDER[i % 3];
              if (op === "add") { a = k * 2 + (level === "easy" ? 1 : 3); b = (i % 3) + 2; answer = a + b; }
              if (op === "sub") { b = (i % 3) + 1; a = b + k * 2 + 2; answer = a - b; }
              if (op === "mul") { a = Math.min(5, k + (level === "hard" ? 1 : 0)); b = level === "easy" ? 2 : 3; answer = a * b; }
              if (op === "div") { b = 2; answer = Math.min(5, k + 1); a = b * answer; }
            } else if (age === "6-8") {
              const scale = level === "easy" ? 1 : level === "medium" ? 2 : 3;
              if (op === "add") { a = k * 6 * scale + 5; b = k * 4 * scale + 3; answer = a + b; }
              if (op === "sub") { b = k * 4 * scale + 2; a = b + k * 7 * scale + 5; answer = a - b; }
              if (op === "mul") { a = k + 3 * scale; b = (i % 2 === 0) ? 5 : 7; answer = a * b; }
              if (op === "div") { b = (i % 2 === 0) ? 4 : 6; answer = k + 2 * scale; a = b * answer; }
            } else {
              if (level === "easy") { op = (i % 2 === 0) ? "add" : "sub"; if (op === "add") { a = (i + 2) * 4 + 3; b = k * 5 + 2; answer = a + b; } else { b = k * 4 + 3; a = b + (i + 3) * 5; answer = a - b; } }
              else if (level === "medium") { op = (i % 2 === 0) ? "mul" : "div"; if (op === "mul") { a = k + 4; b = (i % 3 === 0) ? 6 : 8; answer = a * b; } else { b = (i % 2 === 0) ? 5 : 7; answer = k * 2 + 5; a = b * answer; } }
              else { op = OP_ORDER[(i * 3 + 2) % 4]; if (op === "add") { a = k * 27 + 34; b = k * 19 + 28; answer = a + b; } if (op === "sub") { b = k * 23 + 17; a = b + k * 31 + 29; answer = a - b; } if (op === "mul") { a = k * 4 + 11; b = (i % 2 === 0) ? 12 : 14; answer = a * b; } if (op === "div") { b = (i % 2 === 0) ? 9 : 12; answer = k * 3 + 11; a = b * answer; } }
            }
            const stepBase = age === "8-10" ? (level === "easy" ? 2 : level === "medium" ? 5 : 9) : 2;
            list.push({ id: `arith-${age}-${level}-${i + 1}`, index: i + 1, age, level, type: "arith", topic: op, op, a, b, answer, options: buildOptions(answer, i * 13 + lIdx * 31 + aIdx * 7 + 3, stepBase), token: TOKENS[(i + lIdx * 2 + aIdx) % TOKENS.length] });
          }
          bank[age][level] = list;
        });
      });
      return bank;
    }

    function buildGeoBank() {
      const bank = {};
      LEVELS.forEach((level, lIdx) => {
        const list = [];
        const mult = level === "easy" ? 1 : level === "medium" ? 2 : 3;
        for (let i = 0; i < QUESTIONS_PER_LEVEL; i++) {
          const k = (i % 5) + 1;
          const kindIdx = i % 7;
          let kind = "rectArea", shape = "rect", dimsText = "", formula = "", answer = 1;
          if (kindIdx === 0) { const p = (k + 2) * mult, l = (k + 1) * mult; kind = "rectArea"; shape = "rect"; dimsText = `p=${p}, l=${l}`; formula = "p × l"; answer = p * l; }
          else if (kindIdx === 1) { const p = (k + 3) * mult, l = (k + 1) * mult; kind = "rectPerim"; shape = "rect"; dimsText = `p=${p}, l=${l}`; formula = "2 × (p + l)"; answer = 2 * (p + l); }
          else if (kindIdx === 2) { const a = (k + 2) * 2 * mult, h = (k + 1) * mult; kind = "triArea"; shape = "tri"; dimsText = `a=${a}, t=${h}`; formula = "½ × a × t"; answer = (a * h) / 2; }
          else if (kindIdx === 3) { const p = (k + 2) * mult, l = (k + 1) * mult, t = k * mult + 1; kind = "boxVol"; shape = "box"; dimsText = `p=${p}, l=${l}, t=${t}`; formula = "p × l × t"; answer = p * l * t; }
          else if (kindIdx === 4) { const s = (k + 1) * mult; kind = "cubeVol"; shape = "cube"; dimsText = `s=${s}`; formula = "s³"; answer = s * s * s; }
          else if (kindIdx === 5) { const s = (k + 1) * mult; kind = "cubeSurf"; shape = "cube"; dimsText = `s=${s}`; formula = "6 × s²"; answer = 6 * s * s; }
          else { const r = k * mult, t = (k + 2) * mult; kind = "cylVol"; shape = "cylinder"; dimsText = `r=${r}, t=${t}`; formula = "π × r² × t (π≈3)"; answer = 3 * r * r * t; }
          list.push({ id: `geo-${level}-${i + 1}`, index: i + 1, level, kind, topic: `geo_${kind}`, shape, dimsText, formula, answer, options: buildOptions(answer, i * 11 + lIdx * 19 + 5, 4) });
        }
        bank[level] = list;
      });
      return bank;
    }

    const BANK = buildAgeQuestionBank();
    const GEO_BANK = buildGeoBank();

    function findQuestionById(id) {
      for (const age of AGES) for (const lvl of LEVELS) {
        const found = BANK[age][lvl].find((q) => q.id === id);
        if (found) return { q: found, isGeo: false };
      }
      for (const lvl of LEVELS) {
        const found = GEO_BANK[lvl].find((q) => q.id === id);
        if (found) return { q: found, isGeo: true };
      }
      return null;
    }

    function createIndexMap(val = 0) {
      const map = {};
      AGES.forEach((a) => { map[a] = { easy: val, medium: val, hard: val }; });
      return map;
    }

    function deriveAgeFromBirthYear(year) {
      const age = Math.max(0, new Date().getFullYear() - year);
      if (age <= 3) return "2-3";
      if (age <= 5) return "4-5";
      if (age <= 8) return "6-8";
      if (age <= 10) return "8-10";
      return "11";
    }

    function fallbackHash(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0).toString(16).padStart(8, "0");
    }

    async function sha256Hex(str) {
      try {
        if (crypto?.subtle) {
          const buf = new TextEncoder().encode(str);
          const digest = await crypto.subtle.digest("SHA-256", buf);
          return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
        }
      } catch { /* fallback */ }
      return "fb-" + fallbackHash(str);
    }

    function playTone(ok) {
      if (!state.soundFx) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = ok ? "triangle" : "sine";
        osc.frequency.setValueAtTime(ok ? 587.33 : 240, ctx.currentTime);
        if (ok) osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (ok ? 0.25 : 0.22));
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + (ok ? 0.26 : 0.23));
      } catch { /* ignore */ }
    }

    function stopSpeech() { try { window.speechSynthesis?.cancel(); } catch { /* ignore */ } }

    function speakText(text) {
      if (!("speechSynthesis" in window) || !text) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = SPEECH_LOCALE_MAP[state.lang] || "id-ID";
        const baseRate = Number(state.speechRate) || 0.88;
        utter.rate = (state.age === "2-3" || state.age === "4-5") ? Math.min(baseRate, 0.82) : baseRate;
        utter.pitch = (state.age === "2-3" || state.age === "4-5") ? 1.15 : 1.0;
        window.speechSynthesis.speak(utter);
      } catch { /* ignore */ }
    }

    function defaultState() {
      return {
        lang: "id", mode: "arith", storyMode: false, fontScale: 1, activeLabTab: "learn",
        level: "easy", age: "2-3", birthYear: null, name: "",
        signatureData: "", signatureTimestamp: "", signatureHash: "",
        autoAdvance: true, autoRead: false, soundFx: true, speechRate: "0.88",
        parentPinHash: "", parentLocked: false, className: "", classRoster: [], topicStats: {},
        stars: 0, streak: 0, bestSprint: 0, stopCount: 0, resumeCount: 0,
        failedStreak: 0, cooldownUntil: 0, pinFailStreak: 0,
        ip: "lokal/offline", timeZone: getTimeZoneLabel(),
        currentIndex: createIndexMap(0), geoIndex: { easy: 0, medium: 0, hard: 0 },
        solvedIds: [], history: [], auditTrail: [], auditSeq: 0, lastAuditHash: "GENESIS",
        lastWrongByName: {}, lastAction: null
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
          || localStorage.getItem("little_sprouts_math_v11")
          || localStorage.getItem("little_sprouts_math_v10")
          || localStorage.getItem("little_sprouts_math_v9");
        if (!raw) return defaultState();
        const parsed = JSON.parse(raw);
        const def = defaultState();
        const merged = { ...def, ...parsed };
        if (merged.age === "8+") merged.age = "8-10";
        if (!I18N[merged.lang]) merged.lang = "id";
        if (!["arith", "geo"].includes(merged.mode)) merged.mode = "arith";
        if (!LEVELS.includes(merged.level)) merged.level = "easy";
        if (!AGES.includes(merged.age)) merged.age = "2-3";
        if (!["learn", "play", "explore", "geo", "comp"].includes(merged.activeLabTab)) merged.activeLabTab = "learn";
        merged.fontScale = [1, 1.15, 1.3, 1.5].includes(Number(merged.fontScale)) ? Number(merged.fontScale) : 1;
        merged.storyMode = Boolean(merged.storyMode);
        merged.timeZone = getTimeZoneLabel();
        const idxDef = createIndexMap(0);
        AGES.forEach((a) => {
          const legacy = a === "8-10" ? parsed.currentIndex?.["8+"] : null;
          merged.currentIndex[a] = { ...idxDef[a], ...(legacy || {}), ...(parsed.currentIndex?.[a] || {}) };
        });
        merged.geoIndex = { ...def.geoIndex, ...(parsed.geoIndex || {}) };
        merged.solvedIds = Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [];
        merged.history = Array.isArray(parsed.history) ? parsed.history : [];
        merged.auditTrail = Array.isArray(parsed.auditTrail) ? parsed.auditTrail : [];
        merged.auditSeq = Number(parsed.auditSeq) || merged.auditTrail.length;
        merged.lastAuditHash = typeof parsed.lastAuditHash === "string" ? parsed.lastAuditHash : "GENESIS";
        merged.lastWrongByName = (parsed.lastWrongByName && typeof parsed.lastWrongByName === "object") ? parsed.lastWrongByName : {};
        merged.topicStats = (parsed.topicStats && typeof parsed.topicStats === "object") ? parsed.topicStats : {};
        merged.classRoster = Array.isArray(parsed.classRoster) ? parsed.classRoster : [];
        merged.failedStreak = Number(parsed.failedStreak) || 0;
        merged.cooldownUntil = Number(parsed.cooldownUntil) || 0;
        merged.pinFailStreak = Number(parsed.pinFailStreak) || 0;
        return merged;
      } catch { return defaultState(); }
    }

    let state = loadState();
    let lastAttempt = null;
    let isStopped = false;
    let sprintActive = false;
    let sprintScore = 0;
    let sprintLeft = 60;
    let sprintTimer = null;
    let patternSeed = 2;
    let sessionStartMs = Date.now();
    let reviewSession = { active: false, queue: [], idx: 0 };
    let activePreset = null;

    function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

    function isCooldownActive() { return Number(state.cooldownUntil) > Date.now(); }

    function triggerCooldown(reason) {
      state.cooldownUntil = Date.now() + COOLDOWN_SECONDS * 1000;
      recordAudit("COOLDOWN_LOCK", `${reason} — kunci ${COOLDOWN_SECONDS} detik`);
      saveState();
    }

    function recordAudit(event, detail, customName = null) {
      const t = I18N[state.lang] || I18N.id;
      const seq = (Number(state.auditSeq) || 0) + 1;
      const isoTs = new Date().toISOString();
      const tz = getTimeZoneLabel();
      const prevHash = state.lastAuditHash || "GENESIS";
      const name = (customName || state.name || "").trim() || t.unnamed;
      const ip = navigator.onLine ? state.ip : "offline";
      const payload = `${seq}|${isoTs}|${tz}|${event}|${name}|${detail}|${ip}|${prevHash}`;
      const hash = "ch-" + fallbackHash(payload);
      const entry = { seq, time: new Date().toLocaleTimeString(LOCALE_MAP[state.lang] || "id-ID"), isoTs, tz, event, name, detail, prevHash, hash, ip };
      state.auditSeq = seq;
      state.lastAuditHash = hash;
      state.auditTrail.push(entry);
      if (state.auditTrail.length > MAX_AUDIT_TRAIL) state.auditTrail = state.auditTrail.slice(-MAX_AUDIT_TRAIL);
      sha256Hex(payload).then((digest) => {
        const target = state.auditTrail.find((x) => x.seq === seq);
        if (target) {
          target.hash = digest;
          if (state.auditTrail[state.auditTrail.length - 1]?.seq === seq) state.lastAuditHash = digest;
          saveState();
          if (els.auditModal.classList.contains("open")) renderAuditModal();
        }
      });
    }

    function verifyAuditChain() {
      const trail = state.auditTrail || [];
      if (!trail.length) return { valid: true, message: "Rantai audit kosong (belum ada catatan)." };
      for (let i = 0; i < trail.length; i++) {
        const cur = trail[i];
        if (!cur.seq || !cur.hash || !cur.tz) return { valid: false, message: `Pelanggaran struktur pada entri #${i + 1}.` };
        if (i > 0 && cur.prevHash !== trail[i - 1].hash) return { valid: false, message: `Ketidaksesuaian rantai hash pada Seq #${cur.seq}.` };
      }
      return { valid: true, message: `Rantai audit valid (${trail.length} entri, zona waktu tercatat).` };
    }

    function requireParentUnlocked(actionLabel = "Aksi ini") {
      if (state.parentPinHash && state.parentLocked) {
        els.feedbackText.textContent = `${actionLabel} terkunci. Buka Kunci Fasilitator terlebih dahulu.`;
        els.feedbackText.className = "feedback err";
        els.parentLockModal.classList.add("open");
        return false;
      }
      return true;
    }

    const $ = (id) => document.getElementById(id);
    const els = {
      titleText: $("titleText"), subtitleText: $("subtitleText"),
      langSelect: $("langSelect"), modeSelect: $("modeSelect"), storyToggleSelect: $("storyToggleSelect"),
      levelSelect: $("levelSelect"), ageSelect: $("ageSelect"), fontScaleSelect: $("fontScaleSelect"),
      presetBtn: $("presetBtn"), classBtn: $("classBtn"), parentLockBtn: $("parentLockBtn"),
      historyBtn: $("historyBtn"), auditBtn: $("auditBtn"), clearBtn: $("clearBtn"),
      lblProgress: $("lblProgress"), valProgress: $("valProgress"), lblStars: $("lblStars"), valStars: $("valStars"),
      lblSolved: $("lblSolved"), valSolved: $("valSolved"), lblStreak: $("lblStreak"), valStreak: $("valStreak"),
      lblTimer: $("lblTimer"), valTimer: $("valTimer"), valFailCount: $("valFailCount"),
      lblThroughput: $("lblThroughput"), valThroughput: $("valThroughput"),
      lblQualityGate: $("lblQualityGate"), valQualityGate: $("valQualityGate"),
      lblAutoAdvance: $("lblAutoAdvance"), autoAdvanceToggle: $("autoAdvanceToggle"),
      speakQuestionBtn: $("speakQuestionBtn"), speakHintBtn: $("speakHintBtn"), stopSpeechBtn: $("stopSpeechBtn"),
      autoReadToggle: $("autoReadToggle"), soundFxToggle: $("soundFxToggle"), speechRateSelect: $("speechRateSelect"),
      recapLblThroughput: $("recapLblThroughput"), recapThroughput: $("recapThroughput"),
      recapLblGate: $("recapLblGate"), recapGate: $("recapGate"),
      recapLblStopResume: $("recapLblStopResume"), recapStopResume: $("recapStopResume"),
      recapLblCompliance: $("recapLblCompliance"), recapCompliance: $("recapCompliance"),
      recapLblSigTs: $("recapLblSigTs"), recapSigTs: $("recapSigTs"),
      cooldownBanner: $("cooldownBanner"), cooldownText: $("cooldownText"), cooldownCountdown: $("cooldownCountdown"),
      presetBanner: $("presetBanner"), presetBannerText: $("presetBannerText"), exitPresetBtn: $("exitPresetBtn"),
      reviewBanner: $("reviewBanner"), reviewBannerText: $("reviewBannerText"), startReviewBtn: $("startReviewBtn"), exitReviewBtn: $("exitReviewBtn"),
      levelBadge: $("levelBadge"), modeBadge: $("modeBadge"), cultureBadge: $("cultureBadge"), opBadge: $("opBadge"), ipBadge: $("ipBadge"),
      classBadge: $("classBadge"), reviewBadge: $("reviewBadge"), statusBadge: $("statusBadge"),
      hintBtn: $("hintBtn"), hintBox: $("hintBox"), gameToggleBtn: $("gameToggleBtn"), stopBtn: $("stopBtn"), resumeBtn: $("resumeBtn"),
      promptText: $("promptText"), objectsStage: $("objectsStage"), choicesGrid: $("choicesGrid"), feedbackText: $("feedbackText"),
      prevBtn: $("prevBtn"), nextBtn: $("nextBtn"),
      labMenuSelect: $("labMenuSelect"),
      panelLearn: $("panelLearn"), panelPlay: $("panelPlay"), panelExplore: $("panelExplore"), panelGeoLab: $("panelGeoLab"), panelCompetency: $("panelCompetency"),
      learnTitle: $("learnTitle"), learnDesc: $("learnDesc"), playTitle: $("playTitle"), playDesc: $("playDesc"),
      startSprintBtn: $("startSprintBtn"), sprintScoreText: $("sprintScoreText"),
      exploreTitle: $("exploreTitle"), exploreNumLabel: $("exploreNumLabel"), exploreNum: $("exploreNum"), newPatternBtn: $("newPatternBtn"),
      tensLabel: $("tensLabel"), onesLabel: $("onesLabel"), tensValue: $("tensValue"), onesValue: $("onesValue"), patternRow: $("patternRow"),
      simTitle: $("simTitle"), simA: $("simA"), simOp: $("simOp"), simB: $("simB"), simResult: $("simResult"), simVisual: $("simVisual"),
      geoLabTitle: $("geoLabTitle"), geoShapeSelect: $("geoShapeSelect"), geoPLabel: $("geoPLabel"), geoP: $("geoP"),
      geoLLabel: $("geoLLabel"), geoL: $("geoL"), geoTLabel: $("geoTLabel"), geoT: $("geoT"), geoMetricsGrid: $("geoMetricsGrid"),
      weakTopicSummary: $("weakTopicSummary"), topicMapContainer: $("topicMapContainer"),
      drillWeakTopicBtn: $("drillWeakTopicBtn"), resetTopicStatsBtn: $("resetTopicStatsBtn"),
      certHeading: $("certHeading"), lblName: $("lblName"), learnerName: $("learnerName"),
      lblBirthYear: $("lblBirthYear"), birthYearInput: $("birthYearInput"), applyBirthYearBtn: $("applyBirthYearBtn"),
      levelSummary: $("levelSummary"),
      parentLockPill: $("parentLockPill"), parentLockDesc: $("parentLockDesc"),
      lblSignature: $("lblSignature"), sigCanvas: $("sigCanvas"), sigStatusText: $("sigStatusText"),
      sigTimestampText: $("sigTimestampText"), sigIntegrityText: $("sigIntegrityText"),
      verifySigBtn: $("verifySigBtn"), clearSigBtn: $("clearSigBtn"),
      lblLastAction: $("lblLastAction"), lastActionText: $("lastActionText"), certIpText: $("certIpText"), certTzText: $("certTzText"),
      openExportPreviewBtn: $("openExportPreviewBtn"),
      exportPreviewModal: $("exportPreviewModal"), closeExportPreviewBtn: $("closeExportPreviewBtn"),
      previewCertTitle: $("previewCertTitle"), previewCertPresented: $("previewCertPresented"), previewCertName: $("previewCertName"),
      previewCertBody: $("previewCertBody"), previewCertSig: $("previewCertSig"), previewCertSigLabel: $("previewCertSigLabel"), previewCertMeta: $("previewCertMeta"),
      printPdfBtn: $("printPdfBtn"), downloadJpgBtn: $("downloadJpgBtn"), storageNote: $("storageNote"),
      certTitlePrint: $("certTitlePrint"), certPresentedPrint: $("certPresentedPrint"), certNamePrint: $("certNamePrint"),
      certBodyPrint: $("certBodyPrint"), certSigPrint: $("certSigPrint"), certSigLabelPrint: $("certSigLabelPrint"), certMetaPrint: $("certMetaPrint"),
      birthModal: $("birthModal"), birthModalTitle: $("birthModalTitle"), birthModalDesc: $("birthModalDesc"),
      modalBirthLabel: $("modalBirthLabel"), modalBirthYear: $("modalBirthYear"), birthErrorText: $("birthErrorText"), saveBirthModalBtn: $("saveBirthModalBtn"),
      presetModal: $("presetModal"), closePresetBtn: $("closePresetBtn"), presetTitleInput: $("presetTitleInput"),
      generatePresetBtn: $("generatePresetBtn"), copyPresetBtn: $("copyPresetBtn"), presetCodeArea: $("presetCodeArea"),
      presetStatusText: $("presetStatusText"), applyPresetBtn: $("applyPresetBtn"),
      classModal: $("classModal"), closeClassBtn: $("closeClassBtn"), classNameInput: $("classNameInput"),
      saveClassInfoBtn: $("saveClassInfoBtn"), syncRosterBtn: $("syncRosterBtn"), exportClassWordBtn: $("exportClassWordBtn"),
      classRosterTbody: $("classRosterTbody"), classMetaText: $("classMetaText"), clearClassBtn: $("clearClassBtn"),
      parentLockModal: $("parentLockModal"), closeParentLockBtn: $("closeParentLockBtn"), parentPinInput: $("parentPinInput"),
      parentPinMsg: $("parentPinMsg"), setOrUnlockPinBtn: $("setOrUnlockPinBtn"), lockNowBtn: $("lockNowBtn"), removePinBtn: $("removePinBtn"),
      historyModal: $("historyModal"), historyTitle: $("historyTitle"), closeHistoryBtn: $("closeHistoryBtn"), historyTbody: $("historyTbody"), historyMeta: $("historyMeta"), clearModalBtn: $("clearModalBtn"),
      auditModal: $("auditModal"), auditTitle: $("auditTitle"), closeAuditBtn: $("closeAuditBtn"), verifyChainBtn: $("verifyChainBtn"),
      exportAuditWordBtn: $("exportAuditWordBtn"), chainVerifyBanner: $("chainVerifyBanner"), auditTbody: $("auditTbody"), auditMeta: $("auditMeta"), clearAuditBtn: $("clearAuditBtn")
    };

    async function detectIp() {
      if (!navigator.onLine) { state.ip = "offline"; render(); return; }
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2500);
        const res = await fetch("https://api.ipify.org?format=json", { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) return;
        const data = await res.json();
        if (data?.ip) { state.ip = data.ip; saveState(); render(); }
      } catch { state.ip = "lokal/offline"; }
    }

    function levelLabel(level, t) { return level === "easy" ? t.levelEasy : level === "medium" ? t.levelMedium : t.levelHard; }
    function countSolvedInLevel(age, level) { return BANK[age][level].filter((q) => state.solvedIds.includes(q.id)).length; }
    function countGeoSolvedInLevel(level) { return GEO_BANK[level].filter((q) => state.solvedIds.includes(q.id)).length; }

    function formatLastAction(t) {
      const act = state.lastAction;
      if (!act) return t.initialAction;
      const lvl = levelLabel(act.level || state.level, t);
      const idx = act.index || 1;
      if (act.type === "answer") return t.actAnswered(lvl, idx, act.ok);
      if (act.type === "stop") return t.actStopped(lvl, idx);
      if (act.type === "resume") return t.actResumed(lvl, idx);
      if (act.type === "sprintEnd") return t.actSprintEnd(act.score || 0);
      if (act.type === "clear") return t.actCleared;
      return t.initialAction;
    }

    function getActiveNameKey() { return (state.name.trim() || (I18N[state.lang] || I18N.id).unnamed).toLowerCase(); }
    function getNameHistoryCount() { const key = getActiveNameKey(); return state.history.filter((h) => (h.name || "").trim().toLowerCase() === key).length; }
    function getWrongQueueForActiveName() { return Object.values(state.lastWrongByName[getActiveNameKey()] || {}).filter((item) => item && item.questionId); }
    function isHistoryLimitCompliant() {
      const counts = {};
      for (const h of state.history) {
        const k = (h.name || "").trim().toLowerCase();
        counts[k] = (counts[k] || 0) + 1;
        if (counts[k] > MAX_HISTORY_PER_NAME) return false;
      }
      return true;
    }

    function getWeakestTopic() {
      let worst = null, worstAcc = 101;
      Object.entries(state.topicStats || {}).forEach(([topic, s]) => {
        if (!s || !s.attempts) return;
        const acc = (s.correct / s.attempts) * 100;
        if (acc < worstAcc || (acc === worstAcc && s.wrong > (worst?.stats?.wrong || 0))) {
          worstAcc = acc; worst = { topic, stats: s, acc: Math.round(acc) };
        }
      });
      return worst;
    }

    function renderCompetencyMap() {
      const entries = Object.entries(state.topicStats || {});
      const weakest = getWeakestTopic();
      els.weakTopicSummary.textContent = weakest
        ? `Topik terlemah: ${TOPIC_LABELS[weakest.topic] || weakest.topic} (akurasi ${weakest.acc}%, salah ${weakest.stats.wrong}/${weakest.stats.attempts}).`
        : "Belum ada data kesalahan per topik. Jawab beberapa soal untuk memetakan kompetensi.";
      els.topicMapContainer.innerHTML = "";
      entries
        .sort((a, b) => (a[1].correct / Math.max(1, a[1].attempts)) - (b[1].correct / Math.max(1, b[1].attempts)))
        .forEach(([topic, s]) => {
          const acc = s.attempts ? Math.round((s.correct / s.attempts) * 100) : 0;
          const cls = acc >= 75 ? "" : acc >= 50 ? "mid" : "low";
          const row = document.createElement("div");
          row.className = "topic-row";
          row.innerHTML = `<div class="topic-head"><span>${TOPIC_LABELS[topic] || topic}</span><span>${acc}% (${s.correct}/${s.attempts} benar · ${s.wrong} salah)</span></div><div class="bar-track"><div class="bar-fill ${cls}" style="width:${acc}%"></div></div>`;
          els.topicMapContainer.appendChild(row);
        });
    }

    function buildShapeSvg(shape) {
      if (shape === "rect") return `<svg width="110" height="76" viewBox="0 0 110 76"><rect x="10" y="14" width="90" height="48" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/></svg>`;
      if (shape === "tri") return `<svg width="110" height="76" viewBox="0 0 110 76"><polygon points="55,10 14,66 96,66" fill="#dcfce7" stroke="#0f9d58" stroke-width="3"/></svg>`;
      if (shape === "circle") return `<svg width="110" height="76" viewBox="0 0 110 76"><circle cx="55" cy="38" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="3"/></svg>`;
      if (shape === "cube") return `<svg width="110" height="76" viewBox="0 0 110 76"><polygon points="30,22 76,22 92,10 46,10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><rect x="30" y="22" width="46" height="46" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/><polygon points="76,22 92,10 92,56 76,68" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/></svg>`;
      if (shape === "cylinder") return `<svg width="110" height="76" viewBox="0 0 110 76"><ellipse cx="55" cy="18" rx="28" ry="9" fill="#bbf7d0" stroke="#047857" stroke-width="2.5"/><rect x="27" y="18" width="56" height="40" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/><ellipse cx="55" cy="58" rx="28" ry="9" fill="#86efac" stroke="#047857" stroke-width="2.5"/></svg>`;
      return `<svg width="110" height="76" viewBox="0 0 110 76"><polygon points="22,26 74,26 94,12 42,12" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/><rect x="22" y="26" width="52" height="38" fill="#eef2ff" stroke="#4338ca" stroke-width="2.5"/><polygon points="74,26 94,12 94,50 74,64" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/></svg>`;
    }

    function getCulturalStoryText(q, isGeo) {
      if (!state.storyMode || isGeo) return null;
      const langPool = CULTURAL_STORIES_BY_AGE[state.lang] || CULTURAL_STORIES_BY_AGE.id;
      const ageKey = q.type === "algebra" ? "11" : (q.age || state.age || "6-8");
      const agePool = langPool[ageKey] || langPool["6-8"];
      const item = agePool[(q.index - 1) % agePool.length];
      if (q.type === "algebra") {
        return { tag: item.tag, text: item.tpl(q) };
      }
      return { tag: item.tag, text: item.tpl(q.a, OP_SYM[q.op], q.b) };
    }

    function renderVisualObjects(q, t, isGeo) {
      els.objectsStage.innerHTML = "";
      const story = getCulturalStoryText(q, isGeo);
      if (story) {
        const extraEq = q.type === "algebra" ? `<div class="alg-eq">${q.equation}</div>` : "";
        els.objectsStage.innerHTML = `<div class="story-card"><span class="story-tag">${story.tag}</span>${extraEq}<div class="story-text">${story.text}</div></div>`;
        return;
      }
      if (isGeo) {
        els.objectsStage.innerHTML = `<div class="geo-card"><div>${buildShapeSvg(q.shape)}</div><div class="geo-specs"><div><strong>${t.shapeLabels[q.shape]}</strong></div><div>${t.geoNames[q.kind]}</div><div>${q.dimsText}</div></div></div><div class="visual-note">${t.geoSub}</div>`;
        return;
      }
      if (q.type === "algebra") {
        els.objectsStage.innerHTML = `<div class="alg-card"><div class="alg-eq">${q.equation}</div><div class="alg-sub">${t.algSub}</div></div>`;
        return;
      }
      const makeGroup = (count) => {
        const box = document.createElement("div"); box.className = "group-box";
        for (let i = 0; i < Math.min(count, 24); i++) { const tok = document.createElement("div"); tok.className = "token"; tok.textContent = q.token; box.appendChild(tok); }
        return box;
      };
      if (q.op === "add" || q.op === "sub") {
        els.objectsStage.appendChild(makeGroup(q.a));
        const sep = document.createElement("div"); sep.className = "group-sep"; sep.textContent = OP_SYM[q.op]; els.objectsStage.appendChild(sep);
        els.objectsStage.appendChild(makeGroup(q.b));
      } else {
        for (let g = 0; g < Math.min(q.op === "mul" ? q.a : q.answer, 6); g++) els.objectsStage.appendChild(makeGroup(Math.min(q.b, 4)));
      }
      const note = document.createElement("div"); note.className = "visual-note"; note.textContent = t.visualSub; els.objectsStage.appendChild(note);
    }

    function renderExplore() {
      const n = Math.max(0, Math.min(99, Number(els.exploreNum.value) || 0));
      els.exploreNum.value = String(n);
      els.tensValue.textContent = String(Math.floor(n / 10));
      els.onesValue.textContent = String(n % 10);
      const step = state.age === "2-3" ? 1 : (state.age === "6-8" || state.age === "8-10" || state.age === "11") ? patternSeed * 2 : patternSeed;
      const start = Math.max(1, n % 10);
      els.patternRow.innerHTML = "";
      [0, 1, 2, 3, 4].forEach((i) => { const chip = document.createElement("div"); chip.className = "pattern-chip"; chip.textContent = i === 4 ? "?" : String(start + i * step); els.patternRow.appendChild(chip); });
      const a = Math.max(0, Math.min(50, Number(els.simA.value) || 0));
      const b = Math.max(0, Math.min(12, Number(els.simB.value) || 0));
      const op = els.simOp.value;
      const res = op === "add" ? a + b : op === "sub" ? Math.max(0, a - b) : a * b;
      els.simResult.textContent = `= ${res}`;
      els.simVisual.innerHTML = "";
      for (let i = 0; i < Math.min(Math.floor(res / 10), 8); i++) { const d = document.createElement("div"); d.className = "sim-ten"; d.textContent = "10"; els.simVisual.appendChild(d); }
      for (let i = 0; i < Math.min(res % 10, 20); i++) { const d = document.createElement("div"); d.className = "sim-one"; d.textContent = "1"; els.simVisual.appendChild(d); }
    }

    function renderGeoLab(t) {
      const shape = els.geoShapeSelect.value;
      const p = Math.max(1, Math.min(50, Number(els.geoP.value) || 1));
      const l = Math.max(1, Math.min(50, Number(els.geoL.value) || 1));
      const h = Math.max(1, Math.min(50, Number(els.geoT.value) || 1));
      let area = "-", perim = "-", vol = "-";
      if (shape === "rect") { area = String(p * l); perim = String(2 * (p + l)); }
      else if (shape === "tri") { area = String((p * l) / 2); perim = t.shapeLabels.tri; }
      else if (shape === "circle") { area = (Math.PI * p * p).toFixed(2); perim = (2 * Math.PI * p).toFixed(2); }
      else if (shape === "cube") { area = String(6 * p * p); perim = String(12 * p); vol = String(p * p * p); }
      else if (shape === "box") { area = String(2 * (p * l + p * h + l * h)); perim = String(4 * (p + l + h)); vol = String(p * l * h); }
      else if (shape === "cylinder") { area = (2 * Math.PI * p * (p + h)).toFixed(2); perim = (2 * Math.PI * p).toFixed(2); vol = (Math.PI * p * p * h).toFixed(2); }
      els.geoMetricsGrid.innerHTML = `<div class="place-box"><span>${t.geoAreaLbl}</span><strong>${area}</strong></div><div class="place-box"><span>${t.geoPerimLbl}</span><strong>${perim}</strong></div><div class="place-box"><span>${t.geoVolLbl}</span><strong>${vol}</strong></div>`;
    }

    function getMetrics() {
      const attempted = state.history.length;
      const correct = state.history.filter((h) => h.ok).length;
      const acc = attempted ? Math.round((correct / attempted) * 100) : 0;
      const uniqueSolved = state.solvedIds.length;
      const elapsedMin = Math.max((Date.now() - sessionStartMs) / 60000, 1 / 60);
      return { attempted, correct, acc, uniqueSolved, throughput: (attempted / elapsedMin).toFixed(1) };
    }

    function renderSummary(t) {
      const m = getMetrics();
      const geoDone = countGeoSolvedInLevel("easy") + countGeoSolvedInLevel("medium") + countGeoSolvedInLevel("hard");
      els.levelSummary.innerHTML = `
        <div><span>${t.birthYearLabel}</span><strong>${state.birthYear || "-"}</strong></div>
        <div><span>${t.solved}</span><strong>${m.attempted} (${m.acc}%)</strong></div>
        <div><span>${t.levelEasy} (${state.age})</span><strong>${countSolvedInLevel(state.age, "easy")}/20</strong></div>
        <div><span>${t.levelMedium} (${state.age})</span><strong>${countSolvedInLevel(state.age, "medium")}/20</strong></div>
        <div><span>${t.levelHard} (${state.age})</span><strong>${countSolvedInLevel(state.age, "hard")}/20</strong></div>
        <div><span>${t.modeGeo}</span><strong>${geoDone}/60</strong></div>
      `;
    }

    function formatDate() { return new Date().toLocaleDateString(LOCALE_MAP[state.lang] || "id-ID"); }

    function syncSignatureCanvas() {
      const ctx = els.sigCanvas.getContext("2d");
      ctx.clearRect(0, 0, els.sigCanvas.width, els.sigCanvas.height);
      if (!state.signatureData) return;
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, els.sigCanvas.width, els.sigCanvas.height);
      img.src = state.signatureData;
    }

    async function verifySignatureIntegrity(showFeedback = false) {
      if (!state.signatureData) { els.sigIntegrityText.textContent = ""; return false; }
      const computed = await sha256Hex(`${state.signatureData}|${state.signatureTimestamp}`);
      const ok = Boolean(state.signatureHash && computed === state.signatureHash);
      els.sigIntegrityText.textContent = ok ? `Integritas TTD Valid (SHA-256: ${computed.slice(0, 10)}…)` : "Integritas TTD Tidak Sesuai";
      els.sigIntegrityText.style.color = ok ? "var(--success)" : "#b91c1c";
      if (showFeedback) recordAudit("SIG_VERIFY", ok ? "Valid" : "Mismatch");
      return ok;
    }

    function syncPrintCertificate() {
      const t = I18N[state.lang] || I18N.id;
      const m = getMetrics();
      const lastAction = formatLastAction(t);
      const sigTs = state.signatureTimestamp || "-";
      const tz = getTimeZoneLabel();
      const displayName = state.name.trim() || t.unnamed;
      const body = t.certBody(state.age, levelLabel(state.level, t), m.attempted, m.uniqueSolved, m.acc, state.stars, lastAction, state.stopCount, state.resumeCount, sigTs);
      const sigLabel = `${t.sigPrintLabel} · ${t.sigTsPrefix(sigTs)} · Hash: ${(state.signatureHash || "-").slice(0, 10)}`;
      const meta = t.certDate(formatDate(), state.ip, tz);

      renderSummary(t);
      els.lastActionText.textContent = lastAction;
      els.certIpText.textContent = state.ip;
      els.certTzText.textContent = tz;

      els.certTitlePrint.textContent = t.certTitle; els.certPresentedPrint.textContent = t.presented; els.certNamePrint.textContent = displayName;
      els.certBodyPrint.textContent = body; els.certSigLabelPrint.textContent = sigLabel; els.certMetaPrint.textContent = meta;
      if (state.signatureData) { els.certSigPrint.src = state.signatureData; els.certSigPrint.style.display = "block"; } else els.certSigPrint.style.display = "none";

      els.previewCertTitle.textContent = t.certTitle; els.previewCertPresented.textContent = t.presented; els.previewCertName.textContent = displayName;
      els.previewCertBody.textContent = body; els.previewCertSigLabel.textContent = sigLabel; els.previewCertMeta.textContent = meta;
      if (state.signatureData) { els.previewCertSig.src = state.signatureData; els.previewCertSig.style.display = "block"; } else els.previewCertSig.style.display = "none";
    }

    function getActiveQuestion() {
      if (activePreset && activePreset.questionIds?.length) {
        const idx = Math.max(0, Math.min(activePreset.questionIds.length - 1, activePreset.idx || 0));
        const found = findQuestionById(activePreset.questionIds[idx]);
        if (found) return { q: found.q, idx, isGeo: found.isGeo, isReview: false, isPreset: true, total: activePreset.questionIds.length };
      }
      if (reviewSession.active && reviewSession.queue.length > 0) {
        const safeIdx = Math.max(0, Math.min(reviewSession.queue.length - 1, reviewSession.idx));
        const found = findQuestionById(reviewSession.queue[safeIdx].questionId);
        if (found) return { q: found.q, idx: safeIdx, isGeo: found.isGeo, isReview: true, isPreset: false, total: reviewSession.queue.length };
      }
      const isGeo = state.mode === "geo" && (state.age === "8-10" || state.age === "11");
      if (isGeo) {
        const idx = Math.max(0, Math.min(QUESTIONS_PER_LEVEL - 1, state.geoIndex[state.level] || 0));
        return { q: GEO_BANK[state.level][idx], idx, isGeo: true, isReview: false, isPreset: false, total: QUESTIONS_PER_LEVEL };
      }
      const idx = Math.max(0, Math.min(QUESTIONS_PER_LEVEL - 1, state.currentIndex[state.age]?.[state.level] || 0));
      return { q: BANK[state.age][state.level][idx], idx, isGeo: false, isReview: false, isPreset: false, total: QUESTIONS_PER_LEVEL };
    }

    function getSpokenPrompt(q, isGeo) {
      const story = getCulturalStoryText(q, isGeo);
      if (story) return `Soal cerita ${story.tag}. ${story.text}`;
      if (isGeo) return `Soal ${q.index}. Hitung ${(I18N[state.lang] || I18N.id).geoNames[q.kind]} dengan ${q.dimsText}.`;
      if (q.type === "algebra") return `Soal ${q.index}. Tentukan nilai x dari ${q.equation}.`;
      const opWord = q.op === "add" ? "ditambah" : q.op === "sub" ? "dikurang" : q.op === "mul" ? "dikali" : "dibagi";
      return `Soal ${q.index}. ${q.a} ${opWord} ${q.b} sama dengan berapa?`;
    }

    function openBirthModalIfNeeded() {
      const t = I18N[state.lang] || I18N.id;
      const maxYear = new Date().getFullYear();
      els.birthModalTitle.textContent = t.birthModalTitle; els.birthModalDesc.textContent = t.birthModalDesc;
      els.modalBirthLabel.textContent = t.birthYearLabel; els.modalBirthYear.max = String(maxYear); els.saveBirthModalBtn.textContent = t.saveBirthModal;
      els.birthErrorText.textContent = "";
      if (!state.birthYear || state.birthYear < 1900 || state.birthYear > maxYear) {
        els.modalBirthYear.value = ""; els.birthModal.classList.add("open"); setTimeout(() => els.modalBirthYear.focus(), 40);
      }
    }

    function applyBirthYear(yearRaw, fromModal = false) {
      const t = I18N[state.lang] || I18N.id;
      const maxYear = new Date().getFullYear();
      const year = Number(yearRaw);
      if (!Number.isInteger(year) || year < 1900 || year > maxYear) {
        const msg = t.birthInvalid(maxYear);
        if (fromModal) els.birthErrorText.textContent = msg; else { els.feedbackText.textContent = msg; els.feedbackText.className = "feedback err"; }
        return false;
      }
      state.birthYear = year; state.age = deriveAgeFromBirthYear(year);
      if (state.mode === "geo" && state.age !== "8-10" && state.age !== "11") state.mode = "arith";
      lastAttempt = null; recordAudit("BIRTH_YEAR", `Tahun lahir ${year} → usia ${state.age}`);
      saveState(); if (fromModal) els.birthModal.classList.remove("open"); render();
      els.feedbackText.textContent = t.birthApplied(year, state.age); els.feedbackText.className = "feedback ok";
      return true;
    }

    function pushHistoryWithNameCap(entry) {
      const key = entry.name.trim().toLowerCase();
      state.history.push(entry);
      const same = [];
      state.history.forEach((h, i) => { if ((h.name || "").trim().toLowerCase() === key) same.push(i); });
      if (same.length > MAX_HISTORY_PER_NAME) {
        const rem = new Set(same.slice(0, same.length - MAX_HISTORY_PER_NAME));
        state.history = state.history.filter((_, i) => !rem.has(i));
      }
    }

    function updateCooldownUi() {
      const active = isCooldownActive();
      if (active) {
        const rem = Math.max(1, Math.ceil((state.cooldownUntil - Date.now()) / 1000));
        els.cooldownBanner.classList.add("open");
        els.cooldownText.textContent = `Jeda keamanan aktif (${MAX_FAILED_ATTEMPTS} percobaan gagal berulang). Tunggu sebelum mencoba kembali.`;
        els.cooldownCountdown.textContent = `${rem}s`;
      } else {
        els.cooldownBanner.classList.remove("open");
      }
      els.choicesGrid.querySelectorAll("button.choice-btn").forEach((btn) => { btn.disabled = isStopped || active; });
    }

    setInterval(() => {
      if (isCooldownActive()) updateCooldownUi();
      else if (els.cooldownBanner.classList.contains("open")) { state.failedStreak = 0; saveState(); render(); }
    }, 500);

    function applyLabPanel(which) {
      const valid = ["learn", "play", "explore", "geo", "comp"].includes(which) ? which : "learn";
      state.activeLabTab = valid;
      els.labMenuSelect.value = valid;
      const map = { learn: els.panelLearn, play: els.panelPlay, explore: els.panelExplore, geo: els.panelGeoLab, comp: els.panelCompetency };
      Object.values(map).forEach((p) => p.classList.remove("active"));
      map[valid].classList.add("active");
      if (valid === "comp") renderCompetencyMap();
    }

    function render() {
      const t = I18N[state.lang] || I18N.id;
      const maxYear = new Date().getFullYear();
      document.documentElement.lang = t.htmlLang;
      document.documentElement.style.setProperty("--font-scale", String(state.fontScale || 1));

      els.titleText.textContent = t.title; els.subtitleText.textContent = t.subtitle;
      els.modeSelect.options[0].textContent = t.modeArith; els.modeSelect.options[1].textContent = t.modeGeo;
      els.storyToggleSelect.value = state.storyMode ? "on" : "off";
      els.fontScaleSelect.value = String(state.fontScale || 1);
      els.historyBtn.textContent = t.historyBtn(state.history.length); els.auditBtn.textContent = t.auditBtn(state.auditTrail.length); els.clearBtn.textContent = t.clear;
      els.levelSelect.options[0].textContent = t.levelEasy; els.levelSelect.options[1].textContent = t.levelMedium; els.levelSelect.options[2].textContent = t.levelHard;
      els.langSelect.value = state.lang; els.modeSelect.value = state.mode; els.levelSelect.value = state.level; els.ageSelect.value = state.age;
      els.learnerName.value = state.name; els.learnerName.placeholder = t.namePlaceholder;
      els.birthYearInput.max = String(maxYear); els.birthYearInput.value = state.birthYear ? String(state.birthYear) : "";
      els.applyBirthYearBtn.textContent = t.applyBirthYear; els.lblBirthYear.textContent = t.birthYearLabel;

      els.autoReadToggle.checked = Boolean(state.autoRead); els.soundFxToggle.checked = Boolean(state.soundFx); els.speechRateSelect.value = String(state.speechRate || "0.88");

      const hasPin = Boolean(state.parentPinHash);
      els.parentLockPill.textContent = !hasPin ? "TANPA PIN" : (state.parentLocked ? "TERKUNCI" : "TERBUKA");
      els.parentLockPill.className = `gate-pill ${!hasPin ? "gate-ok" : (state.parentLocked ? "gate-bad" : "gate-warn")}`;
      els.parentLockDesc.textContent = !hasPin ? "PIN belum diatur. Klik 'Kunci Fasilitator' untuk mengaktifkan perlindungan akses." : (state.parentLocked ? "Akses sensitif sedang dikunci oleh PIN." : "PIN terbuka untuk sesi ini.");

      const { q, idx, isGeo, isReview, isPreset, total } = getActiveQuestion();
      const m = getMetrics();

      els.lblProgress.textContent = t.progress; els.valProgress.textContent = (isReview || isPreset) ? `${idx + 1}/${total}` : `${q.index}/${QUESTIONS_PER_LEVEL}`;
      els.lblStars.textContent = t.stars; els.valStars.textContent = String(state.stars);
      els.lblSolved.textContent = t.solved; els.valSolved.textContent = String(m.attempted);
      els.lblStreak.textContent = t.streak; els.valStreak.textContent = String(state.streak);
      els.lblTimer.textContent = t.timer; els.valTimer.textContent = `${sprintLeft}s`;
      els.valFailCount.textContent = `${Math.min(MAX_FAILED_ATTEMPTS, state.failedStreak || 0)}/${MAX_FAILED_ATTEMPTS}`;

      els.lblThroughput.textContent = t.throughput; els.valThroughput.textContent = `${m.throughput}/mnt`;
      els.lblQualityGate.textContent = t.qualityGate;
      const gatePassed = m.attempted === 0 || m.acc >= QUALITY_GATE_MIN_ACC;
      els.valQualityGate.className = `gate-pill ${gatePassed ? "gate-ok" : "gate-warn"}`;
      els.valQualityGate.textContent = gatePassed ? t.gatePass(m.acc) : t.gateWarn(m.acc);
      els.lblAutoAdvance.textContent = t.autoAdvance; els.autoAdvanceToggle.checked = Boolean(state.autoAdvance);

      els.recapLblThroughput.textContent = t.recapThroughput; els.recapThroughput.textContent = `${m.throughput}/mnt`;
      els.recapLblGate.textContent = t.recapGate; els.recapGate.textContent = gatePassed ? t.gatePass(m.acc) : t.gateWarn(m.acc);
      els.recapLblStopResume.textContent = t.recapStopResume; els.recapStopResume.textContent = `${state.stopCount} / ${state.resumeCount}`;
      els.recapLblCompliance.textContent = t.recapCompliance; els.recapCompliance.textContent = isHistoryLimitCompliant() ? t.complianceOk : t.complianceWarn;
      els.recapLblSigTs.textContent = t.recapSigTs; els.recapSigTs.textContent = state.signatureTimestamp || "-";

      if (isPreset) { els.presetBanner.classList.add("open"); els.presetBannerText.textContent = `Paket Berbagi Aktif: "${activePreset.title}" (${idx + 1}/${total})`; }
      else els.presetBanner.classList.remove("open");

      const nameHistCount = getNameHistoryCount(), wrongQueue = getWrongQueueForActiveName(), displayName = state.name.trim() || t.unnamed;
      if (wrongQueue.length > 0 || reviewSession.active) {
        els.reviewBanner.classList.add("open");
        els.reviewBannerText.textContent = nameHistCount >= MAX_HISTORY_PER_NAME ? t.reviewReady(wrongQueue.length, displayName) : t.reviewNotTriggered(wrongQueue.length, displayName);
        els.startReviewBtn.disabled = nameHistCount < MAX_HISTORY_PER_NAME || wrongQueue.length === 0;
        els.startReviewBtn.textContent = t.startReview; els.exitReviewBtn.textContent = t.exitReview;
      } else els.reviewBanner.classList.remove("open");

      els.levelBadge.textContent = `${levelLabel(state.level, t)} · ${state.age}`;
      els.modeBadge.className = q.type === "algebra" && !isGeo ? "badge alg" : "badge geo";
      els.modeBadge.textContent = isGeo ? t.modeGeo : (q.type === "algebra" ? t.algName : t.modeArith);
      els.cultureBadge.style.display = (state.storyMode && !isGeo) ? "inline-block" : "none";
      els.opBadge.textContent = isGeo ? t.geoNames[q.kind] : (q.type === "algebra" ? q.equation : t.opNames[q.op]);
      els.ipBadge.textContent = `IP: ${state.ip}`;
      els.classBadge.style.display = state.className ? "inline-block" : "none";
      els.classBadge.textContent = `Kelas: ${state.className}`;
      els.reviewBadge.style.display = isReview ? "inline-block" : "none"; els.reviewBadge.textContent = t.reviewBadge;
      els.statusBadge.style.display = isStopped ? "inline-block" : "none"; els.statusBadge.textContent = t.stoppedBadge;

      els.hintBtn.textContent = t.hintBtn;
      els.hintBox.textContent = isGeo ? t.geoHint({ ...q, label: t.geoNames[q.kind] }) : (q.type === "algebra" ? t.algHint(q) : t.hintText(q, state.age));
      els.gameToggleBtn.textContent = sprintActive ? t.gameToggleStop : t.gameToggleStart;
      els.stopBtn.textContent = t.gameToggleStop; els.resumeBtn.textContent = t.resumeBtn; els.resumeBtn.disabled = !isStopped;

      const displayIdx = (isReview || isPreset) ? `${idx + 1}/${total}` : `${q.index}/${QUESTIONS_PER_LEVEL}`;
      const story = getCulturalStoryText(q, isGeo);
      els.promptText.textContent = story
        ? `Soal ${displayIdx} (${story.tag}): ${story.text}`
        : (isGeo ? t.geoPrompt(displayIdx, t.geoNames[q.kind], q.dimsText) : (q.type === "algebra" ? t.algPrompt(displayIdx, q.equation) : t.questionPrompt(displayIdx, q.a, OP_SYM[q.op], q.b)));
      renderVisualObjects(q, t, isGeo);

      els.choicesGrid.innerHTML = "";
      const cdActive = isCooldownActive();
      q.options.forEach((opt) => {
        const btn = document.createElement("button"); btn.type = "button"; btn.className = "choice-btn"; btn.textContent = String(opt); btn.disabled = isStopped || cdActive;
        if (state.solvedIds.includes(q.id) && opt === q.answer) btn.classList.add("correct");
        else if (lastAttempt && lastAttempt.id === q.id && lastAttempt.chosen === opt && !lastAttempt.ok) btn.classList.add("wrong");
        btn.addEventListener("click", () => handleAnswer(q, opt, isGeo, isReview, isPreset));
        els.choicesGrid.appendChild(btn);
      });
      updateCooldownUi();

      els.prevBtn.textContent = t.prevBtn; els.nextBtn.textContent = t.nextBtn; els.prevBtn.disabled = idx === 0; els.nextBtn.disabled = idx >= total - 1;
      els.learnTitle.textContent = t.learnTitle; els.learnDesc.textContent = t.learnDesc;
      els.playTitle.textContent = t.playTitle; els.playDesc.textContent = t.playDesc;
      els.startSprintBtn.textContent = t.startSprint; els.sprintScoreText.textContent = t.sprintScore(sprintScore, state.bestSprint);
      els.exploreTitle.textContent = t.exploreTitle; els.exploreNumLabel.textContent = t.exploreNumLabel;
      els.tensLabel.textContent = t.tensLabel; els.onesLabel.textContent = t.onesLabel; els.newPatternBtn.textContent = t.newPattern; els.simTitle.textContent = t.simTitle;
      renderExplore();

      els.geoLabTitle.textContent = t.geoLabTitle;
      els.geoShapeSelect.options[0].textContent = t.shapeLabels.rect; els.geoShapeSelect.options[1].textContent = t.shapeLabels.tri; els.geoShapeSelect.options[2].textContent = t.shapeLabels.circle;
      els.geoShapeSelect.options[3].textContent = t.shapeLabels.box; els.geoShapeSelect.options[4].textContent = t.shapeLabels.cube; els.geoShapeSelect.options[5].textContent = t.shapeLabels.cylinder;
      els.geoPLabel.textContent = t.geoP; els.geoLLabel.textContent = t.geoL; els.geoTLabel.textContent = t.geoT;
      renderGeoLab(t); renderCompetencyMap();
      applyLabPanel(state.activeLabTab);

      els.certHeading.textContent = t.certHeading; els.lblName.textContent = t.nameLabel; els.lblSignature.textContent = t.sigLabel;
      els.sigStatusText.textContent = state.signatureData ? t.sigSaved : t.sigEmpty;
      els.sigTimestampText.textContent = state.signatureTimestamp ? t.sigTsPrefix(state.signatureTimestamp) : "";
      els.clearSigBtn.textContent = t.clearSig; els.lblLastAction.textContent = t.lblLastAction;
      els.printPdfBtn.textContent = t.printPdf; els.downloadJpgBtn.textContent = t.downloadJpg; els.storageNote.textContent = t.storageNote;

      if (cdActive) { els.feedbackText.textContent = "Kunci sementara aktif selama 15 detik setelah 3 percobaan gagal."; els.feedbackText.className = "feedback err"; }
      else if (isStopped) { els.feedbackText.textContent = t.stoppedMsg; els.feedbackText.className = "feedback err"; }
      else if (lastAttempt && lastAttempt.id === q.id) { els.feedbackText.textContent = lastAttempt.ok ? t.ok : t.err; els.feedbackText.className = `feedback ${lastAttempt.ok ? "ok" : "err"}`; }
      else { els.feedbackText.textContent = ""; els.feedbackText.className = "feedback"; }

      syncSignatureCanvas(); verifySignatureIntegrity(false); syncPrintCertificate();
      if (els.historyModal.classList.contains("open")) renderHistoryModal();
      if (els.auditModal.classList.contains("open")) renderAuditModal();
      if (state.autoRead && !isStopped && !cdActive) speakText(getSpokenPrompt(q, isGeo));
    }

    function handleAnswer(q, chosen, isGeo, isReview, isPreset) {
      if (isStopped || isCooldownActive()) return;
      const ok = chosen === q.answer;
      lastAttempt = { id: q.id, chosen, ok };
      playTone(ok);
      const t = I18N[state.lang] || I18N.id;
      const nameKey = getActiveNameKey();
      const qLabel = isGeo ? `${t.geoNames[q.kind]} (${q.dimsText})` : (q.type === "algebra" ? q.equation : `${q.a} ${OP_SYM[q.op]} ${q.b}`);
      const topicKey = q.topic || (isGeo ? `geo_${q.kind}` : q.type === "algebra" ? "algebra" : q.op);
      if (!state.topicStats[topicKey]) state.topicStats[topicKey] = { attempts: 0, correct: 0, wrong: 0 };
      state.topicStats[topicKey].attempts += 1;
      if (ok) {
        state.failedStreak = 0;
        state.topicStats[topicKey].correct += 1;
        if (!state.solvedIds.includes(q.id)) { state.solvedIds.push(q.id); state.stars += 1; }
        state.streak += 1;
        if (state.lastWrongByName[nameKey]?.[q.id]) delete state.lastWrongByName[nameKey][q.id];
      } else {
        state.failedStreak = (Number(state.failedStreak) || 0) + 1;
        state.topicStats[topicKey].wrong += 1; state.streak = 0;
        if (!state.lastWrongByName[nameKey]) state.lastWrongByName[nameKey] = {};
        state.lastWrongByName[nameKey][q.id] = { questionId: q.id, label: qLabel, chosen, updatedAt: new Date().toISOString() };
        if (state.failedStreak >= MAX_FAILED_ATTEMPTS) triggerCooldown(`Gagal berulang ${state.failedStreak}x pada ${q.id}`);
      }
      pushHistoryWithNameCap({ time: new Date().toLocaleTimeString(LOCALE_MAP[state.lang] || "id-ID"), name: state.name.trim() || t.unnamed, age: state.age, level: state.level, question: qLabel, chosen, ok, ip: navigator.onLine ? state.ip : "offline" });
      recordAudit(ok ? "ANSWER_OK" : "ANSWER_ERR", `${q.id} [${topicKey}]: jawab ${chosen} (kunci ${q.answer}, gagal ${state.failedStreak}/${MAX_FAILED_ATTEMPTS})`);
      state.lastAction = { type: "answer", level: state.level, index: q.index, ok };
      const m = getMetrics();
      if (isReview && ok) {
        reviewSession.queue = reviewSession.queue.filter((item) => item.questionId !== q.id);
        if (!reviewSession.queue.length) { reviewSession.active = false; reviewSession.idx = 0; saveState(); render(); els.feedbackText.textContent = t.reviewDone; return; }
        reviewSession.idx = Math.min(reviewSession.idx, reviewSession.queue.length - 1); lastAttempt = null;
      } else if (isPreset && ok) { activePreset.idx = Math.min(activePreset.questionIds.length - 1, (activePreset.idx || 0) + 1); lastAttempt = null; }
      else if (sprintActive && ok) {
        sprintScore += 1; state.bestSprint = Math.max(state.bestSprint || 0, sprintScore);
        if (isGeo) state.geoIndex[state.level] = (state.geoIndex[state.level] + 1) % QUESTIONS_PER_LEVEL;
        else state.currentIndex[state.age][state.level] = (state.currentIndex[state.age][state.level] + 1) % QUESTIONS_PER_LEVEL;
      } else if (!sprintActive && ok && state.autoAdvance && m.acc >= QUALITY_GATE_MIN_ACC) {
        if (isGeo) state.geoIndex[state.level] = Math.min(QUESTIONS_PER_LEVEL - 1, (state.geoIndex[state.level] || 0) + 1);
        else state.currentIndex[state.age][state.level] = Math.min(QUESTIONS_PER_LEVEL - 1, (state.currentIndex[state.age][state.level] || 0) + 1);
        lastAttempt = null;
      }
      saveState(); render();
      if (state.autoRead && !isCooldownActive()) speakText(ok ? "Jawaban tepat." : "Belum tepat, silakan coba kembali.");
    }

    function stopSession(fromSprintTimeout = false) {
      const t = I18N[state.lang] || I18N.id; const { idx } = getActiveQuestion();
      clearInterval(sprintTimer); sprintTimer = null; state.stopCount = (Number(state.stopCount) || 0) + 1;
      if (sprintActive) { state.bestSprint = Math.max(state.bestSprint || 0, sprintScore); state.lastAction = { type: "sprintEnd", level: state.level, index: idx + 1, score: sprintScore }; recordAudit("SPRINT_STOP", `Skor ${sprintScore}`); }
      else if (!fromSprintTimeout) { state.lastAction = { type: "stop", level: state.level, index: idx + 1 }; recordAudit("SESSION_STOP", `Dijeda pada ${state.level} #${idx + 1}`); }
      sprintActive = false; isStopped = true; stopSpeech(); saveState(); render();
      if (fromSprintTimeout) els.feedbackText.textContent = t.sprintScore(sprintScore, state.bestSprint);
    }

    function startSprint() {
      if (isCooldownActive()) return;
      isStopped = false; sprintActive = true; sprintScore = 0; sprintLeft = 60;
      recordAudit("SPRINT_START", "Tantangan kilat 60 detik dimulai");
      clearInterval(sprintTimer);
      sprintTimer = setInterval(() => { sprintLeft -= 1; els.valTimer.textContent = `${sprintLeft}s`; if (sprintLeft <= 0) stopSession(true); }, 1000);
      saveState(); render();
    }

    function validateName() {
      const t = I18N[state.lang] || I18N.id;
      if (!state.name.trim()) { els.feedbackText.textContent = t.needName; els.feedbackText.className = "feedback err"; els.learnerName.focus(); return false; }
      return true;
    }

    function escapeHtml(str) {
      return String(str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
    }

    function downloadWordDoc(filename, title, subtitle, metaLines, tableHeaders, tableRows) {
      const headerHtml = tableHeaders.map((h) => `<th style="border:1px solid #94a3b8;padding:6px;background:#e2e8f0;text-align:left;">${escapeHtml(h)}</th>`).join("");
      const bodyHtml = tableRows.map((row) => `<tr>${row.map((cell) => `<td style="border:1px solid #cbd5e1;padding:6px;">${escapeHtml(cell)}</td>`).join("")}</tr>`).join("");
      const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${escapeHtml(title)}</title></head><body style="font-family:Calibri,Arial,sans-serif;color:#0f172a;">
        <h1 style="color:#1d4ed8;margin-bottom:4px;">${escapeHtml(title)}</h1>
        <p style="color:#475569;margin-top:0;">${escapeHtml(subtitle)}</p>
        <p style="font-size:11pt;">${metaLines.map((l) => escapeHtml(l)).join("<br/>")}</p>
        <table style="width:100%;border-collapse:collapse;margin-top:12px;font-size:10pt;">
          <thead><tr>${headerHtml}</tr></thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </body></html>`;
      const blob = new Blob(["\ufeff" + html], { type: "application/msword" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
    }

    function exportCertificateJpg() {
      if (!validateName()) return;
      const t = I18N[state.lang] || I18N.id; const m = getMetrics();
      const tz = getTimeZoneLabel();
      const body = t.certBody(state.age, levelLabel(state.level, t), m.attempted, m.uniqueSolved, m.acc, state.stars, formatLastAction(t), state.stopCount, state.resumeCount, state.signatureTimestamp || "-");
      const canvas = document.createElement("canvas"); canvas.width = 1600; canvas.height = 1120; const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 20; ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);
      ctx.fillStyle = "#1d4ed8"; ctx.textAlign = "center"; ctx.font = "bold 54px 'Segoe UI', sans-serif"; ctx.fillText(t.certTitle, canvas.width / 2, 195, canvas.width - 200);
      ctx.fillStyle = "#475569"; ctx.font = "34px 'Segoe UI', sans-serif"; ctx.fillText(t.presented, canvas.width / 2, 290);
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 80px 'Segoe UI', sans-serif"; ctx.fillText(state.name.trim(), canvas.width / 2, 410, canvas.width - 200);
      ctx.font = "28px 'Segoe UI', sans-serif"; ctx.fillStyle = "#334155"; ctx.fillText(body, canvas.width / 2, 560, canvas.width - 200);
      const drawFooter = () => {
        ctx.font = "30px 'Segoe UI', sans-serif"; ctx.fillStyle = "#64748b"; ctx.fillText(t.certDate(formatDate(), state.ip, tz), canvas.width / 2, 960);
        const link = document.createElement("a"); const safeName = state.name.trim().replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g, "_");
        link.download = `certificate_${state.age}_${state.level}_${safeName}.jpg`; link.href = canvas.toDataURL("image/jpeg", 0.94); link.click();
        recordAudit("EXPORT_JPG", `Unduh sertifikat ${safeName}`); saveState();
      };
      if (state.signatureData) {
        const sigImg = new Image();
        sigImg.onload = () => {
          ctx.drawImage(sigImg, canvas.width / 2 - 210, 650, 420, 120); ctx.strokeStyle = "#334155"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 240, 780); ctx.lineTo(canvas.width / 2 + 240, 780); ctx.stroke();
          ctx.font = "26px 'Segoe UI', sans-serif"; ctx.fillStyle = "#334155"; ctx.fillText(`${t.sigPrintLabel} (${state.signatureTimestamp || "-"})`, canvas.width / 2, 822); drawFooter();
        };
        sigImg.src = state.signatureData;
      } else drawFooter();
    }

    function clearStorageAll() {
      if (!requireParentUnlocked("Reset Penyimpanan")) return;
      const keepIp = state.ip, keepLang = state.lang, keepPin = state.parentPinHash;
      clearInterval(sprintTimer); sprintActive = false; sprintLeft = 60; isStopped = false;
      reviewSession = { active: false, queue: [], idx: 0 }; activePreset = null; sessionStartMs = Date.now();
      [STORAGE_KEY, "little_sprouts_math_v11", "little_sprouts_math_v10", "little_sprouts_math_v9"].forEach((k) => localStorage.removeItem(k));
      state = defaultState(); state.ip = keepIp; state.lang = keepLang; state.parentPinHash = keepPin; state.parentLocked = Boolean(keepPin);
      state.lastAction = { type: "clear", level: state.level, index: 1 };
      recordAudit("CLEAR_STORAGE", "Reset penyimpanan, histori & rantai audit");
      lastAttempt = null; saveState(); render(); openBirthModalIfNeeded();
      els.feedbackText.textContent = (I18N[state.lang] || I18N.id).cleared; els.feedbackText.className = "feedback ok";
    }

    let drawingSig = false;
    function getCanvasPoint(e) {
      const rect = els.sigCanvas.getBoundingClientRect();
      return { x: (e.clientX - rect.left) * (els.sigCanvas.width / rect.width), y: (e.clientY - rect.top) * (els.sigCanvas.height / rect.height) };
    }
    els.sigCanvas.addEventListener("pointerdown", (e) => {
      drawingSig = true; els.sigCanvas.setPointerCapture(e.pointerId);
      const ctx = els.sigCanvas.getContext("2d"); const pt = getCanvasPoint(e);
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pt.x, pt.y);
    });
    els.sigCanvas.addEventListener("pointermove", (e) => { if (!drawingSig) return; const ctx = els.sigCanvas.getContext("2d"); const pt = getCanvasPoint(e); ctx.lineTo(pt.x, pt.y); ctx.stroke(); });
    const finishSigStroke = async () => {
      if (!drawingSig) return; drawingSig = false;
      state.signatureData = els.sigCanvas.toDataURL("image/png");
      state.signatureTimestamp = new Date().toLocaleString(LOCALE_MAP[state.lang] || "id-ID");
      state.signatureHash = await sha256Hex(`${state.signatureData}|${state.signatureTimestamp}`);
      recordAudit("SIG_SAVE", `TTD tersimpan + SHA-256 ${state.signatureHash.slice(0, 10)}`); saveState(); render();
    };
    els.sigCanvas.addEventListener("pointerup", finishSigStroke); els.sigCanvas.addEventListener("pointercancel", finishSigStroke);
    els.verifySigBtn.addEventListener("click", () => verifySignatureIntegrity(true));
    els.clearSigBtn.addEventListener("click", () => { state.signatureData = ""; state.signatureTimestamp = ""; state.signatureHash = ""; recordAudit("SIG_CLEAR", "TTD dihapus"); saveState(); render(); });

    els.speakQuestionBtn.addEventListener("click", () => { const { q, isGeo } = getActiveQuestion(); speakText(getSpokenPrompt(q, isGeo)); });
    els.speakHintBtn.addEventListener("click", () => speakText(els.hintBox.textContent || "Buka petunjuk konsep terlebih dahulu."));
    els.stopSpeechBtn.addEventListener("click", stopSpeech);
    els.autoReadToggle.addEventListener("change", (e) => { state.autoRead = Boolean(e.target.checked); saveState(); });
    els.soundFxToggle.addEventListener("change", (e) => { state.soundFx = Boolean(e.target.checked); saveState(); });
    els.speechRateSelect.addEventListener("change", (e) => { state.speechRate = e.target.value; saveState(); });

    els.storyToggleSelect.addEventListener("change", (e) => {
      state.storyMode = e.target.value === "on";
      recordAudit("STORY_MODE", `Bank cerita budaya lokal: ${state.storyMode ? "AKTIF" : "NONAKTIF"}`);
      saveState(); render();
    });
    els.fontScaleSelect.addEventListener("change", (e) => {
      state.fontScale = Number(e.target.value) || 1;
      recordAudit("FONT_SCALE", `Perbesaran teks: ${Math.round(state.fontScale * 100)}%`);
      saveState(); render();
    });

    els.drillWeakTopicBtn.addEventListener("click", () => {
      const weakest = getWeakestTopic(); if (!weakest) return;
      const ids = [];
      if (weakest.topic.startsWith("geo_")) { state.mode = "geo"; GEO_BANK[state.level].forEach((q) => { if (q.topic === weakest.topic) ids.push(q.id); }); }
      else { state.mode = "arith"; BANK[state.age][state.level].forEach((q) => { if (q.topic === weakest.topic) ids.push(q.id); }); }
      if (!ids.length) return;
      activePreset = { title: `Fokus: ${TOPIC_LABELS[weakest.topic] || weakest.topic}`, questionIds: ids, idx: 0 };
      recordAudit("DRILL_WEAK", `Latihan topik terlemah ${weakest.topic}`); render();
    });
    els.resetTopicStatsBtn.addEventListener("click", () => { if (!requireParentUnlocked("Atur Ulang Peta Kesalahan")) return; state.topicStats = {}; recordAudit("TOPIC_RESET", "Peta kesalahan direset"); saveState(); renderCompetencyMap(); });

    els.presetBtn.addEventListener("click", () => { els.presetStatusText.textContent = ""; els.presetModal.classList.add("open"); });
    els.closePresetBtn.addEventListener("click", () => els.presetModal.classList.remove("open"));
    els.generatePresetBtn.addEventListener("click", () => {
      const baseList = state.mode === "geo" ? GEO_BANK[state.level] : BANK[state.age][state.level];
      const payload = { v: 1, title: (els.presetTitleInput.value || `Paket ${state.age} ${state.level}`).trim(), lang: state.lang, mode: state.mode, level: state.level, age: state.age, questionIds: baseList.slice(0, 10).map((q) => q.id) };
      els.presetCodeArea.value = "PRESET1:" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      els.presetStatusText.textContent = `Preset dibuat (${payload.questionIds.length} soal).`; recordAudit("PRESET_CREATE", payload.title); saveState();
    });
    els.copyPresetBtn.addEventListener("click", async () => {
      if (!els.presetCodeArea.value) return;
      try { await navigator.clipboard?.writeText(els.presetCodeArea.value); els.presetStatusText.textContent = "Kode preset disalin."; }
      catch { els.presetStatusText.textContent = "Salin manual dari kotak teks."; }
    });
    els.applyPresetBtn.addEventListener("click", () => {
      try {
        const raw = els.presetCodeArea.value.trim().replace(/^PRESET1:/, "");
        const payload = JSON.parse(decodeURIComponent(escape(atob(raw))));
        if (!Array.isArray(payload.questionIds) || !payload.questionIds.length) throw new Error("invalid");
        if (I18N[payload.lang]) state.lang = payload.lang;
        if (["arith", "geo"].includes(payload.mode)) state.mode = payload.mode;
        if (LEVELS.includes(payload.level)) state.level = payload.level;
        if (AGES.includes(payload.age)) state.age = payload.age;
        activePreset = { title: payload.title || "Paket Berbagi", questionIds: payload.questionIds, idx: 0 };
        recordAudit("PRESET_APPLY", activePreset.title); saveState(); els.presetModal.classList.remove("open"); render();
      } catch { els.presetStatusText.textContent = "Kode preset tidak valid."; }
    });
    els.exitPresetBtn.addEventListener("click", () => { activePreset = null; render(); });

    function renderClassModal() {
      els.classNameInput.value = state.className || ""; els.classRosterTbody.innerHTML = "";
      (state.classRoster || []).forEach((r) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.age)}</td><td>${escapeHtml(r.level)}</td><td>${r.stars}</td><td>${r.acc}%</td><td>${escapeHtml(r.weakest || "-")}</td><td>${r.sigOk ? "Valid" : "-"}</td>`;
        els.classRosterTbody.appendChild(tr);
      });
      els.classMetaText.textContent = `Total peserta di roster: ${state.classRoster.length}`;
    }
    els.classBtn.addEventListener("click", () => { renderClassModal(); els.classModal.classList.add("open"); });
    els.closeClassBtn.addEventListener("click", () => els.classModal.classList.remove("open"));
    els.saveClassInfoBtn.addEventListener("click", () => { if (!requireParentUnlocked("Ubah Nama Kelas")) return; state.className = els.classNameInput.value.trim(); recordAudit("CLASS_SET", state.className || "(kosong)"); saveState(); render(); renderClassModal(); });
    els.syncRosterBtn.addEventListener("click", async () => {
      const t = I18N[state.lang] || I18N.id; const m = getMetrics(); const weakest = getWeakestTopic(); const sigOk = await verifySignatureIntegrity(false);
      const entry = { name: state.name.trim() || t.unnamed, age: state.age, level: state.level, stars: state.stars, acc: m.acc, weakest: weakest ? (TOPIC_LABELS[weakest.topic] || weakest.topic) : "-", sigOk, updatedAt: new Date().toLocaleTimeString(LOCALE_MAP[state.lang] || "id-ID") };
      const idx = state.classRoster.findIndex((x) => x.name.toLowerCase() === entry.name.toLowerCase());
      if (idx >= 0) state.classRoster[idx] = entry; else state.classRoster.push(entry);
      recordAudit("CLASS_SYNC", `Roster: ${entry.name}`); saveState(); renderClassModal();
    });
    els.exportClassWordBtn.addEventListener("click", () => {
      const rows = (state.classRoster || []).map((r) => [r.name, r.age, r.level, String(r.stars), `${r.acc}%`, r.weakest || "-", r.sigOk ? "Valid" : "-", r.updatedAt || "-"]);
      const chain = verifyAuditChain();
      downloadWordDoc(
        `laporan_kelas_${(state.className || "komunitas").replace(/\s+/g, "_")}.doc`,
        `Laporan Capaian Kelas: ${state.className || "Komunitas"}`,
        "Dokumen Laporan Resmi Studio Matematika Tunas Muda",
        [`Tanggal Cetak: ${new Date().toLocaleString(LOCALE_MAP[state.lang] || "id-ID")}`, `Zona Waktu: ${getTimeZoneLabel()} · IP: ${state.ip}`, `Status Rantai Audit: ${chain.message}`],
        ["Peserta", "Usia", "Tingkat", "Bintang", "Akurasi", "Topik Terlemah", "TTD", "Pembaruan"],
        rows.length ? rows : [["-", "-", "-", "0", "0%", "-", "-", "-"]]
      );
      recordAudit("EXPORT_WORD_CLASS", `Laporan Word kelas: ${state.className || "Komunitas"}`); saveState();
    });
    els.clearClassBtn.addEventListener("click", () => { if (!requireParentUnlocked("Hapus Roster Kelas")) return; state.classRoster = []; recordAudit("CLASS_CLEAR", "Roster dihapus"); saveState(); renderClassModal(); });

    els.parentLockBtn.addEventListener("click", () => { els.parentPinInput.value = ""; els.parentPinMsg.textContent = ""; els.parentLockModal.classList.add("open"); });
    els.closeParentLockBtn.addEventListener("click", () => els.parentLockModal.classList.remove("open"));
    els.setOrUnlockPinBtn.addEventListener("click", async () => {
      if (isCooldownActive()) { els.parentPinMsg.textContent = "Kunci sementara aktif. Tunggu 15 detik sebelum mencoba kembali."; els.parentPinMsg.style.color = "#b91c1c"; return; }
      const pin = els.parentPinInput.value.trim();
      if (!/^\d{4,8}$/.test(pin)) { els.parentPinMsg.textContent = "PIN harus 4–8 digit angka."; els.parentPinMsg.style.color = "#b91c1c"; return; }
      const hash = await sha256Hex(pin);
      if (!state.parentPinHash) {
        state.parentPinHash = hash; state.parentLocked = true; state.pinFailStreak = 0;
        recordAudit("PIN_SET", "PIN fasilitator diatur & dikunci");
        els.parentPinMsg.textContent = "PIN tersimpan & mode terkunci."; els.parentPinMsg.style.color = "var(--success)";
      } else if (hash === state.parentPinHash) {
        state.parentLocked = false; state.pinFailStreak = 0;
        recordAudit("PIN_UNLOCK", "Kunci fasilitator dibuka");
        els.parentPinMsg.textContent = "PIN valid. Kunci dibuka."; els.parentPinMsg.style.color = "var(--success)";
      } else {
        state.pinFailStreak = (Number(state.pinFailStreak) || 0) + 1;
        recordAudit("PIN_FAIL", `Percobaan PIN gagal (${state.pinFailStreak}/${MAX_FAILED_ATTEMPTS})`);
        if (state.pinFailStreak >= MAX_FAILED_ATTEMPTS) { triggerCooldown("Gagal verifikasi PIN 3x"); state.pinFailStreak = 0; els.parentPinMsg.textContent = "Gagal 3 kali. Kunci sementara 15 detik diaktifkan."; }
        else els.parentPinMsg.textContent = `PIN tidak sesuai (${state.pinFailStreak}/${MAX_FAILED_ATTEMPTS}).`;
        els.parentPinMsg.style.color = "#b91c1c"; saveState(); render(); return;
      }
      saveState(); render();
    });
    els.lockNowBtn.addEventListener("click", () => { if (!state.parentPinHash) { els.parentPinMsg.textContent = "Atur PIN terlebih dahulu."; return; } state.parentLocked = true; recordAudit("PIN_LOCK", "Dikunci manual"); saveState(); render(); });
    els.removePinBtn.addEventListener("click", async () => {
      if (!state.parentPinHash || isCooldownActive()) return;
      const hash = await sha256Hex(els.parentPinInput.value.trim());
      if (hash !== state.parentPinHash) {
        state.pinFailStreak = (Number(state.pinFailStreak) || 0) + 1;
        if (state.pinFailStreak >= MAX_FAILED_ATTEMPTS) { triggerCooldown("Gagal hapus PIN 3x"); state.pinFailStreak = 0; }
        els.parentPinMsg.textContent = "Masukkan PIN lama yang valid untuk menghapus PIN."; els.parentPinMsg.style.color = "#b91c1c"; saveState(); return;
      }
      state.parentPinHash = ""; state.parentLocked = false; state.pinFailStreak = 0; recordAudit("PIN_REMOVE", "PIN dihapus"); saveState(); render(); els.parentLockModal.classList.remove("open");
    });

    els.autoAdvanceToggle.addEventListener("change", (e) => { state.autoAdvance = Boolean(e.target.checked); recordAudit("AUTO_ADVANCE", `Lanjut otomatis: ${state.autoAdvance ? "ON" : "OFF"}`); saveState(); });
    els.startReviewBtn.addEventListener("click", () => { if (getNameHistoryCount() < MAX_HISTORY_PER_NAME) return; const q = getWrongQueueForActiveName(); if (!q.length) return; reviewSession = { active: true, queue: q, idx: 0 }; lastAttempt = null; recordAudit("REVIEW_START", `Sesi pengulangan (${q.length} soal)`); saveState(); render(); });
    els.exitReviewBtn.addEventListener("click", () => { reviewSession = { active: false, queue: [], idx: 0 }; lastAttempt = null; recordAudit("REVIEW_EXIT", "Keluar sesi pengulangan"); render(); });
    els.langSelect.addEventListener("change", (e) => { state.lang = e.target.value; saveState(); render(); });
    els.modeSelect.addEventListener("change", (e) => { state.mode = e.target.value; if (state.mode === "geo" && state.age !== "8-10" && state.age !== "11") state.age = "8-10"; activePreset = null; reviewSession.active = false; lastAttempt = null; saveState(); render(); });
    els.levelSelect.addEventListener("change", (e) => { state.level = e.target.value; activePreset = null; reviewSession.active = false; lastAttempt = null; saveState(); render(); });
    els.ageSelect.addEventListener("change", (e) => { state.age = e.target.value; if ((state.age === "8-10" || state.age === "11") && state.mode === "geo") applyLabPanel("geo"); activePreset = null; reviewSession.active = false; lastAttempt = null; saveState(); render(); });
    els.learnerName.addEventListener("input", (e) => { state.name = e.target.value; reviewSession.active = false; saveState(); render(); });
    els.applyBirthYearBtn.addEventListener("click", () => applyBirthYear(els.birthYearInput.value, false));
    els.saveBirthModalBtn.addEventListener("click", () => applyBirthYear(els.modalBirthYear.value, true));
    els.modalBirthYear.addEventListener("keydown", (e) => { if (e.key === "Enter") applyBirthYear(els.modalBirthYear.value, true); });
    els.hintBtn.addEventListener("click", () => els.hintBox.classList.toggle("open"));
    els.stopBtn.addEventListener("click", () => stopSession(false));
    els.gameToggleBtn.addEventListener("click", () => (sprintActive ? stopSession(false) : startSprint()));
    els.startSprintBtn.addEventListener("click", startSprint);
    els.resumeBtn.addEventListener("click", () => {
      const t = I18N[state.lang] || I18N.id; isStopped = false; const { idx } = getActiveQuestion();
      state.resumeCount = (Number(state.resumeCount) || 0) + 1; state.lastAction = { type: "resume", level: state.level, index: idx + 1 };
      recordAudit("SESSION_RESUME", `Melanjutkan di ${state.level} #${idx + 1} (total lanjut: ${state.resumeCount})`);
      saveState(); render(); els.feedbackText.textContent = t.resumedMsg; els.feedbackText.className = "feedback ok";
    });
    els.prevBtn.addEventListener("click", () => {
      if (activePreset) activePreset.idx = Math.max(0, (activePreset.idx || 0) - 1);
      else if (reviewSession.active) reviewSession.idx = Math.max(0, reviewSession.idx - 1);
      else { const { isGeo } = getActiveQuestion(); if (isGeo) state.geoIndex[state.level] = Math.max(0, (state.geoIndex[state.level] || 0) - 1); else state.currentIndex[state.age][state.level] = Math.max(0, (state.currentIndex[state.age][state.level] || 0) - 1); }
      lastAttempt = null; saveState(); render();
    });
    els.nextBtn.addEventListener("click", () => {
      if (activePreset) activePreset.idx = Math.min(activePreset.questionIds.length - 1, (activePreset.idx || 0) + 1);
      else if (reviewSession.active) reviewSession.idx = Math.min(reviewSession.queue.length - 1, reviewSession.idx + 1);
      else { const { isGeo } = getActiveQuestion(); if (isGeo) state.geoIndex[state.level] = Math.min(QUESTIONS_PER_LEVEL - 1, (state.geoIndex[state.level] || 0) + 1); else state.currentIndex[state.age][state.level] = Math.min(QUESTIONS_PER_LEVEL - 1, (state.currentIndex[state.age][state.level] || 0) + 1); }
      lastAttempt = null; saveState(); render();
    });
    els.labMenuSelect.addEventListener("change", (e) => { applyLabPanel(e.target.value); saveState(); });
    ["exploreNum", "simA", "simOp", "simB"].forEach((id) => $(id).addEventListener("input", renderExplore));
    els.newPatternBtn.addEventListener("click", () => { patternSeed = (patternSeed % 5) + 1; renderExplore(); });
    ["geoShapeSelect", "geoP", "geoL", "geoT"].forEach((id) => $(id).addEventListener("input", () => renderGeoLab(I18N[state.lang] || I18N.id)));

    function renderHistoryModal() {
      const t = I18N[state.lang] || I18N.id;
      els.historyTitle.textContent = t.historyTitle; els.closeHistoryBtn.textContent = t.closeBtn; els.clearModalBtn.textContent = t.clear;
      ["thTime", "thName", "thAge", "thLevel", "thQ", "thAns", "thStatus", "thIp"].forEach((id, i) => { $(id).textContent = t.th[i]; });
      els.historyTbody.innerHTML = "";
      [...state.history].reverse().forEach((item) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${escapeHtml(item.time)}</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.age)}</td><td>${escapeHtml(item.level)}</td><td>${escapeHtml(item.question)}</td><td>${escapeHtml(item.chosen)}</td><td class="${item.ok ? "tag-ok" : "tag-err"}">${item.ok ? t.okTag : t.errTag}</td><td>${escapeHtml(item.ip)}</td>`;
        els.historyTbody.appendChild(tr);
      });
      els.historyMeta.textContent = `${t.solved}: ${state.history.length} (maks ${MAX_HISTORY_PER_NAME}/nama) · IP: ${state.ip} · Zona: ${getTimeZoneLabel()}`;
    }
    function renderAuditModal() {
      const t = I18N[state.lang] || I18N.id;
      const chain = verifyAuditChain();
      els.auditTitle.textContent = t.auditTitle; els.closeAuditBtn.textContent = t.closeBtn; els.clearAuditBtn.textContent = t.clearAudit;
      els.chainVerifyBanner.textContent = chain.valid ? `VALID — ${chain.message}` : `PELANGGARAN — ${chain.message}`;
      els.chainVerifyBanner.style.color = chain.valid ? "var(--success)" : "#b91c1c";
      els.auditTbody.innerHTML = "";
      [...state.auditTrail].reverse().forEach((item) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td class="mono">#${item.seq || "-"}</td><td>${escapeHtml(item.time)}<br/><span class="mono">${escapeHtml(item.tz || "UTC")}</span></td><td><strong>${escapeHtml(item.event)}</strong></td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.detail)}</td><td class="mono">${escapeHtml((item.prevHash || "").slice(0, 10))}</td><td class="mono">${escapeHtml((item.hash || "").slice(0, 10))}</td><td>${escapeHtml(item.ip)}</td>`;
        els.auditTbody.appendChild(tr);
      });
      els.auditMeta.textContent = `Total auditTrail: ${state.auditTrail.length}/${MAX_AUDIT_TRAIL} · Seq Terakhir: #${state.auditSeq || 0}`;
    }

    els.historyBtn.addEventListener("click", () => { renderHistoryModal(); els.historyModal.classList.add("open"); });
    els.closeHistoryBtn.addEventListener("click", () => els.historyModal.classList.remove("open"));
    els.auditBtn.addEventListener("click", () => { renderAuditModal(); els.auditModal.classList.add("open"); });
    els.closeAuditBtn.addEventListener("click", () => els.auditModal.classList.remove("open"));
    els.verifyChainBtn.addEventListener("click", () => { const res = verifyAuditChain(); recordAudit("AUDIT_CHAIN_VERIFY", res.valid ? "VALID" : "MISMATCH"); saveState(); renderAuditModal(); });
    els.exportAuditWordBtn.addEventListener("click", () => {
      const chain = verifyAuditChain();
      const rows = (state.auditTrail || []).map((item) => [String(item.seq || "-"), `${item.time} (${item.tz || "UTC"})`, item.event, item.name, item.detail, item.prevHash || "-", item.hash || "-", item.ip]);
      downloadWordDoc(`laporan_audit_berantai_${new Date().toISOString().slice(0, 10)}.doc`, "Laporan Audit Trail Berantai (SHA-256)", "Catatan Integritas Sistem & Aktivitas Peserta Didik",
        [`Status Verifikasi: ${chain.message}`, `Zona Waktu Sistem: ${getTimeZoneLabel()} · IP: ${state.ip}`],
        ["Seq", "Waktu & Zona", "Event", "Nama", "Detail", "Prev Hash", "Hash", "IP"], rows.length ? rows : [["-", "-", "-", "-", "Belum ada catatan", "-", "-", "-"]]);
      recordAudit("EXPORT_WORD_AUDIT", "Unduh laporan Word audit trail"); saveState();
    });
    els.clearAuditBtn.addEventListener("click", () => { if (!requireParentUnlocked("Bersihkan Audit Trail")) return; state.auditTrail = []; recordAudit("AUDIT_CLEAR", "Audit trail dibersihkan (rantai berlanjut, history tetap)"); saveState(); render(); renderAuditModal(); });
    els.clearBtn.addEventListener("click", clearStorageAll); els.clearModalBtn.addEventListener("click", clearStorageAll);

    els.openExportPreviewBtn.addEventListener("click", () => {
      if (!validateName()) return;
      syncPrintCertificate();
      els.exportPreviewModal.classList.add("open");
    });
    els.closeExportPreviewBtn.addEventListener("click", () => els.exportPreviewModal.classList.remove("open"));
    els.printPdfBtn.addEventListener("click", () => {
      if (!validateName()) return;
      recordAudit("EXPORT_PDF", `Cetak/PDF sertifikat ${state.name.trim()}`);
      saveState();
      syncPrintCertificate();
      els.exportPreviewModal.classList.remove("open");
      window.print();
    });
    els.downloadJpgBtn.addEventListener("click", () => {
      exportCertificateJpg();
      els.exportPreviewModal.classList.remove("open");
    });

    render();
    openBirthModalIfNeeded();
    detectIp();
