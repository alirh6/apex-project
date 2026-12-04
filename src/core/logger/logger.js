const LOG_LEVELS = Object.freeze({
  debug: 'debug',
  info: 'info',
  warn: 'warn',
  error: 'error',
});

const LEVEL_PRIORITY = Object.freeze({
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
});

export function createLogger({
  namespace = 'app',
  minLevel = 'debug',
} = {}) {
  if (!Object.hasOwn(LEVEL_PRIORITY, minLevel)) {
    throw new Error(`Unknown minimum log level: ${minLevel}`);
  }
  

  function write(level, message, context) {
    if (LEVEL_PRIORITY[level] < LEVEL_PRIORITY[minLevel]) {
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





// export function createLogger({
//   namespace = 'app',
//   enabled = true,
// } = {}) {
//   function write(level, message, context) {
//     if (!enabled && level !== LOG_LEVELS.error) {
//       return;
//     }

//     const timestamp = new Date().toISOString();

//     const prefix = [
//       timestamp,
//       namespace,
//       level.toUpperCase(),
//     ].join(' | ');

//     const method = console[level] ?? console.log;
    

//     if (context === undefined) {
//       method(`${prefix} | ${message}`);
//       return;
//     }

//     method(`${prefix} | ${message}`, context);
//   }

//   return Object.freeze({
//     debug(message, context) {
//       write(LOG_LEVELS.debug, message, context);
//     },

//     info(message, context) {
//       write(LOG_LEVELS.info, message, context);
//     },

//     warn(message, context) {
//       write(LOG_LEVELS.warn, message, context);
//     },

//     error(message, context) {
//       write(LOG_LEVELS.error, message, context);
//     },
//   });
// }