const LOG_LEVELS = Object.freeze({
  debug: 'debug',
  info: 'info',
  warn: 'warn',
  error: 'error',
});

export function createLogger({
  namespace = 'app',
  enabled = true,
} = {}) {
  function write(level, message, context) {
    if (!enabled && level !== LOG_LEVELS.error) {
      return;
    }

    const timestamp = new Date().toISOString();

    const prefix = [
      timestamp,
      namespace,
      level.toUpperCase(),
    ].join(' | ');

    const method = console[level] ?? console.log;
    

    if (context === undefined) {
      method(`${prefix} | ${message}`);
      return;
    }

    method(`${prefix} | ${message}`, context);
  }

  return Object.freeze({
    debug(message, context) {
      write(LOG_LEVELS.debug, message, context);
    },

    info(message, context) {
      write(LOG_LEVELS.info, message, context);
    },

    warn(message, context) {
      write(LOG_LEVELS.warn, message, context);
    },

    error(message, context) {
      write(LOG_LEVELS.error, message, context);
    },
  });
}