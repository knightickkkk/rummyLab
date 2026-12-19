# rummyLab

[Play on GitHub Pages](https://knightickkkk.github.io/rummyLab/)

Open index.html directly for offline play. Everything runs in the browser. The engine is the first script, and the interface and turn controller are the second. No build, training, account or server is required.

## Decisions

The human opens. A winning deal ends play immediately, with a draw for simultaneous wins. Otherwise wins are checked after discarding. The stock is replenished after the last stock draw and discard. Taking and returning the same card is legal.

The worker receives the bot hand, exposed discard pile, confirmed human pickups still held, public actions and a session preference for taking open cards. It never receives the hidden hand or stock order. The main thread resolves a blind draw only after the worker returns decisions for all possible draws.

The engine samples 700 possible hands without replacement. Public pickups boost related cards, passes and discards reduce their weights, and older indirect evidence fades. Exact observations persist. Every possible draw is paired with a discard selected by scoring disjoint partial melds, available completions and opponent risk. Immediate wins override the heuristic. A worker timeout at 8.5 seconds triggers a simpler legal fallback.

## Interpretation

The model is heuristic. Group frequencies measure possession or one-card proximity, not intent. The next blind draw statistic assumes a uniform draw from the sampled remaining stock. Turn estimates are rough. The review graph applies a logistic transform to relative hand scores against 120 samples. It is uncalibrated. Reviews resample and can differ slightly. Tutorial games are unscored.

## Checks

Run `node test.cjs 5` with modern Node.js to check ace boundaries, disjointness, forced wins, probability mass and five randomized self-play games. Each simulation stops after 160 turns or a win. The public game has no turn cap.
