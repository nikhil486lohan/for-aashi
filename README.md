# For Aashi

A minimal, Apple-inspired emotional website built with Next.js, TailwindCSS, Framer Motion, and TypeScript.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy To Vercel

1. Push this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com/new).
3. Import the repository.
4. Keep the default Next.js settings.
5. Click **Deploy**.

Vercel will run `npm install` and `npm run build` automatically.

## Edit Text

All editable website copy lives in:

```text
content/siteContent.ts
```

Change the placeholder memories, letters, headings, and final message there. The page updates automatically in development.

## Replace Photos

Put images inside:

```text
public/photos
```

Then replace the photo placeholder block in `app/page.tsx` with a Next image or a normal image path such as:

```tsx
<img src="/photos/your-photo.jpg" alt="Memory" className="h-full w-full object-cover" />
```

## Add Music

Put an audio file here:

```text
public/music/aashi.mp3
```

The music button is already wired to play that file.
