/**
 * ════════════════════════════════════════════════
 *   BUSINESS CATEGORIES — MEDIA CONFIG
 *   File: js/config/category-media.js
 * ════════════════════════════════════════════════
 *
 *  All brand images live in one folder:
 *
 *    images/
 *
 *  HOW TO ADD A NEW BRAND:
 *  ────────────────────────
 *  1. Save the brand image in images/ as category-brand.webp
 *     (e.g. images/tiles-brand.webp)
 *  2. Add an entry in the matching category array below
 *  3. Refresh index.html — done!
 *
 *  NOTE: The first entry in each category also becomes the cover
 *        thumbnail shown on the category card on the homepage.
 * ════════════════════════════════════════════════
 */

const CATEGORY_MEDIA = {

  /* ── TILES ───────────────────────────────────── */
  tiles: [
    { src: 'images/tiles-kajaria.webp',  caption: 'Kajaria Tiles' },
    { src: 'images/tiles-johnson.webp',  caption: 'Johnson Tiles' },
    // { src: 'images/tiles-newbrand.webp', caption: 'New Brand' },
  ],

  /* ── PAINTS ──────────────────────────────────── */
  paints: [
    { src: 'images/paints-berger.webp',     caption: 'Berger Paints' },
    { src: 'images/paints-birla-opus.webp', caption: 'Birla Opus'    },
    // { src: 'images/paints-newbrand.webp', caption: 'New Brand' },
  ],

  /* ── ELECTRICAL ──────────────────────────────── */
  electrical: [
    { src: 'images/electrical-v-guard.webp',     caption: 'V-Guard'     },
    { src: 'images/electrical-jaquar.webp',      caption: 'Jaquar'      },
    { src: 'images/electrical-great-white.webp', caption: 'Great White' },
    { src: 'images/electrical-pride.webp',       caption: 'Pride'       },
    // { src: 'images/electrical-newbrand.webp', caption: 'New Brand' },
  ],

  /* ── PIPES & SANITARY ────────────────────────── */
  'pipe sanitary': [
    { src: 'images/pipes-jaquar.webp',  caption: 'Jaquar'  },
    { src: 'images/pipes-cera.webp',    caption: 'CERA'    },
    { src: 'images/pipes-finolex.webp', caption: 'Finolex' },
    // { src: 'images/pipes-newbrand.webp', caption: 'New Brand' },
  ],

  /* ── INTERIORS ───────────────────────────────── */
  interiors: [
    { src: 'images/interiors-wooden-flooring.webp', caption: 'Wooden Flooring' },
    { src: 'images/interiors-balcony.webp',          caption: 'Balcony'         },
    { src: 'images/interiors-lighting.webp',         caption: 'Lighting'        },
    // { src: 'images/interiors-newbrand.webp', caption: 'New Brand' },
  ],

};
