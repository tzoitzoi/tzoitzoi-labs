# TzoiTzoi Labs

A lightweight React + TypeScript portfolio starter for TzoiTzoi Labs.

## Deploy with Cloudflare Pages (no local installation required)

1. Upload the contents of this folder to a GitHub repository.
2. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the `tzoitzoi-labs` GitHub repository.
4. Use these build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy. Cloudflare Pages will install dependencies and build the site remotely.

## Custom domain

After the first successful deployment, open the Pages project → **Custom domains** → **Set up a custom domain** and enter `labs.tzoitzoi.com`.

## Local development (optional)

Requires Node.js LTS:
- `npm install`
- `npm run dev`

This starter is a frontend portfolio only. AI integrations, file processing, authentication, payments and data storage are not included yet.
