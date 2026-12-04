# Architecture

- `apps/web`: Next.js web application
- `apps/api`: Cloudflare Workers API
- `packages/*`: shared libraries and schemas

The web application and API are separate deployment units. The API owns
business rules and server-side authorization. Browser clients must not
connect directly to privileged database or storage credentials.
