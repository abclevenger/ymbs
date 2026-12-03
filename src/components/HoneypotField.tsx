// Honeypot field — a visually-hidden input that real users never fill.
// Bots that scrape form fields tend to populate every visible input, including
// this one. When `submitLead` receives a non-empty honeypot value it silently
// drops the submission (returns a fake success so the bot doesn't retry).
//
// Render this inside any <form> that calls submitLead:
//   <HoneypotField />
//
// The value is read at submit time via FormData — no state plumbing required.
export function HoneypotField() {
  return (
    <input
      type="text"
      name="company_website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
    />
  );
}
