/**
 * Seeded demo datasets. Every generator takes an optional seed so the demo's
 * "randomize data" button can regenerate believable variants for stress
 * testing; the default seeds give the canonical shapes.
 */
import { mulberry32 } from 'valur-charts';

const WEEK = 7 * 24 * 3600 * 1000;
const DAY = 24 * 3600 * 1000;

function utc(y, m, d) {
    return Date.UTC(y, m, d);
}

/** Week timestamps from Jul 2024 through mid Aug 2026. */
function weeklyGrid() {
    const xs = [];
    for (let t = utc(2024, 6, 1); t <= utc(2026, 7, 17); t += WEEK) {
        xs.push(t);
    }
    return xs;
}

function isHolidayWeek(t) {
    const d = new Date(t);
    const m = d.getUTCMonth();
    const day = d.getUTCDate();
    return (m === 11 && day >= 18) || (m === 0 && day <= 7);
}

/** X axis ticks at every January and July 1st inside the domain. */
export function januaryJulyTicks(xs) {
    const ticks = [];
    const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    for (let y = 2024; y <= 2026; y += 1) {
        for (const m of [0, 6]) {
            const t = utc(y, m, 1);
            if (t >= xs[0] && t <= xs[xs.length - 1]) {
                ticks.push({ value: t, label: fmt.format(t).toUpperCase() });
            }
        }
    }
    return ticks;
}

export function weekLabel(t) {
    return new Intl.DateTimeFormat('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
    }).format(t);
}

export function dayLabel(t) {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(t);
}

export function fmtUsd(value) {
    return '$' + Math.round(value).toLocaleString('en-US');
}

export function fmtUsdCompact(value) {
    if (Math.abs(value) >= 1e6) {
        const m = value / 1e6;
        return '$' + (Number.isInteger(m) ? m : m.toFixed(1)) + 'M';
    }
    if (Math.abs(value) >= 1e3) {
        return '$' + Math.round(value / 1e3) + 'K';
    }
    return '$' + value;
}

export function yearLabel(t) {
    return String(new Date(t).getUTCFullYear());
}

/** Two-series comparison: projections run per week, advisors vs AI agents. */
export function projectionsBySource(seed = 20260821) {
    const xs = weeklyGrid();
    const rnd = mulberry32(seed);
    const advisors = [];
    const agents = [];
    let adv = 350 + rnd() * 500;
    const advGrowth = 1.003 + rnd() * 0.008;
    const rampStart = utc(2025, 0, 1);
    const surgeStart = utc(2025, 10, 1);
    const last = xs[xs.length - 1];
    const midTarget = 50 + rnd() * 130;
    const finalTarget = 800 + rnd() * 1400;
    xs.forEach((t) => {
        adv *= advGrowth + (rnd() - 0.5) * 0.03;
        let advValue = adv;
        if (isHolidayWeek(t)) {
            advValue *= new Date(t).getUTCDate() >= 24 ? 0.42 : 0.72;
        }
        advisors.push({ x: t, y: Math.round(advValue) });

        // Hockey stick: flat, exponential ramp, then a steeper surge.
        let agt;
        if (t < rampStart) {
            agt = 4 + rnd() * 6;
        } else if (t < surgeStart) {
            const p = (t - rampStart) / (surgeStart - rampStart);
            agt = 10 * Math.pow(midTarget / 10, p) * (1 + (rnd() - 0.5) * 0.1);
        } else {
            const p = (t - surgeStart) / (last - surgeStart);
            agt = midTarget * Math.pow(finalTarget / midTarget, p) * (1 + (rnd() - 0.5) * 0.08);
        }
        if (isHolidayWeek(t) && agt > 60) {
            agt *= 0.8;
        }
        agents.push({ x: t, y: Math.round(agt) });
    });
    return { xs, advisors, agents };
}

/** Single series: % change in documents processed per week vs June 2024 baseline. */
export function documentsPctChange(seed = 414243) {
    const xs = weeklyGrid();
    const rnd = mulberry32(seed);
    const points = [];
    const rampStart = utc(2026, 1, 1);
    const base = 2 + rnd() * 14;
    const dip = -(30 + rnd() * 40);
    const slope = 1.4 + rnd() * 3.4;
    xs.forEach((t) => {
        let v;
        if (isHolidayWeek(t)) {
            v = new Date(t).getUTCDate() >= 24 ? dip + rnd() * 6 : dip / 2 + rnd() * 10;
        } else if (t < rampStart) {
            v = base + (rnd() - 0.5) * 16;
        } else {
            const weeks = Math.round((t - rampStart) / WEEK);
            v = base + 10 + weeks * slope + (rnd() - 0.5) * 14;
        }
        points.push({ x: t, y: Math.round(v) });
    });
    return { xs, points };
}

/**
 * Product comparison: after-tax value with a trust vs without a strategy,
 * annual points 2026..2084. Smooth deterministic projections, like the app's.
 */
export function productComparison(seed = 11) {
    const rnd = mulberry32(seed);
    const first = 2026;
    const last = 2084;
    const start = 400000 + rnd() * 550000;
    const withTarget = 3600000 + rnd() * 3600000;
    const withoutCap = withTarget * (0.35 + rnd() * 0.22);
    const growth = Math.pow(withTarget / start, 1 / (last - first));
    const capYears = Math.round((last - first) * (0.55 + rnd() * 0.2));
    const withoutGrowth = Math.pow(withoutCap / start, 1 / capYears);
    const withTrust = [];
    const withoutTrust = [];
    for (let y = first; y <= last; y += 1) {
        const t = utc(y, 0, 1);
        withTrust.push({ x: t, y: Math.round(start * Math.pow(growth, y - first)) });
        withoutTrust.push({
            x: t,
            y: Math.round(Math.min(start * Math.pow(withoutGrowth, y - first), withoutCap)),
        });
    }
    const ticks = [];
    for (let y = 2030; y <= 2080; y += 10) {
        ticks.push({ value: utc(y, 0, 1), label: String(y) });
    }
    return { withTrust, withoutTrust, ticks };
}

