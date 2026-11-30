/**
 * Generator for CT-CCI and CT-SDI Revised Methodology Word Documents (.docx)
 * Based on: "Comparative Cradle-to-Gate Life Cycle Assessment of Green Coffee Bean
 * Production with Integrated Coffee Residue Valorization" (Novizar Nazir et al., 2025/2026)
 */

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  Header,
  Footer,
  PageNumber,
  NumberFormat
} from 'docx';
import fs from 'fs';
import path from 'path';

// Common Palette
const COLOR_PRIMARY = '1B365D';   // Deep Navy
const COLOR_SECONDARY = '2E5B88'; // Slate Blue
const COLOR_ACCENT = '2E7D32';    // Forest Green (Circularity)
const COLOR_MUTED = '555555';     // Charcoal text
const COLOR_BG_LIGHT = 'F4F7FA';  // Soft gray-blue background
const COLOR_TABLE_HDR = 'E8EEF5'; // Table header background
const COLOR_BORDER = 'C5D1DE';    // Soft border

function createHeader(title) {
  return new Header({
    children: [
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          new TextRun({
            text: `CircularTrace Platform • ${title}`,
            size: 18,
            color: '888888',
            font: 'Arial'
          })
        ]
      })
    ]
  });
}

function createFooter() {
  return new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: 'Halaman ',
            size: 18,
            color: '888888',
            font: 'Arial'
          }),
          new TextRun({
            children: [PageNumber.CURRENT],
            size: 18,
            color: '888888',
            font: 'Arial'
          }),
          new TextRun({
            text: ' dari ',
            size: 18,
            color: '888888',
            font: 'Arial'
          }),
          new TextRun({
            children: [PageNumber.TOTAL_PAGES],
            size: 18,
            color: '888888',
            font: 'Arial'
          }),
          new TextRun({
            text: ' • Dokumen Standar Metodologi CircularTrace',
            size: 18,
            color: '888888',
            font: 'Arial'
          })
        ]
      })
    ]
  });
}

function createTitleBlock(title, subtitle, meta = {}) {
  return [
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { before: 200, after: 100 },
      children: [
        new TextRun({
          text: title,
          bold: true,
          size: 44,
          color: COLOR_PRIMARY,
          font: 'Arial'
        })
      ]
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: subtitle,
          italics: true,
          size: 26,
          color: COLOR_SECONDARY,
          font: 'Arial'
        })
      ]
    }),
    // Metadata Callout Box
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        left: { style: BorderStyle.SINGLE, size: 36, color: COLOR_PRIMARY }
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              shading: { fill: COLOR_BG_LIGHT, type: ShadingType.CLEAR },
              margins: { top: 140, bottom: 140, left: 180, right: 180 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({ text: 'Rujukan Riset Utama: ', bold: true, size: 20, font: 'Arial' }),
                    new TextRun({
                      text: meta.paperTitle || 'Comparative Cradle-to-Gate Life Cycle Assessment of Green Coffee Bean Production with Integrated Coffee Residue Valorization',
                      italics: true,
                      size: 20,
                      font: 'Arial'
                    })
                  ]
                }),
                new Paragraph({
                  children: [
                    new TextRun({ text: 'Tim Peneliti: ', bold: true, size: 20, font: 'Arial' }),
                    new TextRun({ text: meta.authors || 'Novizar Nazir, Daimon Syukri, Tuty Anggraini, Jayus, Asmak Afriliana, Joni Kusnadi, Dian Widya Ningtyas, Rika Ampuh Hadiguna, Annisyia Zarina Putri, Rince Alfia Fadri, Aisyah Shakira Putri, Yulianti (2025/2026)', size: 20, font: 'Arial' })
                  ]
                }),
                new Paragraph({
                  children: [
                    new TextRun({ text: 'Dukungan Pendanaan: ', bold: true, size: 20, font: 'Arial' }),
                    new TextRun({ text: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi RI (Skema RIKUB 2025, Kontrak No. 008/C3/DT.05.00/2025)', size: 20, font: 'Arial' })
                  ]
                }),
                new Paragraph({
                  children: [
                    new TextRun({ text: 'Versi Modul: ', bold: true, size: 20, font: 'Arial' }),
                    new TextRun({ text: meta.version || 'CircularTrace Standard v2.0 (LCA Integrated)', size: 20, font: 'Arial' }),
                    new TextRun({ text: ' | Tanggal Rilis: ', bold: true, size: 20, font: 'Arial' }),
                    new TextRun({ text: 'November 2026', size: 20, font: 'Arial' })
                  ]
                })
              ]
            })
          ]
        })
      ]
    }),
    new Paragraph({ spacing: { after: 300 } })
  ];
}

