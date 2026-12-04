import { AppError } from '../core/errors/app-error.js';
import { createErrorHandler } from '../core/errors/error-handler.js';
import { createLogger } from '../core/logger/logger.js';
import { selectTheme } from '../core/state/selector.js';
import { appStore } from '../core/state/app-state.js'

const ROOT_ID = 'app';

function applyTheme (theme) {
  document.documentElement.dataset.theme = theme
  document.documentElement.classList.toggle('is-dark' , theme === 'dark')
}

export async function bootstrap() {
  const rootElement = document.getElementById('app')

  if (!rootElement) {
    throw new AppError('[Bootstrap] Root element #app not found' , {
      code: 'ROOT_ELEMENT_NOT_FOUND',
      details: { selector: `#${ROOT_ID}` },
      recoverable: false,
    })
  }

  // initializeAppState();

  // applyTheme(selectTheme(appStore.getState()))

}