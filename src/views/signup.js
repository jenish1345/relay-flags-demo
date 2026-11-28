/**
 * The signup page body. Relay's agents change THIS file (and other files in
 * src/views/) behind flags. See RELAY.md for the rules.
 */

import { isTreatment } from '../flags.js';

export async function signupPage(req) {
  if (await isTreatment(req, 'relay_signup_headline_friendly')) {
    const headline = 'Your ideas, organized. Start now';
    const subline = 'Join Acme Notes to keep your ideas in one place.';
    const newCta = 'Start your free trial';

    return `
    <h1>${headline}</h1>
    <p class="sub">${subline}</p>
    <form method="post" action="/signup">
      <label>Email <input type="email" name="email" required placeholder="you@example.com"></label>
      <button type="submit">${newCta}</button>
    </form>`;
  } else {
    const headline = 'Create your account';
    const subline = 'Join Acme Notes to keep your ideas in one place.';
    const newCta = 'Start your free trial';

    return `
    <h1>${headline}</h1>
    <p class="sub">${subline}</p>
    <form method="post" action="/signup">
      <label>Email <input type="email" name="email" required placeholder="you@example.com"></label>
      <button type="submit">${newCta}</button>
    </form>`;
  }
}
