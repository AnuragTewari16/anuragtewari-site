# anuragtewari.com

Static site built with [Astro](https://astro.build), hosted on Vercel.

- `npm install`, then `npm run dev` to work on it, `npm run build` to build it.
- Articles: one Markdown file each in `src/content/writing`.
- Strategies (long-term, swing, intraday) and their names: `src/areas.ts`. Adding an entry creates its page, menu entry and step in the scrolling chart.

## Settings in Vercel (Environment Variables)

| Name | What it does |
|---|---|
| `IMPRESSUM_NAME`, `IMPRESSUM_ADDRESS` | Shown on the Impressum. Separate address lines with a vertical bar. The live build stops without them. |
| `IMPRESSUM_PHONE` | Optional second contact on the Impressum. |
| `NEWSLETTER_FORM_URL` | Form address of the newsletter service. Without it, the live site shows a YouTube button instead of a sign-up form. |

When the newsletter is connected, also name the service in `src/pages/privacy.astro`.
