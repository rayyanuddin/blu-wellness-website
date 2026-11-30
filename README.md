# Blue Wellness

Premium responsive wellness website built with Next.js, React, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Add brand assets

The combined introduction is configured to use `/images/blue-wellness-intro.jpg` as its optional background image. After adding that file under `public/images/`, set `--intro-image: url('/images/blue-wellness-intro.jpg')` in `src/app/globals.css`. Facility card paths are configured in `src/data/services.js` for `/images/blu-turf.jpg`, `/images/blu-convention-hall.jpg`, and `/images/blue-wellness-gym.jpg`. Put your images in `public/images/`; cards detect whether each file exists before requesting it, and the CSS layouts already have image framing in place.

The supplied logo is installed at `public/images/blue-wellness-logo.png` and used across the site. To replace it later, set `NEXT_PUBLIC_BRAND_LOGO` in `.env.local` to another image path. The transparent margins in the supplied square PNG are cropped with CSS so the full mark fits the header and other placements.

The facility cards' Book Now buttons open a phone dialer. Blu Turf and Blu Convention Hall use `+91 96867 83300`; Blue Wellness Gym uses `+91 99016 40495`.
