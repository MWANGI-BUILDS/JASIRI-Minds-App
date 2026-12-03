export function buildPhases(p) {
  return [
    { label: 'Inhale', secs: p.inhale },
    { label: 'Hold', secs: p.hold },
    { label: 'Exhale', secs: p.exhale },
    { label: 'Hold', secs: p.holdOut || 0 },
  ].filter((x) => x.secs > 0);
}

export function getPhase(elapsed, pattern) {
  const phases = buildPhases(pattern);
  const cycle = phases.reduce((s, x) => s + x.secs, 0) || 1;
  let t = elapsed % cycle;
  for (const ph of phases) {
    if (t < ph.secs) return { label: ph.label, secondsLeft: ph.secs - Math.floor(t), progress: t / ph.secs };
    t -= ph.secs;
  }
  return { label: 'Inhale', secondsLeft: 0, progress: 0 };
}

export const formatTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
