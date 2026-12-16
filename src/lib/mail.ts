export type OutgoingMessage = { name: string; email: string; message: string };

/**
 * Sends a contact-form message to the owner.
 *
 * OPEN DECISION (see CLAUDE.md): the email provider has not been chosen. Once it is,
 * this becomes a single fetch() to the provider's HTTP API (no SDK), with the API key
 * read from a server-only environment variable marked "sensitive" in Vercel.
 * Until then delivery reports failure, and the form tells the visitor to email directly.
 */
export async function deliverMessage(_message: OutgoingMessage): Promise<{ ok: boolean }> {
  return { ok: false };
}
