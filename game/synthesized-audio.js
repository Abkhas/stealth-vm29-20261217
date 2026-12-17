// Synthesized audio: beam hum rises as amber nears you, the
// tide bell tolls on a near miss, footsteps tell you where a
// keeper is (pan + volume by distance), shadow entry is a
// soft cloth hush. No audio files.
let ctx = null;
export function audio() {
  if (!ctx) ctx = new (window.AudioContext ||
    window.webkitAudioContext)();
  return ctx;
}
export function tone(freq, dur, gain, pan) {
  const ac = audio(), o = ac.createOscillator(),
    g = ac.createGain(), p = ac.createStereoPanner();
  o.frequency.value = freq; p.pan.value = pan || 0;
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,
    ac.currentTime + dur);
  o.connect(g).connect(p).connect(ac.destination);
  o.start(); o.stop(ac.currentTime + dur);
}
export const sfx = {
  bell: () => { tone(392, 1.4, 0.20); tone(587, 1.0, 0.10); },
  hush: () => tone(180, 0.25, 0.06),
  step: (pan, near) => tone(90, 0.09, 0.05 + near * 0.10, pan),
  beamWarn: () => tone(880, 0.15, 0.07),
  caught: () => { tone(196, 0.8, 0.22); tone(147, 1.1, 0.22); },
  lens: () => { tone(1046, 0.3, 0.12); tone(1568, 0.5, 0.10); },
};
