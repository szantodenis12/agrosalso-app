
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { requireAdmin } from '@/lib/server/require-admin';
import { escapeHtml, stripCrLf } from '@/lib/server/email-sanitize';

const MAX_PDF_BYTES = 10 * 1024 * 1024;

const isPdfBase64 = (v: string) => {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(v)) return false;
  const bytes = Buffer.from(v, 'base64');
  return bytes.length <= MAX_PDF_BYTES && bytes.subarray(0, 4).toString('latin1') === '%PDF';
};

const OfferRequestSchema = z.object({
  inquiryId: z.string(),
  offerId: z.string(),
  customerName: z.string(),
  customerEmail: z.string().email(),
  productName: z.string(),
  // Fișierul codificat base64 de pe client; acceptăm doar PDF de maximum 10 MB.
  pdfBase64: z
    .string()
    .max(Math.ceil(MAX_PDF_BYTES / 3) * 4)
    .refine(isPdfBase64),
});

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;

  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error('RESEND_API_KEY is missing from environment variables');
      return NextResponse.json({ error: 'Configurare server incompletă: Lipsește cheia API pentru email.' }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const body = await request.json();
    const validation = OfferRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: 'Date invalide pentru trimitere email' }, { status: 400 });
    }

    const { customerName, customerEmail, productName, offerId, pdfBase64 } = validation.data;

    // Extragem prenumele (primul cuvÃ¢nt)
    const firstName = customerName.split(' ')[0];

    const { data, error } = await resend.emails.send({
      from: 'AgroSalso <contact@agrosalso.ro>',
      to: [customerEmail],
      subject: `Ofertă personalizată: ${stripCrLf(productName)} - AgroSalso`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px;">
          <h2 style="color: #000;">Bună ziua, ${escapeHtml(firstName)}!</h2>
          <p>Vă mulțumim pentru interesul manifestat față de utilajele noastre.</p>
          <p>Atașat acestui e-mail veți găsi oferta oficială pentru utilajul <strong>${escapeHtml(productName)}</strong>, generată astăzi.</p>
          <p>Documentul conține specificațiile tehnice detaliate, prețul și condițiile de livrare discutate.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 14px; color: #666;">
            Pentru orice întrebări sau clarificări, ne puteți contacta direct la acest email sau la numărul de telefon din ofertă.
          </p>
          <p style="font-weight: bold;">Echipa AgroSalso</p>
        </div>
      `,
      attachments: [
        {
          filename: `Oferta-AgroSalso-${offerId.replace(/[^\w.-]+/g, '_')}.pdf`,
          content: pdfBase64,
          contentType: 'application/pdf',
        },
      ],
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Eroare internÄƒ la trimiterea email-ului' }, { status: 500 });
  }
}
