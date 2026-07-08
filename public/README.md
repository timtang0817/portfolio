# Static assets

Drop your homepage photo here as **`tim.jpg`** (this exact path: `public/tim.jpg`).

- It will appear as the circular avatar to the left of "Open to new work" in the hero.
- Until the file exists, the avatar gracefully shows the "TT" initials fallback.
- The photo is cropped to a circle via CSS (`object-fit: cover`). If your face
  isn't centered in the circle, tell me and I'll adjust `objectPosition` in
  `components/Hero.tsx` (currently `center 28%`, biased toward the top).
- `.png` also works — just tell me the filename and I'll update the `src`.
