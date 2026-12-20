# Rejection Simulator

Get rejected from your dream school early so the real thing hurts less. Pick a school, enter a name, and click through the login, the portal and the decision letter. You will not get in.

![The home page with the school menu open](docs/home.png)

## Schools

Cornell, Duke, Harvard, Johns Hopkins, Northwestern, Notre Dame, NYU, Princeton, Rice, Stanford, UPenn, USC, UVA, Walla Walla Community College, Wisconsin and Yale. More will come by request.

## Run it

Download the repo and open `index.html`. There's nothing to install.

## How real is it?

The logins are modeled on each school's public login page. The portals are partly guesses, since the real ones need an account, and Wisconsin's is mostly a guess.

The letters follow real ones that applicants have posted, reworded and without anyone's signature. Where rejection letters could not be found, they were written from scratch.

The login fields are locked and fill themselves in. Your name and email stay in your browser tab.

## Adding a school

Copy a folder in `schools/`, then add the school to `shared/schools.js` and its icon to `shared/logos/`. The full steps are in [AGENTS.md](AGENTS.md).

## Disclaimer

This is just a simulation. It isn't affiliated with or endorsed by any of these schools, and none of the decisions are real. School names and logos belong to their owners.

The dropdown menu is from [Tom Select](https://tom-select.js.org) (Apache 2.0).