function createHeading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 150 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 30,
        color: COLOR_PRIMARY,
        font: 'Arial'
      })
    ]
  });
}

function createHeading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 100 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 24,
        color: COLOR_SECONDARY,
        font: 'Arial'
      })
    ]
  });
}

function createHeading3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 80 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 21,
        color: COLOR_MUTED,
        font: 'Arial'
      })
    ]
  });
}

function createBodyP(text, options = {}) {
  return new Paragraph({
    alignment: options.align || AlignmentType.JUSTIFIED,
    spacing: { before: options.before || 60, after: options.after || 120 },
    children: [
      new TextRun({
        text,
        size: 21,
        font: 'Arial',
        color: '333333',
        bold: options.bold || false,
        italics: options.italics || false
      })
    ]
  });
}

function createCallout(title, bodyText, borderCol = COLOR_PRIMARY) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      left: { style: BorderStyle.SINGLE, size: 30, color: borderCol }
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: COLOR_BG_LIGHT, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
            children: [
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({
                    text: title,
                    bold: true,
                    size: 21,
                    color: borderCol,
                    font: 'Arial'
                  })
                ]
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: bodyText,
                    size: 20,
                    font: 'Arial',
                    color: '333333'
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

function createTable(headers, rowsData, widths = null) {
  const tableRows = [];

  // Header Row
  const headerCells = headers.map((h, i) => {
    const cellProps = {
      shading: { fill: COLOR_TABLE_HDR, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: h, bold: true, size: 19, font: 'Arial', color: COLOR_PRIMARY })]
        })
      ]
    };
    if (widths && widths[i]) {
      cellProps.width = { size: widths[i], type: WidthType.PERCENTAGE };
    }
    return new TableCell(cellProps);
  });
  tableRows.push(new TableRow({ children: headerCells }));

  // Data Rows
  rowsData.forEach((row, rIdx) => {
    const isAlt = rIdx % 2 === 1;
    const cells = row.map((cellText, i) => {
      const cellProps = {
        shading: isAlt ? { fill: 'FAFCFE', type: ShadingType.CLEAR } : { fill: 'FFFFFF', type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [
          new Paragraph({
            alignment: i === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
            children: [new TextRun({ text: String(cellText), size: 19, font: 'Arial', color: '333333' })]
          })
        ]
      };
      if (widths && widths[i]) {
        cellProps.width = { size: widths[i], type: WidthType.PERCENTAGE };
      }
      return new TableCell(cellProps);
    });
    tableRows.push(new TableRow({ children: cells }));
  });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 8, color: COLOR_BORDER },
      bottom: { style: BorderStyle.SINGLE, size: 8, color: COLOR_BORDER },
      left: { style: BorderStyle.SINGLE, size: 8, color: COLOR_BORDER },
      right: { style: BorderStyle.SINGLE, size: 8, color: COLOR_BORDER },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
      insideVertical: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' }
    },
    rows: tableRows
  });
}

