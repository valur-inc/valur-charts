import InkColumnChart from './components/InkColumnChart.vue';
import InkLineChart from './components/InkLineChart.vue';
import InkStat from './components/InkStat.vue';

export { InkColumnChart, InkLineChart, InkStat };
export { mulberry32, nearestIndex, niceTicks, polyPath, smoothPath } from './lib/scales.js';

/**
 * Optional Vue plugin: registers <ink-line-chart>, <ink-column-chart> and
 * <ink-stat> globally. Direct imports work without it.
 */
export const ValurCharts = {
    install(app) {
        app.component('InkLineChart', InkLineChart);
        app.component('InkColumnChart', InkColumnChart);
        app.component('InkStat', InkStat);
    },
};

export default ValurCharts;
