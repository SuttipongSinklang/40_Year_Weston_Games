// Remember discoveries per player; pending celebrations survive a reload.
export function createJourneyReveals(storage, namespace = 'weston-journey-reveals-v1') {
  let owner = null;
  let state = null;
  function save() {
    try { storage.setItem(`${namespace}:${owner}`, JSON.stringify(state)); } catch { /* Session-only when storage is unavailable. */ }
  }
  return {
    observe(nextOwner, reached) {
      if (!nextOwner) { owner = null; state = null; return; }
      if (owner !== nextOwner || !state) {
        owner = nextOwner;
        let cached;
        try { cached = JSON.parse(storage.getItem(`${namespace}:${owner}`)); } catch { /* Start with unopened destinations. */ }
        state = Number.isInteger(cached?.seen) && Number.isInteger(cached?.known)
          && cached.seen >= 0 && cached.seen <= cached.known && cached.known <= 5
          ? cached : { seen: 0, known: reached };
        state.opened = Array.isArray(state.opened)
          ? [...new Set(state.opened.filter(stage => Number.isInteger(stage) && stage >= 1 && stage <= state.known))]
          : Array.from({ length: state.seen }, (_, index) => index + 1);
      }
      state.known = Math.max(state.known, reached);
      save();
    },
    next(reached) { return state ? Array.from({ length: Math.min(state.known, reached) }, (_, index) => index + 1).find(stage => !state.opened.includes(stage)) || null : null; },
    isOpened(stage) { return Boolean(state?.opened.includes(stage)); },
    acknowledge(stage) {
      if (state && Number.isInteger(stage) && stage >= 1 && stage <= state.known) {
        if (!state.opened.includes(stage)) state.opened.push(stage);
        while (state.seen < state.known && state.opened.includes(state.seen + 1)) state.seen++;
        save();
      }
    },
    reset(reached = 0) {
      if (state) { state = { seen: reached, known: reached, opened: Array.from({ length: reached }, (_, index) => index + 1) }; save(); }
    },
  };
}
