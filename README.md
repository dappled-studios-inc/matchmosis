# Matchmosis prototype

Static WebGL prototype. Serve this directory with any static web server and open `index.html` (for example, `python3 -m http.server 8000`).

## Moves and coins

- Every successful merge or split costs one move. Invalid gestures cost nothing. Completing the final match on the last move wins.
- All 20 levels use the Unity campaign move budgets.
- A new browser profile starts with 900 coins. A first clear grants 15 coins, or 50 on levels 10 and 20. Every ten unique clears grants an additional 300 coins. Replaying a cleared level grants no additional coins.
- When moves run out, 900 coins buys five moves. Retry is free. There is no free refill.
- The wallet appears on the main menu. Success shows the earned coins and Continue. Options pauses gameplay and offers vibration and exit to menu.
- Wallet, first-clear ledger, and next level are stored together in localStorage. Clearing browser data resets this prototype profile. There is no account/cloud synchronization or purchase backend.
- Rewarded video is visibly unavailable: no ad SDK or store IAP is integrated. The prototype has no music or SFX assets. Vibration uses the browser API where supported.

## Verification

Run `node --test economy.test.js` (no dependencies). The economy checks cover spending, insufficient funds, all first-clear rewards and milestones, replay protection, reload persistence, and failed storage writes.

Gameplay, pause, success, paid continues, retry, and portrait layouts were additionally checked in headless Chrome with real WebGL rendering.
