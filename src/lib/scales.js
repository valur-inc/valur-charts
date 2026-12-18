/**
 * Scale helpers for the ink charts. Pure functions, no dependencies, so they
 * can move into superion (or be unit-tested with vitest) as-is.
 */

/** Round x to a "nice" number: 1, 2, 2.5 or 5 times a power of ten. */
function niceNum(x, round) {
    const exp = Math.floor(Math.log10(x));
    const f = x / Math.pow(10, exp);
    let nf;
    if (round) {
        nf = f < 1.5 ? 1 : f < 2.25 ? 2 : f < 3.5 ? 2.5 : f < 7 ? 5 : 10;
    } else {
        nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
    }
    return nf * Math.pow(10, exp);
}

/**
 * Compute round-numbered ticks covering [min, max].
 * Returns an ascending array whose first/last values become the y domain.
 */
export function niceTicks(min, max, targetCount = 6) {
    if (min === max) {
        min -= 1;
        max += 1;
    }
    const step = niceNum(niceNum(max - min, false) / Math.max(1, targetCount - 1), true);
    const lo = Math.floor(min / step) * step;
    const hi = Math.ceil(max / step) * step;
    const ticks = [];
    // Walk by index to avoid floating point drift on fractional steps.
    const n = Math.round((hi - lo) / step);
    for (let i = 0; i <= n; i += 1) {
        const v = lo + i * step;
        ticks.push(Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(12)));
    }
    return ticks;
}

function r2(value) {
    return Math.round(value * 100) / 100;
}

/** Straight polyline path. `move: false` starts with L so it can extend a path. */
export function polyPath(coords, move = true) {
    if (!coords.length) {
        return '';
    }
    return (move ? 'M' : 'L') + coords.map(([x, y]) => `${x},${y}`).join('L');
}

/**
 * Smooth curve through the points (uniform Catmull-Rom converted to cubic
 * beziers). `move: false` starts with L so it can extend a band/area path.
 */
export function smoothPath(coords, move = true) {
    if (coords.length < 3) {
        return polyPath(coords, move);
    }
    let d = (move ? 'M' : 'L') + `${coords[0][0]},${coords[0][1]}`;
    for (let i = 0; i < coords.length - 1; i += 1) {
        const p0 = coords[i - 1] || coords[i];
        const p1 = coords[i];
        const p2 = coords[i + 1];
        const p3 = coords[i + 2] || p2;
        const c1x = r2(p1[0] + (p2[0] - p0[0]) / 6);
        const c1y = r2(p1[1] + (p2[1] - p0[1]) / 6);
        const c2x = r2(p2[0] - (p3[0] - p1[0]) / 6);
        const c2y = r2(p2[1] - (p3[1] - p1[1]) / 6);
        d += `C${c1x},${c1y},${c2x},${c2y},${p2[0]},${p2[1]}`;
    }
    return d;
}

/** Deterministic PRNG so demo data (and screenshots) stay stable. */
export function mulberry32(seed) {
    let a = seed >>> 0;
    return function next() {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** Binary search: index of the value in sorted `xs` nearest to `x`. */
export function nearestIndex(xs, x) {
    let lo = 0;
    let hi = xs.length - 1;
    while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (xs[mid] < x) {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return x - xs[lo] <= xs[hi] - x ? lo : hi;
}

/**
 * Gradient stop opacities [first, second] for an area fill. Areas fade from the
 * line down, bands fade toward the far corner; `flat` keeps one tone throughout.
 */
export function areaStops({ band, flat, fillOpacity }) {
    if (flat) {
        return [fillOpacity, fillOpacity];
    }
    return band ? [0, fillOpacity] : [fillOpacity, 0];
}
