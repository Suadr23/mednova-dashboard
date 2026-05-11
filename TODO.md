- [ ] Inspect existing `src/App.jsx` data mapping and Firebase listener
- [x] Replace Players listener with `limitToLast(1)` automatic user detection
- [x] Add local `history` state for the current patient/player
- [x] Append session snapshots into Firebase-linked `History` under `Players/{playerId}/History/{historyId}` using `push()` (no overwrite)
- [ ] Ensure stats mapping uses: playTime, leftHandUses, rightHandUses, steps, successRate
- [ ] Keep UI unchanged (colors, Age=15, translations)
- [ ] Test by running the app and verifying updates + history accumulation

