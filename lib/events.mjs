// All dates use the visitor's local calendar and time zone.
function at(year, point) {
  return new Date(year, point.month - 1, point.day, point.hour ?? 0, point.minute ?? 0, point.second ?? 0);
}

function beforeOrAtTarget(year, point, target) {
  const date = at(year, point);
  return date > target ? at(year - 1, point) : date;
}

function cycle(year, event) {
  const target = at(year, event.target);
  let reset = at(year, event.reset);
  if (reset <= target) reset = at(year + 1, event.reset);
  return { target, reset };
}

export function getEventState(id, now, config) {
  const event = config[id];
  const year = now.getFullYear();
  // Select the first annual occurrence whose reset has not passed.
  let occurrence;
  for (let y = year - 1; y <= year + 2; y++) {
    const candidate = cycle(y, event);
    if (now < candidate.reset) {
      occurrence = candidate;
      break;
    }
  }
  const { target, reset } = occurrence;
  const start = event.clockStart
    ? beforeOrAtTarget(target.getFullYear(), event.clockStart, target)
    : null;
  const decoration = event.decoration
    ? beforeOrAtTarget(target.getFullYear(), event.decoration, target)
    : null;
  const elapsed = now - target;
  return {
    target,
    remaining: Math.max(0, target - now),
    showClock: !start || now >= start,
    decorated: !!decoration && now >= decoration,
    fireworks: !!event.fireworksSeconds && elapsed >= 0 && elapsed < event.fireworksSeconds * 1000,
    fireworksElapsed: elapsed
  };
}

export function splitDuration(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60
  ];
}

export function formatClock(date) {
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map(n => String(n).padStart(2, "0")).join(":");
}

export function formatTarget(point) {
  const date = new Date(Date.UTC(2024, point.month - 1, point.day));
  const day = new Intl.DateTimeFormat("fr-FR", {day:"numeric", month:"long", timeZone:"UTC"}).format(date);
  const hour = String(point.hour ?? 0).padStart(2, "0");
  const minute = String(point.minute ?? 0).padStart(2, "0");
  return day + " · " + hour + " h" + (minute === "00" ? "" : " " + minute);
}
