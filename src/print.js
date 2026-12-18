import { createApp } from 'vue';
import InkColumnChart from './components/InkColumnChart.vue';
import InkLineChart from './components/InkLineChart.vue';
import InkStat from './components/InkStat.vue';
import { register, resolve } from './print/formatters.js';

const COMPONENTS = {
    line: InkLineChart,
    column: InkColumnChart,
    stat: InkStat,
};

const FORMATTER_PROPS = ['yFormat', 'axisFormat', 'xFormat'];

window.inkChartsReady = false;
window.inkChartsErrors = [];
window.inkFormatters = { register };

function readConfig(id) {
    if (!id) {
        throw new Error('data-ink-chart has no config id');
    }
    const source = document.getElementById(id);
    if (!source) {
        throw new Error(`no config element with id "${id}"`);
    }
    const config = JSON.parse(source.textContent);
    if (!config || typeof config !== 'object') {
        throw new Error('config is not an object');
    }
    return config;
}

function buildProps(config) {
    const props = { ...(config.props || {}) };
    for (const key of FORMATTER_PROPS) {
        if (props[key] === undefined || props[key] === null) {
            continue;
        }
        if (typeof props[key] !== 'string') {
            throw new Error(`${key} must be a formatter name`);
        }
        props[key] = resolve(props[key]);
    }
    props.static = true;
    return props;
}

function mountChart(element, errors) {
    const id = element.getAttribute('data-ink-chart');
    try {
        const config = readConfig(id);
        const component = COMPONENTS[config.type];
        if (!component) {
            throw new Error(`unknown chart type "${config.type}"`);
        }
        const app = createApp(component, buildProps(config));
        app.config.errorHandler = (error) => {
            errors.push(`${id}: ${error && error.message ? error.message : error}`);
        };
        app.mount(element);
    } catch (error) {
        errors.push(`${id}: ${error && error.message ? error.message : error}`);
    }
}

function nextFrame() {
    return new Promise((done) => {
        requestAnimationFrame(() => done());
    });
}

function delay(ms) {
    return new Promise((done) => {
        setTimeout(done, ms);
    });
}

async function settle() {
    if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
    }
    await Promise.race([
        nextFrame().then(nextFrame),
        delay(500),
    ]);
}

async function mountAll() {
    const errors = window.inkChartsErrors;
    for (const element of document.querySelectorAll('[data-ink-chart]')) {
        mountChart(element, errors);
    }
    try {
        await settle();
    } finally {
        window.inkChartsReady = true;
    }
    if (errors.length) {
        for (const message of errors) {
            console.error(`valur-charts: ${message}`);
        }
        setTimeout(() => {
            throw new Error(`valur-charts: ${errors.length} chart(s) failed: ${errors.join('; ')}`);
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll, { once: true });
} else {
    setTimeout(mountAll);
}
