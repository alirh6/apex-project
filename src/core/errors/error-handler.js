import { AppError } from "./app-error";

export function createErrorHandler({ logger }) {
  function normalizeError(value) {
    if (value instanceof Error) {
      return value;
    }

    return new AppError(
      'A non-Error value was thrown.',
      {
        code: 'NON_ERROR_THROWN',
        details: {
          thrownValue: value,
        },
        recoverable: false,
      },
    );
  }

  function handle(error, context = {}) {
    const normalizedError = normalizeError(error);

    logger.error(normalizedError.message, {
      name: normalizedError.name,
      stack: normalizedError.stack,
      cause: normalizedError.cause,
      context,
    });

    return normalizedError;
  }

  function handleFatal(error) {
    const normalizedError = handle(error, {
      fatal: true,
    });

    document.body.innerHTML = `
      <main class="fatal-error">
        <div class="container">
          <p class="fatal-error__eyebrow">
            NEXUS
          </p>

          <h1>
            Unable to start the application
          </h1>

          <p>
            An unexpected error occurred during startup.
          </p>
        </div>
      </main>
    `;

    return normalizedError;
  }

  return Object.freeze({
    handle,
    handleFatal,
  });
}