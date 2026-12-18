import { describe, expect, test } from 'bun:test';
import { register, resolve } from './formatters.js';

describe('built-in formatters', () => {
    test('number', () => {
        expect(resolve('number')(1234567.8)).toBe('1,234,567.8');
    });

    test('usd rounds to whole dollars', () => {
        expect(resolve('usd')(1234567.8)).toBe('$1,234,568');
        expect(resolve('usd')(-1500)).toBe('-$1,500');
    });

    test('usdCompact', () => {
        const usdCompact = resolve('usdCompact');
        expect(usdCompact(6500000)).toBe('$6.5M');
        expect(usdCompact(6000000)).toBe('$6M');
        expect(usdCompact(2500)).toBe('$2.5K');
        expect(usdCompact(999)).toBe('$999');
        expect(usdCompact(-2500000)).toBe('-$2.5M');
    });

    test('percent takes percent units', () => {
        const percent = resolve('percent');
        expect(percent(12)).toBe('12%');
        expect(percent(-3.5)).toBe('-3.5%');
        expect(percent(1.23456)).toBe('1.23%');
    });
});

describe('register', () => {
    test('adds a formatter that resolve returns', () => {
        const years = (value) => `${value} yrs`;
        register('years', years);
        expect(resolve('years')).toBe(years);
        expect(resolve('years')(20)).toBe('20 yrs');
    });

    test('replaces a built-in', () => {
        const original = resolve('number');
        try {
            register('number', (value) => `n=${value}`);
            expect(resolve('number')(3)).toBe('n=3');
        } finally {
            register('number', original);
        }
        expect(resolve('number')(1000)).toBe('1,000');
    });

    test('rejects a bad name', () => {
        expect(() => register('', () => '')).toThrow(TypeError);
        expect(() => register(42, () => '')).toThrow(TypeError);
        expect(() => register(undefined, () => '')).toThrow(TypeError);
    });

    test('rejects a value that is not a function', () => {
        expect(() => register('bad', 'usd')).toThrow(TypeError);
        expect(() => register('bad', null)).toThrow(TypeError);
    });
});

describe('resolve', () => {
    test('names the unknown formatter and lists the registered ones', () => {
        expect(() => resolve('nope')).toThrow('Unknown formatter "nope"');
        expect(() => resolve('nope')).toThrow(/registered: .*usd, usdCompact, percent/);
    });
});
