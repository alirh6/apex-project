
import { createStore } from '../store/store.js'


export const appStore = createStore({
  initializeState,
  storage,
  persistKey: STORAGE_KEYS.state,
})