

export function createStore({
  initialState = {},
  storage = null,
  persistKey = null,
  syncAcrossTabs = true,
  onChange = null,
} = {}) {
  let state = structuredClone(initialState)

  const listeners = new Set();
  const cleanups = [];

  function clone(value) {
    try {
      return structuredClone(value);
    } catch {
      return JSON.parse(JSON.stringify(value ?? null));
    }
  }

  function getState () { return state }

  
}