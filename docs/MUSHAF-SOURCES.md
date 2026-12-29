# Madinah Muṣḥaf sources

Adapted from the local Adhkār project at 2bb4683 (quran/pages). Its licence is reproduced in ADHKAR-GPL-3.txt. The adapted renderer, page styles and page mapping retain that licence. Check distribution terms before publishing a combined application.

The Qurʾān's pages are the Madinah Muṣḥaf of the King Fahd Glorious Qurʾān Printing Complex. Their words are the Complex's own page fonts of the 1405 printing (`web/quran/`, `web/fonts/mushaf-head.woff2`, `mushaf-num.woff2`, all 604 page fonts bundled locally in Miftāḥ), served by Quran.com and used unaltered, each checked against its SHA-256. The sūrahs' titles, the bismillāh and the two opening pages (`web/fonts/mushaf-art.woff2`, `web/img/quran-1.svg`, `quran-2.svg`) are outlines from the Complex's digital muṣḥaf of 1441 (qurancomplex.gov.sa), copied point for point. The frame, the medallions and the banners are drawn by the app after page images supplied by the project's owner. The Complex has no part in this app.

The glyph order and line data come from Adhkār's generated quran-index.js and quran-data.js. Miftāḥ keeps its own verified verse text, translations, recordings and memorisation data. No Adhkār user records or translation files were imported.

## Spacing and practice update

The source was the Adhkār quran/pages working tree based on 602f759, including unpublished changes. The generated line data, glyph sequence, opening positions and index match that working copy. The original JS page renderer is embedded verbatim between the Miftāḥ index and font adapters. The reader converts data-a to data-verse on insertion because Miftāḥ reserves data-a for global actions. Its active-word highlight reads the inline margin into --gap. The printed Arabic and ornament geometry are unchanged.

Run node tools/mushaf-check.js for the pinned layout, renderer, font and verse checks. Run python -I tools/check_ink.py and python -I tools/check_mushaf.py 1 604 with NumPy, SciPy, Pillow, fontTools and Brotli. The second check uses the independent 1024-pixel Madinah pages from files.quran.app and caches them under build/mushaf/check. Miftāḥ imports the generated positions directly. Its own build_quran.py builds a different text pack and must not be used to regenerate the geometry.

The prayer review uses bilingual scenarios and source extracts from the same Adhkār working copy (quiz.js and hadith.js). The hadith pipeline uses fawazahmed0/hadith-api. Qurʾān 4:103 uses Uthmani script and The Clear Quran. The source lacks four small low meem marks present in Miftāḥ’s text, which the audit checks separately from the wording. The four scholarly items s8, s10, s11 and p6 are distinguished from primary texts. Review with a qualified teacher before distribution. Adapted materials and checking tools retain the donor GPL terms.
