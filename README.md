# Emmanuel Ibe | Video Editor Portfolio

A static front end plus one serverless back-end function (the contact form). No build step, no frameworks.

## Files
- `index.html`, `styles.css`, `script.js` : the front end (layout, colours, behaviour)
- `data/content.json` : ALL your content: text, services, video links
- `api/contact.js` : back end. Receives the contact form and emails it to you
- `vercel.json` : basic security headers

## Add or change videos
1. Upload each video to YouTube (Unlisted) and copy the link.
2. Open `data/content.json`, paste the link into the right `"url": ""`.
   Watch, youtu.be and Shorts links all work. Empty links show "Coming soon".
3. To add a video, copy one `{ "title": ..., "note": ..., "url": ... }` block inside a category's `items`. Mind the commas.
4. Optional: paste a YouTube playlist link into a category's `"playlist"`.
5. Commit/push, and Vercel redeploys automatically.

## Change colours
Edit the variables at the top of `styles.css`: `--bg`, `--surface`, `--accent` (gold), and so on.

## Deploy on Vercel (free Hobby plan; check current limits)
1. Create a GitHub account and a new repository. Upload all these files.
2. Go to vercel.com, sign in with GitHub, click **Add New > Project**, and import the repository.
3. Framework preset: **Other**. Leave build settings empty. Click **Deploy**.
4. Make the contact form work: sign up at resend.com, create an API key, then in Vercel go to
   **Project > Settings > Environment Variables** and add:
   - `RESEND_API_KEY` : your Resend key
   - `CONTACT_TO` : the email that should receive messages (with Resend's test sender this must be the email you signed up with)
   - `CONTACT_FROM` : optional, e.g. `Portfolio <hello@yourdomain.com>` once you verify a domain in Resend
   Then **Redeploy**.
5. Optional: add a custom domain under **Settings > Domains**.

## Run locally
Opening index.html by double-click will not load the content (browsers block it). Instead run, in this folder:

    npx vercel dev

Create a `.env.local` file with the same variables as above to test the form. Never commit that file.
