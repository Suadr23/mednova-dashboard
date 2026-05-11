## Plan to fix stuck dashboard (Players ID hardcoded)

### Information gathered
- `c:/rehab-dashboard/src/App.jsx` currently listens to a **fixed** Firebase path:
  - `ref(db, 'Players/62027983-3a9b-47f6-8602-efba49415e6f')`
- That explains why the dashboard never switches to newly created/updated player sessions.
- The newer `rehab-dashboard/src/App.new.jsx` listens to `sessions/live_data` (not `Players`), so the active dashboard issue is in `src/App.jsx`.

### Edit plan (code-level)
**File:** `src/App.jsx`
1. Replace the fixed `liveRef` (`Players/<hardcodedId>`) with a listener on the whole collection:
   - `ref(db, 'Players')`
2. In the `onValue` callback:
   - Read `snapshot.val()` which should be an object keyed by player IDs.
   - Determine the “last updated” player entry:
     - Prefer a timestamp field if present (e.g. `updatedAt`, `lastUpdated`, `timestamp`).
     - If no timestamp exists, fall back to the last key that changed using a deterministic approach if possible; otherwise pick the numerically/lexicographically last key.
3. Map the selected player’s data into the existing `setStats` structure.
4. Add null-safety so the UI stays stable while data loads.

### Dependent files to edit
- None (only `src/App.jsx`).

### Followup steps
- Run the dev server / build to ensure there are no runtime or compile errors.
- Validate that when a new Player ID appears under `Players`, the dashboard updates automatically.

<ask_followup_question>
Confirm we should implement the “listen to `Players` and take most recently updated entry” approach in `c:/rehab-dashboard/src/App.jsx`.
</ask_followup_question>

