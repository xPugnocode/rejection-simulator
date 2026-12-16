# College Rejection Simulator

Open `index.html` in a browser. There is no build step.

## Adding a school

1. Copy `schools/notre-dame/` to `schools/<id>/` and set `data-school="<id>"` on the `<body>` of its three pages.
2. Add an entry with the same `id` to `shared/schools.js`. It then shows up on the home page.
3. Restyle the copy: `shell.js` (header and footer), `style.css`, `assets/`, and the text in `login.html`, `portal.html` and `decision.html`.

## Page attributes

- `data-fill="name | first | email | netid | today | entry | round"` is replaced with that detail.
- `data-round="rea"` shows the element only for that round. Keys come from the school's `rounds` list.
- A password field types itself in. Keep email and password `readonly` so nobody enters real logins.
