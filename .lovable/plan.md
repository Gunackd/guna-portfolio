# Integrate EmailJS with the Contact Form

Wire the existing contact form on the portfolio to your EmailJS account so submissions land in your inbox — no backend needed, runs entirely client-side.

## Credentials (public, safe in code)

- Service ID: `service_1754fuk`
- Template ID: `template_vw0rgeb`
- Public Key: `wWET_BEpz4XHR6rF7`

EmailJS public keys are designed to live in frontend code, so no secret storage is needed.

## Changes

1. Install `@emailjs/browser`.
2. In `src/routes/index.tsx`, update the contact form submit handler:
   - Keep the existing Zod validation.
   - On valid submit, call `emailjs.send(serviceId, templateId, { name, email, message }, { publicKey })`.
   - Show a loading state on the submit button while sending.
   - On success: success toast + reset the form.
   - On failure: error toast with a friendly message.

## Template variable note

Your EmailJS template must reference the variable names we send: `name`, `email`, `message` (e.g. `{{name}}`, `{{email}}`, `{{message}}` in the template body, and `{{email}}` in the Reply-To field so you can reply directly). If your template uses different names (like `from_name`, `user_email`), tell me and I'll match them.

## Out of scope

No backend, no Lovable Cloud, no other files touched beyond the form handler and `package.json`.
