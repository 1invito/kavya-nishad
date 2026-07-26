# Kavya & Nishad — Wedding Invitation

A responsive wedding invitation for Tuesday, 15 September 2026 at Al Saj Arena, Thiruvananthapuram.

## Personalised guest links

Add a guest name to the deployed URL:

```text
https://1invito.github.io/kavya-nishad/?to=Guest%20Name
```

The page displays the greeting without providing a public link generator. Shared links preserve the guest name.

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
