# Emergency Vet Clinics

A simple, shareable webpage showing after-hours and emergency vet clinics near
Kansas City, with a map, hours, phone numbers, and one-tap directions. No app,
no account, no database — just a few static files.

## Set up hosting (GitHub Pages, one time)

1. Create a new **public** repository on GitHub (e.g. `emergency-vets`).
2. Upload these five files to the repo root: `index.html`, `style.css`,
   `app.js`, `data.js`, `README.md`.
3. Go to **Settings → Pages**.
4. Under "Build and deployment," set **Source** to "Deploy from a branch."
5. Set **Branch** to `main`, folder to `/ (root)`, then **Save**.
6. Your live site will be at `https://YOUR-USERNAME.github.io/emergency-vets/`
   within a minute or two. Share that link.
7. On a phone, open the link and use "Add to Home Screen" for an app-like icon.

## Updating the clinic list

Everything about each clinic (name, address, phone, hours, map pin) lives in
one file: **`data.js`**. You never need to touch the other files to add,
edit, or remove a clinic.

### Option A — edit it yourself on GitHub

1. Open `data.js` in your repo and click the pencil (edit) icon.
2. Copy an existing entry, paste it as a new one, and fill in the details.
   Each field is explained in the comment block at the top of the file.
3. Commit the change. The live site updates automatically within about a
   minute — no rebuild steps needed.

### Option B — ask Claude to do it

Paste something like this into a Claude conversation:

> Here's my `data.js` file from my emergency vet GitHub Pages site:
> [paste the file contents]
>
> Add a new clinic: [name, address, phone, hours, and whether it's open 24/7].
>
> Give me back the full updated `data.js` file.

Then paste the result back into `data.js` on GitHub (or, if Claude has access
to your repo/computer in that conversation, ask it to save and push the file
directly).

## Notes

- The map pins are approximate — they're just for visual placement. The
  "Get Directions" button always routes using the actual street address, so
  directions are accurate even if a pin is slightly off.
- Vet hours and open/closed status change often (especially for after-hours
  and emergency clinics). Encourage anyone using this list to call ahead
  before driving out, especially late at night.
