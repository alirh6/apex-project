import { AppError } from './core/errors/app-error.js';
import { createErrorHandler } from './core/errors/error-handler.js';
import { createLogger } from './core/logger/logger.js';

const ROOT_ID = 'app';

const logger = createLogger({ namespace: 'bootstrap' });
const errorHandler = createErrorHandler({ logger });

function bootstrap() {
  const root = document.getElementById(ROOT_ID);

  if (!root) {
    throw new AppError('Application root element was not found.', {
      code: 'ROOT_ELEMENT_NOT_FOUND',
      details: { selector: `#${ROOT_ID}` },
      recoverable: false,
    });
  }

  return root;
}

async function initApp() {
  try {
    logger.info('Application startup started.');

    const root = await bootstrap();

    logger.info('Application startup checks completed.', {
      rootId: root.id,
    });
  } catch (error) {
    errorHandler.handleFatal(error);
  }
}

void initApp();
