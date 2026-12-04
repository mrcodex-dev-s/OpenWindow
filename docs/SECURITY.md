# Security Baseline

- Validate all untrusted input on the server.
- Enforce authorization on every protected resource.
- Hash passwords with a modern password-hashing algorithm when authentication is implemented.
- Use secure, HttpOnly, SameSite cookies for browser sessions.
- Apply CSRF defenses to state-changing cookie-authenticated requests.
- Rate-limit authentication and abuse-prone endpoints.
- Keep secrets out of source control and client bundles.
- Log security-relevant events without logging passwords, tokens, or private message contents.
- Provide account privacy, blocking, and reporting controls.
