# Kavya & Nishad — Wedding Invitation

A responsive wedding invitation for Tuesday, 15 September 2026 at Al Saj Arena, Thiruvananthapuram.

## Personalised guest links

Add a guest name to the deployed URL:

```text
https://1invito.github.io/kavya-nishad/?to=Guest%20Name
```

The page displays the greeting without providing a public link generator. Shared links preserve the guest name.

## Music

Add the wedding track as `music.mp3` in the repository root. It starts when the
guest opens the invitation, loops softly, and can be paused from the header.
If the file is absent or cannot load, the music control hides automatically.

## Features

- Wedding countdown to 12:00 PM IST
- Google Maps and Google Calendar actions
- Downloadable `.ics` calendar event
- Native sharing with copy-link fallback
- Responsive photo layout
- Reduced-motion support
- Falling jasmine animation

## Local preview

Serve the folder over HTTP:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.