/** Total liquidity: with vs without exemption stacking, five annual points. */
export function totalLiquidity(seed = 7) {
    const rnd = mulberry32(seed);
    const withoutStart = 5200000 + rnd() * 2400000;
    const withoutStep = 120000 + rnd() * 260000;
    const withStart = withoutStart * (0.42 + rnd() * 0.22);
    const withEnd = withoutStart * (1.15 + rnd() * 0.55);
    const stacking = [];
    const without = [];
    for (let i = 0; i < 5; i += 1) {
        const t = utc(2026 + i, 0, 1);
        const p = i / 4;
        stacking.push({ x: t, y: Math.round((withStart + (withEnd - withStart) * Math.sqrt(p)) / 10000) * 10000 });
        without.push({ x: t, y: Math.round((withoutStart + withoutStep * i) / 10000) * 10000 });
    }
    const ticks = stacking.map((point, i) => ({ value: point.x, label: String(2026 + i) }));
    return { stacking, without, ticks };
}

/** Onboarding activity: monthly stacked counts over the last 15 months. */
export function onboardingActivity(seed = 5) {
    const rnd = mulberry32(seed);
    const trusts = [];
    const accounts = [];
    let level = 8 + rnd() * 14;
    for (let i = 0; i < 15; i += 1) {
        level = Math.min(46, Math.max(3, level + (rnd() - 0.45) * 14));
        trusts.push(Math.round(level));
        // Skewed low; zeros happen, which exercises empty segments.
        accounts.push(Math.floor(rnd() * rnd() * 26));
    }
    const categories = trusts.map((v, i) => {
        const month = (5 + i) % 12;
        const year = 25 + Math.floor((5 + i) / 12);
        return { key: `m${i}`, label: `${String(month + 1).padStart(2, '0')}/${year}` };
    });
    return { categories, trusts, accounts };
}

/** GRAT strategy comparison: stacked outcomes per strategy, estate tax hatched. */
export function gratComparison(seed = 3) {
    const rnd = mulberry32(seed);
    const estate = 4200000 + rnd() * 900000;
    const dollars = (v) => Math.round(v / 7) * 7 + 3; // un-round, invoice-like figures
    const diBen = estate * (0.87 + rnd() * 0.06);
    const diYou = estate * (0.03 + rnd() * 0.03);
    const tradBen = estate * (0.6 + rnd() * 0.12);
    const tradYou = estate * (0.13 + rnd() * 0.06);
    const noneYou = estate * (0.46 + rnd() * 0.09);
    return {
        categories: [
            { key: 'di', label: 'Direct-Indexed GRAT' },
            { key: 'trad', label: 'Traditional GRAT' },
            { key: 'none', label: 'No trust' },
        ],
        beneficiaries: [dollars(diBen), dollars(tradBen), 0],
        toYou: [dollars(diYou), dollars(tradYou), dollars(noneYou)],
        estateTax: [
            dollars(estate - diBen - diYou),
            dollars(estate - tradBen - tradYou),
            dollars(estate - noneYou),
        ],
    };
}

/** Cycle burndown: scope, started, completed, dashed projection, weekend bands. */
export function cycleBurndown(seed = 9) {
    const rnd = mulberry32(seed);
    const start = utc(2026, 7, 17);
    const today = utc(2026, 7, 21);
    const end = utc(2026, 7, 31);
    const scopeBase = 32 + Math.floor(rnd() * 18);
    const scopeFinal = scopeBase + 2 + Math.floor(rnd() * 8);

    const scope = [];
    for (let t = start, i = 0; t <= end; t += DAY, i += 1) {
        const v = i === 0 ? scopeBase : Math.min(scopeFinal, scopeBase + Math.round((i / 2) * (scopeFinal - scopeBase)));
        scope.push({ x: t, y: v });
    }

    const doneToday = Math.round(scopeFinal * (0.35 + rnd() * 0.2));
    const startedToday = Math.min(scopeFinal - 2, doneToday + 3 + Math.floor(rnd() * 8));
    const ramp = (target) => [0.25, 0.55, 0.75, 0.9, 1].map((p, i) => ({
        x: start + i * DAY,
        y: Math.max(0, Math.round(target * p * (0.9 + rnd() * 0.2))),
    }));
    const started = ramp(startedToday);
    const completed = ramp(doneToday).map((point, i, arr) => (
        { x: point.x, y: Math.min(point.y, started[i].y) }
    ));
    const projected = [
        { x: today, y: completed[completed.length - 1].y },
        { x: utc(2026, 7, 29 + Math.floor(rnd() * 2)), y: scopeFinal },
    ];

    const bands = [
        { from: utc(2026, 7, 22), to: utc(2026, 7, 24) },
        { from: utc(2026, 7, 29), to: utc(2026, 7, 31) },
    ];

    const ticks = [start, utc(2026, 7, 24), end].map((t) => ({ value: t, label: dayLabel(t).toUpperCase() }));

    return { scope, started, completed, projected, bands, ticks };
}
