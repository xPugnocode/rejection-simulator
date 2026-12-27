# Notes for coding agents

Static HTML, CSS and vanilla JS. No build step, no tests. The one library is Tom Select (the school menu), kept unmodified in `shared/tom-select/`.

## Rules

- Login fields stay `readonly`. Never collect, store or send real credentials.
- Every school page keeps the "Simulation only" notice, and "(Simulator)" in its title. Every school page keeps `noindex`; only the home page is open to search engines.
- Letters follow the structure of a real one but don't copy its sentences. Sign them from the admissions office, never a real person.
- Don't state admission statistics or policies you haven't checked.
- Don't deploy the site or turn on GitHub Pages unless the owner asks. Copies of login pages can get flagged as phishing.
- Keep the home page simple: one narrow form in plain Arial that fits on one screen, with color from the school logos and the button. No decorative fonts, gradients, shadows, rounded cards, taglines or filler text. The owner dislikes anything that looks AI-made.

## Layout

```
index.html           home page: school, round, name, email
shared/schools.js    list of schools, used by the home page and sim.js
shared/sim.js        logic for every school page
shared/sim.css       the simulation notice
shared/slate.css     login form, status box and letter styles for schools on Technolutions Slate
shared/parts.js      links and social icons for headers and footers
shared/home.css      home page styles, including the school menu
shared/touch-icon.png  the same icon for phone home screens, 180px
shared/share.png     link preview image, 1200x630
robots.txt           allows crawling, points to the sitemap
sitemap.xml          lists the home page only
shared/logos/        <id>.png, a square icon for each school
shared/tom-select/   the searchable menu (v2.7.0)
schools/<id>/        one folder per school
  login.html         leads to portal.html
  portal.html        leads to decision.html
  decision.html      the letter, with a comment saying what it is based on
  shell.js           defines `shell = { header, footer }` as HTML strings
  style.css, assets/
docs/home.png        home page screenshot for the README
```

Most schools run on Slate. They load `slate.css` before their own `style.css`, and `parts.js` before `shell.js`. The exceptions:

- Notre Dame, Princeton, NYU and Wisconsin style everything themselves.
- NYU asks for the password on a second page, `password.html`. Both login pages use `signin.js` and `signin.css`.
- Walla Walla also has `password.html`. Its login, password and portal pages copy the application site shared by Washington's community colleges (`oaap.js`, `oaap.css`). Its letter copies the college's own site (`shell.js`, `style.css`).

## How a page works

Each school page sets `<body data-school="<id>">` and loads `schools.js`, `sim.js`, then its shell script. On load, `sim.js`:

- adds the header, footer and simulation notice
- fills `data-fill="name | first | email | netid | today | entry | round"` (`value` on inputs, text elsewhere). `entry` is the fall term applied for. `netid` is a made-up campus login, plus the school's `netidDomain` if it has one
- hides `data-round="<key>"` elements that don't match the chosen round (separate several keys with spaces)
- types 8 characters into the first password field
- cancels clicks on `href="#"` links

What you enter on the home page is kept in `sessionStorage`. Empty fields get defaults.

## Adding a school

1. Find the real login page and measure its positions, colors and fonts in a browser. Look for screenshots of the portal and for letters applicants have posted. College Confidential threads are the best source for letters.
2. Copy `schools/duke/` (Slate) or `schools/wisconsin/` (anything else) to `schools/<id>/` and set `data-school` in every page.
3. Add the school to `shared/schools.js`: `id`, `name`, `fullName` (used in the notice, with "the" if it needs one), `colors` (button background, lettering) and `rounds`. Any `data-round` keys in the pages must match keys in `rounds`.
4. Add a 96px square icon as `shared/logos/<id>.png`. The school's own site icon usually works.
5. Rework the pages, `shell.js`, `style.css` and `assets/`.
6. Add the school to the list in `README.md`.

## Conventions

- Don't block `schools/` in `robots.txt`. Crawlers have to load those pages to see their `noindex`.
- The site's address is written out in the `<head>` of `index.html`, `robots.txt`, `sitemap.xml` and `README.md`. Change all four if it moves.
- Everything must work when `index.html` is opened from disk as well as over HTTP. Use relative paths and no `fetch`. Keep SVG icons inline, since `<use>` with an external file fails on `file://`.
- Don't add commercial fonts. Use the closest free Google Font.
- Tell the owner which parts match a live page and which are guesses.

## Checking a change

Serve with `python -m http.server 4173 --bind 127.0.0.1`, then:

- click through home, login, portal, letter and back, with a custom name and each round
- check a 375px wide screen for sideways scrolling
- check the console for errors
- after editing `shared/`, recheck every school
