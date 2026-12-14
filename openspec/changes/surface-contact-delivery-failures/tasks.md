# Tasks

- [x] Require a provider acceptance ID for success and handle SDK errors and exceptions.
- [x] Return 503 for missing configuration and 502 for unconfirmed acceptance, with rate-limit headers.
- [x] Remove submission and raw error logging.
- [x] Preserve the draft on failure and offer the public contact address in both locales.
- [x] Update the contact specification and production runbook.
- [x] Exercise the built form locally against a loopback provider for acceptance, rejection, absent ID and missing configuration.
- [x] Run lint, typecheck and production build with npm run verify.
