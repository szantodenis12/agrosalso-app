// Homepage section "Lame de zăpadă pentru tractor" (ticket #38, package PACHET_LAME_ZAPADA_2026-12).
// RO copy is verbatim from SECTIUNE_HOMEPAGE_LAME_ZAPADA.html; other languages are faithful translations.
// Prices stay in lei, formatted as in RO ("3.600 lei").

import type { Language } from '@/context/LanguageContext';

/**
 * TVA nu e confirmat încă (de verificat cu Roland). Pune `true` ca să apară "+ TVA"
 * lângă fiecare preț din secțiune.
 */
export const PRICES_PLUS_TVA = false;

export const LZ_WHATSAPP_NUMBER = '40761927076';
export const LZ_PHONE_HREF = 'tel:+40742936959';
export const LZ_PHONE_DISPLAY = '0742 936 959';

export const LZ_PRICES = [
  { id: 'w2', price: '3.600 lei' },
  { id: 'w25', price: '3.800 lei' },
  { id: 'w3', price: '4.000 lei' },
] as const;

export type LzPriceId = (typeof LZ_PRICES)[number]['id'];

export const LZ_IMAGES = [
  '/images/lame-zapada/lama-zapada-tractor.webp',
  '/images/lame-zapada/lama-zapada-trei-latimi.webp',
  '/images/lame-zapada/lama-zapada-cutit-cauciuc.webp',
  '/images/lame-zapada/lama-zapada-cadru-prindere.webp',
  '/images/lame-zapada/lama-zapada-tractor-aproape.webp',
] as const;

export interface LzContent {
  title: string;
  text: string;
  watermark: string;
  widthLabels: Record<LzPriceId, string>;
  ctaWhatsapp: string;
  ctaCall: string; // phone number appended in the component
  footnote: string;
  whatsappText: string;
  vat: string;
  carouselLabel: string;
  prev: string;
  next: string;
  slide: string; // "{n}"
  slideOf: string; // "{n} din {total}"
  images: { alt: string; caption: string }[];
}

const NB = '\u00a0';

