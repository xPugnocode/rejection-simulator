# Rejection Simulator

[![Netlify Status](https://api.netlify.com/api/v1/badges/46795298-68e8-4f9d-b0df-8b9df58cb327/deploy-status)](https://app.netlify.com/projects/rejection-simulator/deploys)

Get rejected from your dream school early so the real thing hurts less. Pick a school, enter a name, and click through the login, the portal and the decision letter. You will not get in.

![The home page with the school menu open](docs/home.png)

## Schools

Cornell, Duke, Harvard, Johns Hopkins, Northwestern, Notre Dame, NYU, Princeton, Rice, Stanford, UPenn, USC, UVA, Walla Walla Community College, Wisconsin and Yale. You can [request another one](https://rejection.is-cool.dev/request.html).

## Run it

Go to https://rejection.is-cool.dev/, or download the repo and open `index.html`. There's nothing to install.

## How real is it?

The logins are modeled on each school's public login page. The portals need an account, so they are based on saved copies, screenshots and what applicants have posted.

Most of the letters are real, word for word, with some application numbers updated. Wisconsin's is pieced together from parts of several, in new wording, and Walla Walla's is made up. A comment in each `decision.html` says where the letter came from.

The login fields are locked and fill themselves in. Your name and email stay in your browser tab. The home page, the About page and the page after the letter count visits, and which school and round get picked, with [GoatCounter](https://www.goatcounter.com). School requests go to Netlify along with your IP address, and reCAPTCHA keeps out spam.

## Adding a school

Copy a folder in `schools/`, then add the school to `shared/schools.js` and its icon to `shared/logos/`. The full steps are in [AGENTS.md](AGENTS.md).

## Disclaimer

This is just a simulation. It isn't affiliated with or endorsed by any of these schools, and none of the decisions are real. School names and logos belong to their owners.

The dropdown menu is from [Tom Select](https://tom-select.js.org) (Apache 2.0).
