/**
 * Small deterministic illustrations, generated at build time.
 * All samples are synthetic and express no research results or user data.
 */
export type Plot = 'correlation' | 'voice' | 'sigmoid';

/** Generate a bell-shaped envelope centred on a given x coordinate. */
function bell(x: number, centre: number, spread: number) {
  return Math.exp(-0.5 * ((x - centre) / spread) ** 2);
}

/** Draw two logistic functions with different slopes and midpoints. */
export function sigmoid(centre: number, slope: number) {
  return Array.from({ length: 101 }, (_, i) => {
    const x = i * 4;
    const y = 182 - 164 / (1 + Math.exp(-(x - centre) / slope));
    return (i ? 'L' : 'M') + x + ' ' + y.toFixed(2);
  }).join('');
}

/** Sample the amplitude envelope of a short synthetic signal into vertical bars. */
export function waveform(start: number, stop: number) {
  return Array.from({ length: stop - start }, (_, i) => {
    const x = (start + i) * 5 + 2.5;
    const envelope =
      30 * bell(x, 47, 13) +
      60 * bell(x, 101, 19) +
      63 * bell(x, 201, 20) +
      15 * bell(x, 262, 18) +
      26 * bell(x, 344, 15);
    const amplitude = Math.round(
      3 + envelope * (0.77 + 0.25 * Math.sin(x * 3) + 0.17 * Math.cos(x * 0.5)),
    );
    return `M${x} ${100 - amplitude}v${2 * amplitude}`;
  }).join('');
}

/** Plot a reproducible correlated sample around the diagonal reference line. */
export function scatter() {
  let state = 17;
  /** Return the next unit interval sample from a fixed sequence. */
  function sample() {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  }
  return Array.from({ length: 320 }, () => {
    const x = 14 + (sample() + sample()) * 186;
    const y = 193 - 0.433 * x + 36 * (sample() + sample() + sample() - 1.5);
    return `M${x.toFixed(1)} ${y.toFixed(1)}h.01`;
  }).join('');
}
