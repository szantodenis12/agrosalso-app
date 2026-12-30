import { NextResponse } from 'next/server';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { firebaseConfig } from '@/firebase/config';

// Keep in sync with isAdmin() in firestore.rules and storage.rules.
const ADMIN_EMAILS = ['contact@agrosalso.ro', 'admin@agrosalso.ro'];

// Google's public keys for Firebase ID tokens: no service account or secret needed.
const JWKS = createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
);

async function isAdminRequest(request: Request): Promise<boolean> {
  const match = /^Bearer (.+)$/.exec(request.headers.get('authorization') ?? '');
  if (!match) return false;

  try {
    const { payload } = await jwtVerify(match[1], JWKS, {
      issuer: `https://securetoken.google.com/${firebaseConfig.projectId}`,
      audience: firebaseConfig.projectId,
      algorithms: ['RS256'],
    });
    return (
      !!payload.sub &&
      typeof payload.email === 'string' &&
      ADMIN_EMAILS.includes(payload.email.toLowerCase())
    );
  } catch {
    return false;
  }
}

/** Returns a 401 response unless the request carries an admin's Firebase ID token. */
export async function requireAdmin(request: Request): Promise<NextResponse | null> {
  if (await isAdminRequest(request)) return null;
  return NextResponse.json({ error: 'Neautorizat' }, { status: 401 });
}
