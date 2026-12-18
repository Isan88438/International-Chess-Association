# International Chess Association (ICA)

The International Chess Association is an independent project for recording chess results and publishing ICA player ratings and rankings.

## Current status

The repository currently contains the first static website prototype. It is a frontend foundation, not yet a live rating service.

## Principles established so far

- Players complete the required qualifying games before applying for an ICA rating.
- Players submit a rating application through an ICA form after completing those games.
- A player profile is created and the player can appear in the rankings only after their rating application is approved and an ICA rating is assigned.
- ICA ratings are based on eligible games and results recorded and verified under ICA procedures.
- Existing ratings from Chess.com, Lichess, FIDE, or other organisations cannot be imported.
- Ratings may rise or fall as further eligible results are processed.

## Planned development

1. Finalise the rating algorithm and exact qualification requirements.
2. Finalise the rating application form and review process. The `apply.html` prototype lets applicants complete a form and prepare a PDF for email submission; no application data is uploaded or stored.
3. Build the player profile and leaderboard system for approved, rated players.
4. Build a verified game-result recording workflow.
5. Calculate and maintain ratings.
6. Add tournament administration and reporting.

## Important

ICA is an independent project and is not affiliated with or endorsed by FIDE, Chess.com, or Lichess. Any future ICA titles or rating classifications will be ICA-defined unless explicitly stated otherwise.

## Development

The current prototype uses plain HTML, CSS, and JavaScript. Open `index.html` in a browser to preview it.
