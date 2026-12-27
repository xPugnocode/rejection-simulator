# Notes for coding agents

Static HTML, CSS and vanilla JS. No build step, no tests. The one library is Tom Select (the school menu), kept unmodified in `shared/tom-select/`.

## Rules

- Login fields stay `readonly`. Never collect, store or send real credentials.
- Every school page keeps the "Simulation only" notice, and "(Simulator)" in its title. Every school page keeps `noindex`; only the home and About pages are open to search engines.
- Letters should be the school's real letter, word for word, with its real signature. The one exception is numbers, such as how many people applied: update those to about the newest the school has published, and give the source and the old number in the comment above the letter.
- GoatCounter runs on `index.html`, `about.html` and `rejected.html` only. Never add it to school pages, and never send it a name or email.
- The request page asks for a school's name and nothing else. Keep the reCAPTCHA and the hidden `bot-field` on it: Netlify checks both on its servers, and everything else on the page can be skipped by a script.
- Ads (`shared/ads.js`) go on the pages outside `schools/` only, never on school pages. 2 to 3 per page, never next to a button: `ads.js` picks which of the marked spots to use from the length of the page. Banners and the native banner only: no popunders, push, social bar or smartlinks. Their frame has no sandbox, because the banners come out blank in one, so don't claim that ads can't read what people enter. If you change what ads run, update the privacy section of `about.html` and `README.md`.
- Don't state admission statistics or policies you haven't checked.
- Don't deploy the site or turn on GitHub Pages unless the owner asks. Copies of login pages can get flagged as phishing.

## Layout

```
index.html           home page: school, round, name, email
rejected.html        where the "Return to" link under each letter goes: who has rejected you so far, retry, share, and a sponsor slot that is commented out
about.html           what the site is, how real each letter is, privacy, contact
request.html         form for asking for a school, collected by Netlify Forms
request-sent.html    where Netlify sends people after a request
shared/schools.js    list of schools, used by the home page, rejected.html, request.html and sim.js
shared/sim.js        logic for every school page
shared/sim.css       the simulation notice
shared/slate.css     login form, status box, checklist and letter styles for schools on Technolutions Slate
shared/parts.js      links and social icons for headers and footers
shared/ads.js        Adsterra ads. They only load on the live site, or with #ads on the end of the address
shared/home.css      styles for the pages outside schools/, including the school menu
shared/favicon.svg   home page icon
shared/touch-icon.png  the same icon for phone home screens, 180px
shared/share.png     link preview image, 1200x630
robots.txt           allows crawling, points to the sitemap
sitemap.xml          lists the home and About pages
shared/logos/        <id>.png, a square icon for each school
shared/tom-select/   the searchable menu (v2.7.0)
schools/<id>/        one folder per school
  login.html         leads to portal.html
  portal.html        the portal as it looks once a decision is posted, leads to decision.html
  decision.html      the letter, with a comment saying what it is based on
  shell.js           defines `shell = { header, footer }` as HTML strings
  style.css, assets/
docs/home.png        home page screenshot for the README
.claude/skills/      skills for coding agents: anti-ui-slop, a UI design checklist
```

Most schools run on Slate. They load `slate.css` before their own `style.css`, and `parts.js` before `shell.js`. The exceptions:

- Notre Dame, Princeton, NYU and Wisconsin style everything themselves.
- NYU asks for the password on a second page, `password.html`. Both login pages use `signin.js` and `signin.css`.
- Wisconsin's login page also uses `signin.js` and `signin.css`. Its portal copies the Student Center: the Admissions tile leads to `status.html`, which leads to the letter.
- Walla Walla also has `password.html`. Its login, password and portal pages copy the application site shared by Washington's community colleges (`oaap.js`, `oaap.css`). Its letter copies the college's own site (`shell.js`, `style.css`).

## How a page works

Each school page sets `<body data-school="<id>">` and loads `schools.js`, `sim.js`, then its shell script. On load, `sim.js`:

- adds the header, footer and simulation notice
- fills `data-fill="name | first | email | netid | ref | today | entry | class | round"` (`value` on inputs, text elsewhere). `entry` is the fall term applied for, and `class` is the graduation year, four years later. `netid` is a made-up campus login, plus the school's `netidDomain` if it has one. `ref` is a made-up 9-digit applicant number
- fills `data-ago="84"` with the date that many days before today
- hides `data-round="<key>"` elements that don't match the chosen round (separate several keys with spaces)
- types 8 characters into the first password field
- cancels clicks on `href="#"` links

What you enter on the home page is kept in `sessionStorage`. Empty fields get defaults.

## The request form

Netlify finds the form in `request.html` when it deploys, adds a hidden `form-name` field and fills in the reCAPTCHA. Form detection has to be on in the Netlify settings. If `form-name` is missing, such as when the page is opened from disk, the page shows the contact email instead of the form. So the form never shows up locally, and only a deploy can test it fully.

Don't send it with `fetch`. When the reCAPTCHA fails, Netlify redirects back to the form, which a script would take for a success.

## Adding a school

1. Find the real login page and measure its positions, colors and fonts in a browser. Look for screenshots of the portal and for letters applicants have posted. College Confidential threads are the best source for letters.
2. Copy `schools/duke/` (Slate) or `schools/wisconsin/` (anything else) to `schools/<id>/` and set `data-school` in every page.
3. Add the school to `shared/schools.js`: `id`, `name`, `fullName` (used in the notice, with "the" if it needs one), `colors` (button background, lettering) and `rounds`. Any `data-round` keys in the pages must match keys in `rounds`.
4. Add a 96px square icon as `shared/logos/<id>.png`. The school's own site icon usually works.
5. Rework the pages, `shell.js`, `style.css` and `assets/`. The portal should look the way it does when a decision is waiting. Most schools take the application checklist down by then, so only add one if you find that the school keeps it up (Rice and Notre Dame do). Don't guess: link what you found in a comment. Use `data-round` for anything only some rounds have.
6. Add the school to the lists in `README.md` and at the bottom of `index.html`. If its letter isn't a real one, word for word, say so in the comment in its `decision.html`.

## Still to do

- Wisconsin's letter is still reworded, because nobody seems to have posted a full real one. The pieces found so far are linked in the comment in `schools/wisconsin/decision.html`. Replace it if a real one turns up.

## Conventions

- Don't block `schools/` in `robots.txt`. Crawlers have to load those pages to see their `noindex`.
- The site's address is written out in the `<head>` of `index.html` and `about.html`, and in `robots.txt`, `sitemap.xml` and `README.md`. Change all five if it moves.
- Everything must work when `index.html` is opened from disk as well as over HTTP. Use relative paths and no `fetch`. Keep SVG icons inline, since `<use>` with an external file fails on `file://`.
- Don't add commercial fonts. Use the closest free Google Font.
- Tell the owner which parts match a live page and which are guesses.

## Checking a change

Serve with `python -m http.server 4173 --bind 127.0.0.1`, then:

- click through home, login, portal, letter and back, with a custom name and each round
- check a 375px wide screen for sideways scrolling
- check the console for errors
- after editing `shared/`, recheck every school
