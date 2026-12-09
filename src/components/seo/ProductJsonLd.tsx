// Folosire: în componenta server a rutei de produs (app/produse/[slug]/layout.tsx),
// cu datele din aceeași sursă din care se randează pagina.
//
// ATENȚIE la producători în date: Spring NU e marcă (gruberul SPRING e model
// Strumyk), RODA NU e marcă (Bruno/Bruno X/Borys = Tolmet, TRIPLO = Strumyk).
// Corecția se face la sursa datelor (Firestore), nu aici.

export interface ProductJsonLdProps {
  nume: string;
  producator: string;
  categorie: string;
  slug: string;
  imagine?: string;
  /** Text simplu (fara HTML), taiat la ~300 caractere. */
  description?: string;
  pret?: number | string;
  moneda?: string;
  inStoc?: boolean;
}

export default function ProductJsonLd({
  nume,
  producator,
  categorie,
  slug,
  imagine,
  description,
  pret,
  moneda = 'EUR',
  inStoc = true,
}: ProductJsonLdProps) {
  const availability = inStoc
    ? 'https://schema.org/InStock'
    : 'https://schema.org/OutOfStock';
  const seller = { '@type': 'Organization', name: 'Agro Salso' };
  const offers: Record<string, unknown>[] = [];
  if (pret) {
    offers.push({
      '@type': 'Offer',
      price: String(pret),
      priceCurrency: moneda,
      availability,
      seller,
    });
  }

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: nume,
    brand: { '@type': 'Brand', name: producator },
    category: categorie,
    ...(description ? { description: description.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300) } : {}),
    ...(imagine ? { image: imagine } : {}),
    url: `https://agrosalso.ro/produse/${slug}`,
    ...(offers.length ? { offers: offers.length === 1 ? offers[0] : offers } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
