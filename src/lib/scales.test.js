import { describe, expect, test } from 'bun:test';
import { areaStops } from './scales.js';

describe('areaStops', () => {
    test('an area fades from the line to nothing', () => {
        expect(areaStops({ band: false, flat: false, fillOpacity: 0.18 })).toEqual([0.18, 0]);
    });

    test('a band fades toward the far corner', () => {
        expect(areaStops({ band: true, flat: false, fillOpacity: 0.34 })).toEqual([0, 0.34]);
    });

    test('a flat fill keeps one tone, for areas and bands', () => {
        expect(areaStops({ band: false, flat: true, fillOpacity: 0.5 })).toEqual([0.5, 0.5]);
        expect(areaStops({ band: true, flat: true, fillOpacity: 0.5 })).toEqual([0.5, 0.5]);
    });
});
