# Rejection Simulator

[![Netlify Status](https://api.netlify.com/api/v1/badges/46795298-68e8-4f9d-b0df-8b9df58cb327/deploy-status)](https://app.netlify.com/projects/rejection-simulator/deploys)

Rejection Simulator lets you get rejected from your dream school early, so the real thing hurts less. Every school will reject you, no matter what you enter.

![The home page with the school menu open](docs/home.png)

## Schools

Cornell, Duke, Harvard, Johns Hopkins, Northwestern, Notre Dame, NYU, Princeton, Rice, Stanford, UPenn, USC, UVA, Walla Walla Community College, Wisconsin and Yale. You can [request another one](https://rejection.is-cool.dev/request.html).

## Run it

Go to https://rejection.is-cool.dev/, or download the repo and open `index.html`. There's nothing to install.

## How real is it?

The login pages are modeled on each school's public one. The portals are based on saved copies, screenshots and what applicants have posted.

Most of the letters are real, word for word. Some of the application numbers in them have been updated, and parts about applying early are left out for other rounds. A comment in each `decision.html` says where the letter came from.

## What happens to what I enter?

Your name and email are used to fill in the pages. They stay in your browser tab and aren't sent anywhere. The login fields are locked and fill themselves in, so you can't type a real password.

The ads on the home page, the About page and the page after the letter come from [Adsterra](https://adsterra.com). It gets your IP address and browser details, and may use cookies to pick and count ads. Ads can't see what you enter, and there are none on the school pages.

## Contact

To report a mistake or ask for something to be taken down, email [cheese.stick.ca@gmail.com](mailto:cheese.stick.ca@gmail.com) or [open an issue](https://github.com/xPugnocode/rejection-simulator/issues).

## Adding a school

Copy a folder in `schools/`, then add the school to `shared/schools.js` and its icon to `shared/logos/`. The full steps are in [AGENTS.md](AGENTS.md).

## Disclaimer

This is just a simulation. It isn't affiliated with or endorsed by any of these schools, and none of the decisions are real. School names and logos belong to their owners.

The dropdown menu is from [Tom Select](https://tom-select.js.org) (Apache 2.0).