// ============================================================================
// BUILD DOCUMENT 1: CT-CCI REVISION METHODOLOGY
// ============================================================================
export async function buildCtCciDoc() {
  const children = [
    ...createTitleBlock(
      'METODE PENGHITUNGAN COFFEE CIRCULARITY INDEX (CT-CCI) REVISI',
      'Integrasi Neraca Massa Biofisik dan Valorisasi Residu Kopi Berbasis Riset LCA Cradle-to-Gate',
      {
        paperTitle: 'Comparative Cradle-to-Gate Life Cycle Assessment of Green Coffee Bean Production with Integrated Coffee Residue Valorization (Novizar Nazir et al.)',
        version: 'CT-CCI Engine v2.0 (LCA Calibrated)'
      }
    ),

    createHeading1('1. Latar Belakang & Rasional Ilmiah'),
    createBodyP('Coffee Circularity Index (CT-CCI) adalah metrik terstandardisasi yang dikembangkan oleh platform CircularTrace untuk mengukur efisiensi sirkularitas material, energi, dan air pada fasilitas pengolahan kopi primer. Metodologi awal CT-CCI v1.0 yang berbasis evaluasi generik kini direvisi secara fundamental mengacu pada naskah hasil penelitian terkini: "Comparative Cradle-to-Gate Life Cycle Assessment of Green Coffee Bean Production with Integrated Coffee Residue Valorization" (Novizar Nazir dkk., 2025/2026).'),
    createBodyP('Riset tersebut membuktikan bahwa pada pengolahan kopi konvensional, green coffee bean hanya merepresentasikan 12% hingga 14% dari total massa ceri merah segar. Sisanya—sebanyak 86% hingga 88%—menjadi hasil samping organik berupa kulit buah basah (pulp ~43%), lendir (mucilage), dan kulit tanduk kering (parchment ~4.5%). Tanpa pengelolaan terstruktur (Skenario S0 - Baseline), residu ini mengalami degradasi anaerobik yang menghasilkan emisi metana (CH4) buronan sebesar 4.20 kg CO2-eq/kg green bean dan lindi yang mencemari air.'),
    createBodyP('Revisi CT-CCI v2.0 menyelaraskan penghitungan sirkularitas dengan neraca massa terverifikasi SimaPro dan 5 skenario valorisasi (S1 s/d S5) dari hasil penelitian Nazir dkk., sehingga angka indeks mencerminkan efisiensi biofisik nyata di pabrik dan perkebunan.'),

    createHeading1('2. Batas Sistem, Satuan Fungsional & Neraca Massa Dasar'),
    createBodyP('Seluruh penghitungan CT-CCI mengadopsi batasan sistem cradle-to-gate yang ketat, mencakup: (1) Budidaya pertanian di kebun rakyat; (2) Transportasi ceri panen ke wet mill; (3) Pengolahan primer (pulping, fermentasi, pencucian, pengeringan, hulling); dan (4) Valorisasi hasil samping hingga pintu gerbang pabrik (mill gate).'),
    createCallout(
      'Definisi Satuan Fungsional (Functional Unit / FU)',
      '1.000 kg Green Coffee Bean (Biji Kopi Beras Komersial) pada kadar air terstandarisasi 12% basis basah (wet basis), selaras dengan SNI 01-2907-2008 dan spesifikasi perdagangan internasional.'
    ),
    createParagraphSpace(120),
    createBodyP('Berdasarkan data inventori primer 10 tahun siklus perkebunan agroforestri (hasil kumulatif 6,662 kg green bean/ha), neraca massa fisik per Functional Unit adalah sebagai berikut:'),

    createTable(
      ['Komponen Aliran Alami', 'Persentase Massa Ceri', 'Massa per FU (Wet Basis)', 'Kadar Air (%)', 'Massa Kering per FU (Dry Matter)'],
      [
        ['Ceri Kopi Merah Segar (Input)', '100.0%', '7.143 kg', '65.0% - 70.0%', '2.357 kg DM'],
        ['Green Coffee Beans (Produk Utama)', '14.0%', '1.000 kg', '12.0%', '0.880 kg DM'],
        ['Fresh Coffee Pulp (Kulit Buah Basah)', '43.0%', '3.072 kg', '78.0%', '0.676 kg DM'],
        ['Dry Parchment Husks (Kulit Tanduk Kering)', '4.5%', '0.321 kg', '13.5%', '0.278 kg DM'],
        ['Mucilage, Air Lindi & Susut Pengolahan', '38.5%', '2.750 kg', 'Bervariasi', '0.523 kg DM'],
        ['TOTAL HASIL SAMPING PADAT UTAMA', '47.5%', '3.393 kg basah', '-', '0.954 kg DM / kg GB']
      ],
      [30, 16, 18, 16, 20]
    ),
    createParagraphSpace(120),

    createHeading1('3. Formula Inti Matematis CT-CCI Revisi'),
    createBodyP('CT-CCI dihitung dalam skala 0 hingga 100 dengan rumus multikriteria tertimbang:'),
    createCallout(
      'Persamaan Utama CT-CCI',
      'CT-CCI = 100 × [w_CMI · CMI + w_BVC · BVC + w_WC · WC + w_RE · RE]\n' +
      'di mana:\n' +
      '• CMI = Circular Material Input (Bobot dasar w_1 = 0.20)\n' +
      '• BVC = Byproduct Valorization Circularity (Bobot dasar w_2 = 0.45)\n' +
      '• WC = Water Circularity (Bobot dasar w_3 = 0.20)\n' +
      '• RE = Renewable and Recovered Energy (Bobot dasar w_4 = 0.15)'
    ),
    createParagraphSpace(120),
    createBodyP('Ketentuan Normalisasi Dinamis: Jika suatu komponen terbukti sah NOT_APPLICABLE (misal fasilitas tidak menggunakan bahan penolong kimia sama sekali sehingga CMI tidak berlaku), maka bobot komponen tersebut dihilangkan dan sisa bobot dinormalisasi ulang hingga berjumlah 1.00.'),

    createHeading1('4. Spesifikasi & Dekomposisi Tiap Komponen'),

    createHeading2('4.1. Byproduct Valorization Circularity (BVC) - Bobot 45%'),
    createBodyP('BVC mengukur proporsi massa kering hasil samping yang berhasil divalorisasi ke dalam jalur sirkular produktif yang diaudit, dibandingkan total hasil samping padat yang dihasilkan:'),
    createCallout(
      'Formula Komponen BVC',
      'BVC = [ Σ (M_utilized,i_DM × VF_i) ] / M_total_generated_DM\n' +
      'dengan M_total_generated_DM = 0.954 kg DM per kg Green Bean.'
    ),
    createParagraphSpace(100),
    createBodyP('Faktor Valorisasi (Valorization Factor / VF) disusun berdasarkan 5-Tier Biorefinery Hierarchy dari riset Nazir dkk. (2026):'),

    createTable(
      ['Tingkat Valorisasi', 'Jalur Valorisasi (Rujukan Riset)', 'Faktor VF', 'Karakteristik & Bukti SimaPro'],
      [
        ['Tier 1 (Tertinggi)', 'Cascading Biorefinery & NADES Green Extraction (S5)', '1.00', 'Ekstraksi polifenol fungsional (5% yield = 0.020 kg solids) + Pengomposan 95% residu cake (0.380 kg DM -> 0.190 kg kompos). Memaksimalkan nilai tambah bahan hayati sebelum dikembalikan ke tanah.'],
        ['Tier 2 (Tinggi)', 'Closed-Loop Soil Amendment / Pengomposan Pulp (S1, S3)', '0.85', 'Pengomposan aktif 45 hari; kompos matang (1.6% N, 0.3% P2O5, 2.8% K2O) dikembalikan ke kebun untuk mensubstitusi pupuk mineral NPK.'],
        ['Tier 3 (Menengah-Tinggi)', 'Food-Grade Co-Product Upcycling / Teh Cascara (S4)', '0.75', 'Kulit buah segar mutu pangan (65% fraksi) dicuci higienis, dikeringkan, dan dikemas menjadi teh cascara (0.058 kg/FU). VF disesuaikan karena penalti energi pengeringan & sisa 35% pulp.'],
        ['Tier 4 (Menengah)', 'Closed-Loop Thermal Energy Recovery / Briket Parchment (S2, S3)', '0.50', 'Kulit tanduk dipadatkan hidrolik menjadi briket (17.8 MJ/kg), dibakar pada tungku rotary dryer (efisiensi 65%) menggantikan bahan bakar fosil diesel.'],
        ['Tier 5 (Linier)', 'Open Dumping / Open Burning (S0)', '0.00', 'Residu dibuang menumpuk di sekitar pabrik atau dibakar terbuka tanpa pemulihan energi; menimbulkan emisi metana buronan dan lindi.']
      ],
      [20, 25, 12, 43]
    ),
    createParagraphSpace(120),

    createHeading2('4.2. Circular Material Input (CMI) - Bobot 20%'),
    createBodyP('CMI mengukur tingkat pemanfaatan material sirkular/daur ulang dalam seluruh input bahan penolong operasional:'),
    createCallout(
      'Formula Komponen CMI',
      'CMI = M_circular_support_DM / M_total_support_DM\n' +
      'Dalam konteks rantai pasok terintegrasi Nazir dkk.:\n' +
      '1. Pada On-Farm: Substitusi pupuk sintetis oleh kompos organik (menggantikan 3.47 g Urea, 1.05 g SP-36, dan 8.07 g KCl per FU).\n' +
      '2. Pada Pengolahan Ekstraksi (S5): Rasio pelarut NADES daur ulang (85% recovery solvent = 0.510 kg) berbanding total pelarut (0.600 kg charge).'
    ),
    createParagraphSpace(120),

    createHeading2('4.3. Water Circularity (WC) - Bobot 20%'),
    createBodyP('WC mengukur proporsi air yang didaur ulang atau disirkulasikan kembali dalam proses pengolahan basah dan hidrasi pengomposan:'),
    createCallout(
      'Formula Komponen WC',
      'WC = V_water_reused / (V_water_new + V_water_reused)\n' +
      'Riset Nazir dkk. mengidentifikasi hotspot penggunaan air:\n' +
      '• Baseline S0: 0.85 m3 world-eq / FU.\n' +
      '• Hidrasi Pengomposan (S1, S3): Membutuhkan 0.35 m3 air/ton pulp (+7.1% hingga +8.2% vs S0).\n' +
      '• Pencucian Higienis Cascara (S4): 1.8 L air/kg cascara, total air melonjak +38.8% (1.18 m3).\n' +
      '• Ekstraksi NADES (S5): Pencucian dan pemisahan membutuhkan 1.10 L air, total sistem 1.05 m3.'
    ),
    createParagraphSpace(120),

    createHeading2('4.4. Renewable & Recovered Energy (RE) - Bobot 15%'),
    createBodyP('RE mengukur pangsa energi terbarukan dan energi yang dipulihkan (recovered) dalam seluruh bauran energi operasional pabrik:'),
    createCallout(
      'Formula Komponen RE',
      'RE = (E_briquette_thermal + E_solar + E_renewable_elec) / E_total_energy\n' +
      'Hasil Riset S2 & S3:\n' +
      'Kulit tanduk kering (0.321 kg/FU) memiliki nilai kalor 17.8 MJ/kg. Pada tungku efisiensi 65%, briket menghasilkan 3.71 MJ panas efektif/FU. Kebutuhan pengeringan rotary dryer konvensional adalah 0.08 L solar (2.87 MJ). Oleh karena itu, pemanfaatan briket parchment mampu mencapai 100% substitusi panas rotary drying (RE_thermal = 1.00).'
    ),
    createParagraphSpace(140),

    createHeading1('5. Matriks Benchmark Skenario Hasil Penelitian (S0 s/d S5)'),
    createBodyP('Tabel berikut menyajikan simulasi penghitungan indeks CT-CCI untuk keenam skenario yang diteliti oleh Nazir dkk. (2025/2026):'),

    createTable(
      ['Skenario Valorisasi', 'BVC (%)', 'CMI (%)', 'WC (%)', 'RE (%)', 'Skor CT-CCI', 'Status Sirkularitas'],
      [
        ['S0: Baseline (Unmanaged Dumping)', '0.00%', '0.00%', '0.00%', '0.00%', '0.00', 'Linier Total (Take-Make-Dispose)'],
        ['S1: Pulp Composting', '60.30%', '25.00%', '15.00%', '0.00%', '35.14', 'Sirkularitas Rendah-Menengah'],
        ['S2: Parchment Briquetting', '14.60%', '0.00%', '0.00%', '100.00%', '25.12', 'Sirkularitas Parsial (Energi)'],
        ['S3: Integrated Compost + Briquettes', '74.90%', '25.00%', '18.00%', '100.00%', '57.31', 'Sirkularitas Baik (Simbiosis Industri)'],
        ['S4: Cascara Tea Upcycling', '53.20%', '0.00%', '10.00%', '15.00%', '28.19', 'Sirkularitas Parsial (Food Upcycling)'],
        ['S5: Cascara NADES Extraction + Compost', '82.50%', '85.00%', '22.00%', '35.00%', '63.78', 'Sirkularitas Unggul (Cascading Biorefinery)']
      ],
      [24, 12, 12, 12, 12, 13, 15]
    ),
    createParagraphSpace(140),

    createHeading1('6. Aturan Audit, Verifikasi & Validasi'),
    createBodyP('Untuk mencegah klaim palsu dan manipulasi data sirkularitas, sistem CircularTrace menerapkan 3 aturan validasi otomatis:'),
    createBodyP('1. Batas Neraca Fisik Maksimal: Massa hasil samping yang diklaim tersirkulasi tidak boleh melebihi plafon bioperiode (maksimal 0.676 kg DM pulp dan 0.278 kg DM parchment per kg green bean).'),
    createBodyP('2. Larangan Mengkreditkan Massa Pelarut/Air: Penambahan pelarut NADES (asam sitrat + kolin klorida) atau air hidrasi kompos tidak boleh menambah massa kering residu yang dikreditkan dalam pembilang BVC.'),
    createBodyP('3. Verifikasi Bukti Faktual: Setiap klaim pemanfaatan wajib menyertakan ID bukti (surat jalan briket, delivery order kompos ke kebun, sertifikat analisis fitokimia ekstrak) dan tanggal realisasi nyata.')
  ];

  const doc = new Document({
    headers: { default: createHeader('Metode CT-CCI Revisi') },
    footers: { default: createFooter() },
    sections: [{ properties: {}, children }]
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.resolve('docs', 'Metode_Penghitungan_CT-CCI_Revisi_LCA.docx');
  fs.writeFileSync(outPath, buffer);
  console.log(`[DOCX] Berhasil membuat CT-CCI Word Doc di: ${outPath} (${buffer.length} bytes)`);
  return outPath;
}

// ============================================================================
// BUILD DOCUMENT 2: CT-SDI REVISION METHODOLOGY
// ============================================================================
export async function buildCtSdiDoc() {
  const children = [
    ...createTitleBlock(
      'METODE PENGHITUNGAN COFFEE SUSTAINABILITY DIMENSION INDEX (CT-SDI) REVISI',
      'Integrasi Analisis Dampak Siklus Hidup (LCA ReCiPe 2016 Midpoint), Resolusi Trade-Off Lingkungan, dan Prinsip Pelaporan Ganda ISO 14044',
      {
        paperTitle: 'Comparative Cradle-to-Gate Life Cycle Assessment of Green Coffee Bean Production with Integrated Coffee Residue Valorization (Novizar Nazir et al.)',
        version: 'CT-SDI Engine v2.0 (LCA Guardrails)'
      }
    ),

    createHeading1('1. Landasan Filosofis & Kerangka Metodologi'),
    createBodyP('Coffee Sustainability Dimension Index (CT-SDI) adalah indeks multi-dimensi yang mengukur kinerja keberlanjutan fasilitas dan rantai pasok kopi dalam 4 pilar terintegrasi: Lingkungan (Environmental - E), Sosial (Social - S), Ekonomi (Economic - Ec), dan Tata Kelola (Governance - G). Metodologi CT-SDI v2.0 direvisi secara substansial mengadopsi hasil temuan riset LCA mutakhir Nazir dkk. (2025/2026).'),
    createBodyP('Prinsip Utama CT-SDI adalah Non-Kompensatoris (Non-Compensable Guardrails): skor tinggi pada dimensi ekonomi atau sosial tidak pernah diizinkan menutupi degradasi lingkungan kritis atau pelanggaran hak asasi. Peningkatan efisiensi sirkularitas (CT-CCI) harus senantiasa diuji terhadap batas aman ekologis (safe-operating boundaries) yang diukur oleh CT-SDI.'),

    createHeading1('2. Formula Inti CT-SDI'),
    createCallout(
      'Persamaan Indeks CT-SDI',
      'CT-SDI = ( E + S + Ec + G ) / 4\n' +
      'di mana setiap dimensi memiliki rentang nilai 0.00 hingga 100.00.\n' +
      'Skor gabungan hanya diterbitkan jika seluruh 4 dimensi memenuhi ambang validitas data (minimal 2 indikator berlaku per dimensi dan cakupan bukti 100%).'
    ),
    createParagraphSpace(120),

    createHeading1('3. Revisi Dimensi Lingkungan (E) dengan 5 Kategori Dampak LCA ReCiPe 2016 Midpoint'),
    createBodyP('Temuan paling krusial dari riset Nazir dkk. adalah terjadinya pergeseran beban lingkungan (burden shifting) yang tidak terduga pada skenario ekonomi sirkular:'),
    createBodyP('• Pengomposan pulp (S1 & S3) berhasil menurunkan jejak karbon hingga -15.5% s.d. -31.4% dan asidifikasi hingga -13.9%, namun meningkatkan konsumsi air (+7.1% s.d. +8.2%) dan memicu eutrofikasi perairan tawar (+8.7% s.d. +10.9%) akibat pencucian lindi fosfat.'),
    createBodyP('• Pembakaran briket parchment (S2) memangkas kelangkaan fosil hingga -28.8%, tetapi meningkatkan asidifikasi terestrial sebesar +8.3% akibat pelepasan gas buang NOx/SOx dari pembakaran biomassa tanpa filter cerobong.'),
    createBodyP('Oleh karena itu, 3 indikator inti Dimensi Lingkungan (E1, E2, E3) direvisi untuk secara langsung memantau kelima kategori midpoint ReCiPe 2016:'),

    createTable(
      ['Kode Indikator', 'Nama Indikator Lingkungan', 'Kategori Midpoint ReCiPe 2016 Terintegrasi', 'Ambang Batas Target & Safeguard'],
      [
        ['E1', 'Pengelolaan Air & Pengendalian Eutrofikasi', 'Water Consumption (m3 world-eq) & Freshwater Eutrophication (kg P-eq)', 'Tolok ukur baseline: 0.85 m3 air/FU dan 0.0046 kg P-eq/FU. Fasilitas wajib memiliki bak penampung lindi tertutup dan sistem resirkulasi air lindi kompos.'],
        ['E2', 'Dekarbonisasi & Transisi Energi Fosil', 'Climate Change (kg CO2-eq) & Fossil Resource Scarcity (kg oil-eq)', 'Tolok ukur baseline: 4.20 kg CO2-eq/FU dan 1.32 kg oil-eq/FU. Target reduksi emisi GRK minimal -15% (S1) hingga -31% (S3) dengan substitusi briket biomassa.'],
        ['E3', 'Pengendalian Asidifikasi & Integritas Lahan', 'Terrestrial Acidification (kg SO2-eq)', 'Tolok ukur baseline: 0.0360 kg SO2-eq/FU. Batas atas asidifikasi maksimal 0.0340 kg SO2-eq (S3). Tungku briket wajib dilengkapi siklon/scrubber penangkap partikulat dan gas buang asam.']
      ],
      [12, 28, 30, 30]
    ),
    createParagraphSpace(120),

    createHeading1('4. Prinsip Anti-Greenwashing & Pelaporan Ganda (Dual Reporting Rule ISO 14044)'),
    createHeading2('4.1. Fenomena "The Cascara Allocation Paradox"'),
    createBodyP('Dalam wacana komersial, cascara sering dikampanyekan sebagai "zero-waste superfood" yang menyelamatkan lingkungan. Jika praktisi hanya melihat jejak karbon produk green bean yang dialokasikan (allocated footprint) pada Tabel 2 riset Nazir dkk., skenario S4 (teh cascara) dan S5 (ekstrak NADES) tampak sangat ramah lingkungan (jejak green bean turun menjadi 3.88 kg dan 3.77 kg CO2-eq/FU).'),
    createBodyP('Namun dekomposisi biofisik sistem seutuhnya (Tabel 3 & Gambar 4 riset) membuktikan sebaliknya:'),
    createCallout(
      'Paradoks Alokasi Skenario S4',
      'Pada Skenario S4, emisi GRK sistem fisik seutuhnya justru MENINGKAT sebesar +2.86% (4.32 kg CO2-eq/FU) dan konsumsi air melonjak drastis +38.8% (1.18 m3/FU) akibat tingginya konsumsi energi pengeringan mekanis elektrik, air sanitasi higienis pangan, dan aluminium laminate foil packaging.\n' +
      'Penurunan jejak karbon green bean menjadi 3.88 kg CO2-eq adalah MURNI ARTEFAK AKUNTANSI alokasi pendapatan ekonomi ISO 14044 (90:10), di mana 10% beban hulu dialihkan ke produk samping cascara tea!'
    ),
    createParagraphSpace(120),

    createHeading2('4.2. Aturan Matematika Pelaporan Ganda CircularTrace'),
    createBodyP('Untuk mencegah klaim greenwashing artifisial, CT-SDI mewajibkan audit pelaporan ganda:'),
    createCallout(
      'Persamaan Rekonsiliasi ISO 14044 (Nazir et al., 2026)',
      '1. Beban Sistem Fisik Menyeluruh: T = B + G + C\n' +
      '2. Beban Teralokasi ke Green Bean: A = f · B + G\n' +
      '3. Beban Teralokasi ke Produk Samping: T - A = (1 - f) · B + C\n' +
      'dengan f adalah pangsa pendapatan green bean:\n' +
      'f = (p_GB × q_GB) / [ (p_GB × q_GB) + (p_co × q_co) ]'
    ),
    createParagraphSpace(100),
    createBodyP('Aturan Safeguard CT-SDI: Suatu fasilitas pengolahan DILARANG mendapatkan predikat "VERIFIED SUPERIOR" jika dampak sistem fisik menyeluruhnya (T) terbukti melebihi baseline (T > T_S0), meskipun angka teralokasi (A) tampak menurun.'),

    createHeading1('5. Analisis Sensitivitas & Ambang Batas Titik Impas (Break-Even Threshold) S5'),
    createBodyP('Skenario S5 (NADES Biorefinery) menggabungkan ekstraksi senyawa fenolik fungsional tinggi dengan pengomposan 95% residu padat. Pada kondisi dasar (base-case), S5 berhasil menurunkan emisi GRK sistem menyeluruh sebesar -1.19% (4.15 kg CO2-eq/FU vs 4.20 kg CO2-eq pada S0).'),
    createBodyP('Namun, analisis sensitivitas deterministik membuktikan bahwa margin keunggulan ini sangat tipis, yakni hanya berjarak 0.05 kg CO2-eq/FU:'),
    createCallout(
      'Persamaan Sensitivitas Titik Impas S5',
      'I_S5 = 4.15 + e(0.055 · F_el + 2.05 · F_th) + 0.600(0.85 - r) F_NADES + (1 - s) C_fert\n' +
      'Ambang Batas Pembatalan Keunggulan Iklim (ΔI_S5 ≥ 0.05 kg CO2-eq/FU):\n' +
      '1. Konsumsi energi langsung ekstraksi dan evaporasi vakum naik sebesar 20% (e = 0.20).\n' +
      '2. Rasio pemulihan pelarut NADES (solvent recovery) turun dari 85% menjadi di bawah 75% (r < 0.75).\n' +
      '3. Kehilangan 50% hingga 100% dari kredit substitusi pupuk kimia (s < 0.50).'
    ),
    createParagraphSpace(100),
    createBodyP('Kewajiban Audit CT-SDI untuk Biorefinery: Verifikator wajib memeriksa logbook pemulihan pelarut (NADES recovery unit) dan efisiensi termal pemekatan vakum sebelum menerbitkan skor akhir S5.'),

    createHeading1('6. Dimensi Sosial (S), Ekonomi (Ec), dan Tata Kelola (G)'),
    createHeading2('6.1. Dimensi Sosial (S) - K3 & Kesejahteraan'),
    createBodyP('• S1 (Hak & Kontrak Kerja): Jaminan upah setara atau di atas UMR regional bagi pekerja pengolahan.\n• S2 (K3 & Keselamatan Operasional): Wajib penyediaan APD lengkap (masker gas asam, sarung tangan nitril) bagi operator ekstraksi pelarut NADES dan tungku briket biomassa panas tinggi.\n• S3 (Bebas Diskriminasi & Perlindungan Pemuda): Penegakan larangan mempekerjakan anak di bawah 15 tahun.'),

    createHeading2('6.2. Dimensi Ekonomi (Ec) - Diversifikasi Nilai Tambah'),
    createBodyP('• Ec1 (Margin & Nilai Tambah Produk Samping): Mengukur diversifikasi pendapatan pabrik dari teh cascara (S4: Rp 180.000/kg) atau ekstrak fitokimia bioaktif (S5: Rp 500.000/kg DM eq.), yang mampu mendongkrak pangsa pendapatan produk samping hingga 9.09% s.d. 28.57%.\n• Ec2 (Transparansi Harga Pembelian Ceri): Pembayaran tunai tepat waktu kepada petani mitra.\n• Ec3 (Stabilitas Finansial & Cadangan Investasi Sirkular): Rasio alokasi laba untuk pemeliharaan fasilitas kompos dan briket.'),

    createHeading2('6.3. Dimensi Tata Kelola (G) - Ketertelusuran & Kepatuhan'),
    createBodyP('• G1 (Keterlacakan Biomassa & Poligon Kebun): Verifikasi asal-usul ceri dari kebun terdaftar bebas deforestasi (EUDR compliant).\n• G2 (Akuntansi Neraca Massa Digital): Pencatatan digital harian volume ceri, pulp, parchment, kompos, briket, dan ekstrak.\n• G3 (Tindak Lanjut CAPA): Kecepatan perbaikan atas temuan audit ketidaksesuaian verifikator.'),

    createHeading1('7. Sistem Pengaman Mutlak (Non-Compensable Safeguards)'),
    createBodyP('Platform CircularTrace memberlakukan 5 Pengaman Mutlak yang tidak dapat dikompensasi oleh skor numerik apapun:'),
    createTable(
      ['Isu Kritis Pengaman', 'Standar Acuan', 'Konsekuensi Pelanggaran (FAIL)'],
      [
        ['Kerja Paksa (Forced Labor)', 'Konvensi ILO No. 29 & 105', 'Status: BLOCKED (Seluruh publikasi skor dibatalkan seketika).'],
        ['Pekerja Anak (Child Labor)', 'Konvensi ILO No. 138 & 182', 'Status: BLOCKED (Sertifikat dan lencana dibekukan).'],
        ['Deforestasi Liar (Deforestation)', 'EUDR Cut-off Dec 2020 & 4C P070', 'Status: BLOCKED (Produk tidak dapat dipasarkan sebagai kopi berkelanjutan).'],
        ['Pestisida Terlarang (Banned Chemicals)', 'Daftar Hitam 4C (misal Paraquat)', 'Status: BLOCKED (Wajib CAPA Major pembersihan saprodi).'],
        ['Pencemaran Berat Tak Tertangani', 'Baku Mutu Air Limbah KLHK RI', 'Status: BLOCKED (Pembuangan lindi langsung ke sungai membatalkan kelayakan).']
      ],
      [25, 30, 45]
    )
  ];

  const doc = new Document({
    headers: { default: createHeader('Metode CT-SDI Revisi') },
    footers: { default: createFooter() },
    sections: [{ properties: {}, children }]
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.resolve('docs', 'Metode_Penghitungan_CT-SDI_Revisi_LCA.docx');
  fs.writeFileSync(outPath, buffer);
  console.log(`[DOCX] Berhasil membuat CT-SDI Word Doc di: ${outPath} (${buffer.length} bytes)`);
  return outPath;
}

function createParagraphSpace(after) {
  return new Paragraph({ spacing: { after } });
}

// Execute builder if run directly
async function main() {
  console.log('=== MEMULAI GENERASI DOKUMEN PANDUAN WORD (.DOCX) ===');
  await buildCtCciDoc();
  await buildCtSdiDoc();
  console.log('=== SELESAI: KEDUA DOKUMEN BERHASIL DISIMPAN ===');
}

main().catch(err => {
  console.error('Error generating docx:', err);
  process.exit(1);
});
