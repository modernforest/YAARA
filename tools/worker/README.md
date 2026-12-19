# Lead mailer (option 1)

Sends every request from the apps (start-form details, project drafts, services, permits, letters) straight to modernforest.global@gmail.com, without the user pressing "send".

Until it is deployed, the apps open a ready email that the user sends himself (option 2).

## Deploy (someone with Cloudflare access)
1. Open an account at resend.com, verify a sending domain, and create an API key.
2. In Cloudflare, create a Worker named `mf-lead` from `lead.js`.
3. Set the secret `RESEND_API_KEY`.
4. Set three variables:
   - `MAIL_FROM` – the verified sender address.
   - `MAIL_TO` – modernforest.global@gmail.com.
   - `ALLOWED_ORIGINS` – the sites the apps run on.
5. Put the Worker address in the apps:
   - in `app/config.js` (Yaara) add `window.MF_LEAD_API="https://mf-lead.<account>.workers.dev";`
   - do the same in Sylvia's loader config.
