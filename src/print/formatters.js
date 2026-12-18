const usdFormat = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
});

const usdCompactFormat = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
});

const percentFormat = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
});

const registry = new Map([
    ['number', (value) => value.toLocaleString('en-US')],
    ['usd', (value) => usdFormat.format(value)],
    ['usdCompact', (value) => usdCompactFormat.format(value)],
    ['percent', (value) => `${percentFormat.format(value)}%`],
]);

export function register(name, fn) {
    if (typeof name !== 'string' || !name) {
        throw new TypeError('Formatter name must be a non-empty string');
    }
    if (typeof fn !== 'function') {
        throw new TypeError(`Formatter "${name}" must be a function`);
    }
    registry.set(name, fn);
}

export function resolve(name) {
    const fn = registry.get(name);
    if (!fn) {
        throw new Error(`Unknown formatter "${name}"; registered: ${[...registry.keys()].join(', ')}`);
    }
    return fn;
}
