# Launch checklist

What must be done before the site goes public. Security items are in `security-checklist.md`.

## Privacy policy (`src/app/privacy_policy/page.tsx`)
- [ ] Replace `[Email provider]` with the provider that delivers contact form messages.
- [ ] Replace `[retention period]` with how long messages are kept, and actually delete them on that schedule.
- [ ] Replace `[Date]` with the date the policy takes effect.
- [ ] Owner reads the whole policy and confirms every promise is true, including not selling information or using it for advertising.
- [ ] Keep the "Privacy Policy" link in the footer. California's CalOPPA, where it applies, requires the policy to be
      conspicuously posted, for example through a homepage link containing the word "privacy".

## Contact form
- [ ] Choose the email provider and connect it in `src/lib/mail.ts`. Until then every message fails. **Blocks launch:**
      the site shows no email address (owner's choice, to avoid scrapers), so the form is the only way to reach the owner.
- [ ] Replace the e2e test that expects delivery to fail, and send a real test message.

## Content
- [ ] Answer the open questions in `content-needed.md`.
- [ ] Add the LinkedIn profile in `src/content/site.ts` and the footer's fun facts in `src/content/funFacts.ts`
      (the placeholder check only sees the first fun fact).
- [ ] Check that the résumé PDF doesn't contain an email address or phone number the owner wants kept private.
- [ ] Run `pnpm build && pnpm check:placeholders` and clear everything it lists.

## Hosting
- [ ] Confirm the Vercel plan fits. The free Hobby plan is for non-commercial personal use only.

## After launch: when to update the privacy policy
Update the text and its effective date in the same pull request as any of these changes:
- The contact form asks for something new, or messages are stored somewhere new.
- Analytics, cookies, embeds, or other browser storage are added.
- The email provider or host changes.