export const LZ_I18N: Record<Language, LzContent> = {
  ro: {
    title: `Lame de zăpadă pentru tractor, de${NB}la${NB}3.600${NB}lei`,
    text: `Se montează în fața tractorului. Au cuțit din cauciuc, prins${NB}în${NB}șuruburi.`,
    watermark: 'Zăpadă',
    widthLabels: { w2: 'Lățime 2 m', w25: 'Lățime 2,5 m', w3: 'Lățime 3 m' },
    ctaWhatsapp: 'Scrie-ne pe WhatsApp',
    ctaCall: 'Sună:',
    footnote: `Spune-ne ce tractor ai și alegem împreună${NB}lățimea.`,
    whatsappText: 'Bună ziua! Mă interesează o lamă de zăpadă.',
    vat: '+ TVA',
    carouselLabel: 'Poze cu lamele de zăpadă',
    prev: 'Înapoi',
    next: 'Înainte',
    slide: 'Poza {n}',
    slideOf: '{n} din {total}',
    images: [
      { alt: 'Lamă de zăpadă montată în fața tractorului', caption: 'Lama montată în fața tractorului' },
      { alt: 'Trei lame de zăpadă, văzute din spate', caption: 'Trei lame, văzute din spate' },
      { alt: 'Lamă de zăpadă cu cuțit din cauciuc prins în șuruburi', caption: 'Cuțit din cauciuc, prins în șuruburi' },
      { alt: 'Cadrul de prindere al lamei de zăpadă, văzut din spate', caption: 'Cadrul de prindere, văzut din spate' },
      { alt: 'Lamă de zăpadă pe tractor, văzută din față', caption: 'Pe tractor, văzută din față' },
    ],
  },
  en: {
    title: `Snow blades for tractors, from${NB}3.600${NB}lei`,
    text: `Mounted on the front of the tractor. They have a rubber blade edge, fixed${NB}with${NB}bolts.`,
    watermark: 'Snow',
    widthLabels: { w2: 'Width 2 m', w25: 'Width 2.5 m', w3: 'Width 3 m' },
    ctaWhatsapp: 'Message us on WhatsApp',
    ctaCall: 'Call:',
    footnote: `Tell us which tractor you have and we will choose the${NB}width together.`,
    whatsappText: 'Hello! I am interested in a snow blade.',
    vat: '+ VAT',
    carouselLabel: 'Photos of the snow blades',
    prev: 'Previous',
    next: 'Next',
    slide: 'Photo {n}',
    slideOf: '{n} of {total}',
    images: [
      { alt: 'Snow blade mounted on the front of a tractor', caption: 'Blade mounted on the front of the tractor' },
      { alt: 'Three snow blades, seen from behind', caption: 'Three blades, seen from behind' },
      { alt: 'Snow blade with a rubber edge fixed with bolts', caption: 'Rubber edge, fixed with bolts' },
      { alt: 'Mounting frame of the snow blade, seen from behind', caption: 'Mounting frame, seen from behind' },
      { alt: 'Snow blade on a tractor, seen from the front', caption: 'On the tractor, seen from the front' },
    ],
  },
  hu: {
    title: `Hótolók traktorra, 3.600${NB}lei-től`,
    text: `A traktor elejére szerelhetők. Gumi késük van, csavarokkal${NB}rögzítve.`,
    watermark: 'Hó',
    widthLabels: { w2: 'Szélesség 2 m', w25: 'Szélesség 2,5 m', w3: 'Szélesség 3 m' },
    ctaWhatsapp: 'Írjon nekünk WhatsAppon',
    ctaCall: 'Hívjon:',
    footnote: `Mondja el, milyen traktora van, és közösen kiválasztjuk a${NB}szélességet.`,
    whatsappText: 'Jó napot! Érdekel egy hótoló.',
    vat: '+ ÁFA',
    carouselLabel: 'Fotók a hótolókról',
    prev: 'Előző',
    next: 'Következő',
    slide: '{n}. fotó',
    slideOf: '{n} / {total}',
    images: [
      { alt: 'A traktor elejére szerelt hótoló', caption: 'A traktor elejére szerelt toló' },
      { alt: 'Három hótoló hátulról nézve', caption: 'Három toló hátulról nézve' },
      { alt: 'Hótoló csavarokkal rögzített gumi késsel', caption: 'Gumi kés, csavarokkal rögzítve' },
      { alt: 'A hótoló rögzítőkerete hátulról nézve', caption: 'A rögzítőkeret hátulról nézve' },
      { alt: 'Hótoló traktoron, elölről nézve', caption: 'Traktoron, elölről nézve' },
    ],
  },
  it: {
    title: `Lame da neve per trattore, da${NB}3.600${NB}lei`,
    text: `Si montano davanti al trattore. Hanno un coltello in gomma, fissato${NB}con${NB}bulloni.`,
    watermark: 'Neve',
    widthLabels: { w2: 'Larghezza 2 m', w25: 'Larghezza 2,5 m', w3: 'Larghezza 3 m' },
    ctaWhatsapp: 'Scrivici su WhatsApp',
    ctaCall: 'Chiama:',
    footnote: `Dicci che trattore hai e scegliamo insieme la${NB}larghezza.`,
    whatsappText: 'Buongiorno! Mi interessa una lama da neve.',
    vat: '+ IVA',
    carouselLabel: 'Foto delle lame da neve',
    prev: 'Indietro',
    next: 'Avanti',
    slide: 'Foto {n}',
    slideOf: '{n} di {total}',
    images: [
      { alt: 'Lama da neve montata davanti al trattore', caption: 'Lama montata davanti al trattore' },
      { alt: 'Tre lame da neve, viste da dietro', caption: 'Tre lame, viste da dietro' },
      { alt: 'Lama da neve con coltello in gomma fissato con bulloni', caption: 'Coltello in gomma, fissato con bulloni' },
      { alt: 'Telaio di attacco della lama da neve, visto da dietro', caption: 'Telaio di attacco, visto da dietro' },
      { alt: 'Lama da neve su un trattore, vista da davanti', caption: 'Sul trattore, vista da davanti' },
    ],
  },
  de: {
    title: `Schneeschilde für Traktoren, ab${NB}3.600${NB}lei`,
    text: `Werden vorne am Traktor montiert. Sie haben ein Gummimesser, mit${NB}Schrauben${NB}befestigt.`,
    watermark: 'Schnee',
    widthLabels: { w2: 'Breite 2 m', w25: 'Breite 2,5 m', w3: 'Breite 3 m' },
    ctaWhatsapp: 'Schreiben Sie uns auf WhatsApp',
    ctaCall: 'Anrufen:',
    footnote: `Sagen Sie uns, welchen Traktor Sie haben, und wir wählen gemeinsam die${NB}Breite.`,
    whatsappText: 'Guten Tag! Ich interessiere mich für ein Schneeschild.',
    vat: '+ MwSt.',
    carouselLabel: 'Fotos der Schneeschilde',
    prev: 'Zurück',
    next: 'Weiter',
    slide: 'Foto {n}',
    slideOf: '{n} von {total}',
    images: [
      { alt: 'Schneeschild vorne am Traktor montiert', caption: 'Schild vorne am Traktor montiert' },
      { alt: 'Drei Schneeschilde von hinten gesehen', caption: 'Drei Schilde von hinten gesehen' },
      { alt: 'Schneeschild mit Gummimesser, mit Schrauben befestigt', caption: 'Gummimesser, mit Schrauben befestigt' },
      { alt: 'Befestigungsrahmen des Schneeschilds von hinten gesehen', caption: 'Befestigungsrahmen von hinten gesehen' },
      { alt: 'Schneeschild am Traktor von vorne gesehen', caption: 'Am Traktor, von vorne gesehen' },
    ],
  },
  es: {
    title: `Cuchillas quitanieves para tractor, desde${NB}3.600${NB}lei`,
    text: `Se montan en la parte delantera del tractor. Tienen cuchilla de goma, sujeta${NB}con${NB}tornillos.`,
    watermark: 'Nieve',
    widthLabels: { w2: 'Ancho 2 m', w25: 'Ancho 2,5 m', w3: 'Ancho 3 m' },
    ctaWhatsapp: 'Escríbenos por WhatsApp',
    ctaCall: 'Llama:',
    footnote: `Dinos qué tractor tienes y elegimos juntos el${NB}ancho.`,
    whatsappText: '¡Buenos días! Me interesa una cuchilla quitanieves.',
    vat: '+ IVA',
    carouselLabel: 'Fotos de las cuchillas quitanieves',
    prev: 'Anterior',
    next: 'Siguiente',
    slide: 'Foto {n}',
    slideOf: '{n} de {total}',
    images: [
      { alt: 'Cuchilla quitanieves montada en la parte delantera del tractor', caption: 'Cuchilla montada en la parte delantera del tractor' },
      { alt: 'Tres cuchillas quitanieves, vistas por detrás', caption: 'Tres cuchillas, vistas por detrás' },
      { alt: 'Cuchilla quitanieves con cuchilla de goma sujeta con tornillos', caption: 'Cuchilla de goma, sujeta con tornillos' },
      { alt: 'Bastidor de sujeción de la cuchilla quitanieves, visto por detrás', caption: 'Bastidor de sujeción, visto por detrás' },
      { alt: 'Cuchilla quitanieves en un tractor, vista de frente', caption: 'En el tractor, vista de frente' },
    ],
  },
};
