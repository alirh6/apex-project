export function startClock(element, {
  locale = 'fa-IR',
  timeZone,
} = {}) {
  if (!element) {
    throw new Error('A clock element is required.');
  }

  const formatter = new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });

  function update() {
    const now = new Date();

    element.textContent = formatter.format(now);

    if (element instanceof HTMLTimeElement) {
      element.dateTime = now.toISOString();
    }
  }

  update();

  const intervalId = setInterval(update, 1000);

  return function stopClock() {
    clearInterval(intervalId);
  };
}