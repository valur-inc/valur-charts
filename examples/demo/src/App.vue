<style scoped>
    .demo-main {
        max-width: 980px;
        margin: 0 auto;
        padding: 56px 24px;
    }

    .demo-header {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-bottom: 56px;
    }

    .demo-header__actions {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .demo-title {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
    }

    .demo-subtitle {
        margin-top: 8px;
    }

    .demo-stack {
        display: flex;
        flex-direction: column;
        gap: 64px;
    }

    .demo-note,
    .demo-section {
        font-family: var(--ink-mono, monospace);
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }

    .demo-section {
        margin: 0 0 28px 2px;
    }

    .demo-section--spaced {
        margin-top: 84px;
    }

    .demo-toggle {
        border: 1px solid var(--ink-border, #ececf0);
        border-radius: 6px;
        padding: 6px 12px;
        font-family: var(--ink-mono, monospace);
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text, #18181b);
        background: var(--ink-surface, #fafafa);
        cursor: pointer;
    }

    .demo-card {
        background: var(--ink-surface, #fafafa);
        border: 1px solid var(--ink-border, #ececf0);
        border-radius: 8px;
        padding: 22px 28px 16px;
    }

    .demo-card__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
    }

    .demo-card__eyebrow {
        font-family: var(--ink-mono, monospace);
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text, #18181b);
    }

    .demo-card__eyebrow span {
        color: var(--ink-text-muted, #85858d);
    }

    /* Side rail with configuration controls next to a chart. */
    .demo-lab {
        display: flex;
        gap: 26px;
        align-items: flex-start;
    }

    .demo-lab__chart {
        flex: 1;
        min-width: 0;
    }

    .demo-lab__rail {
        width: 208px;
        flex: none;
        display: flex;
        flex-direction: column;
        gap: 18px;
        border-left: 1px solid var(--ink-border, #ececf0);
        padding: 4px 0 4px 22px;
    }

    @media (max-width: 760px) {
        .demo-lab {
            flex-direction: column;
            gap: 18px;
        }

        .demo-lab__rail {
            width: auto;
            border-left: 0;
            border-top: 1px solid var(--ink-border, #ececf0);
            padding: 16px 0 0;
        }
    }

    @media (max-width: 640px) {
        .demo-main {
            padding: 40px 16px;
        }

        .demo-card {
            padding: 16px 14px 12px;
        }

        .demo-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
        }
    }

    .demo-ctl-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .demo-ctl-label {
        font-family: var(--ink-mono, monospace);
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }
</style>

<template>
    <main class="demo-main">
        <header class="demo-header">
            <div>
                <h1 class="demo-title">
                    valur-charts
                </h1>
                <p class="demo-note demo-subtitle">
                    HTML furniture + one stretched SVG, no chart framework
                </p>
            </div>
            <div class="demo-header__actions">
                <button
                    class="demo-toggle"
                    type="button"
                    @click="randomize"
                >
                    {{ seed ? 'randomize · ' + seed : 'randomize data' }}
                </button>
                <button
                    class="demo-toggle"
                    type="button"
                    @click="toggleTheme"
                >
                    {{ theme }} mode
                </button>
                <button
                    class="demo-toggle"
                    type="button"
                    @click="toggleStatic"
                >
                    {{ staticMode ? 'static on' : 'static off' }}
                </button>
            </div>
        </header>

        <div :key="'seed-' + seed + (staticMode ? '-static' : '')">
        <p class="demo-section">
            Playground
        </p>
        <section class="demo-card">
            <div class="demo-card__head">
                <span class="demo-card__eyebrow">Line chart configuration</span>
            </div>
            <div class="demo-lab">
                <div class="demo-lab__chart">
                    <ink-line-chart
                        :key="lab.dataset"
                        v-bind="playgroundCfg"
                    />
                </div>
                <aside class="demo-lab__rail">
                    <div class="demo-ctl-group">
                        <span class="demo-ctl-label">Data</span>
                        <lab-radio
                            v-model="lab.dataset"
                            name="lab-dataset"
                            :options="labDatasets"
                        />
                    </div>
                    <lab-select
                        v-model="lab.color"
                        label="Primary color"
                        :options="colorOptions"
                    />
                    <div class="demo-ctl-group">
                        <span class="demo-ctl-label">Fill</span>
                        <lab-radio
                            v-model="lab.fill"
                            name="lab-fill"
                            :options="['none', 'area', 'flat', 'band']"
                        />
                    </div>
                    <lab-range
                        v-model="lab.fillOpacity"
                        :decimals="2"
                        label="Fill opacity"
                        :max="0.5"
                        :min="0.05"
                        :step="0.01"
                    />
                    <div class="demo-ctl-group">
                        <span class="demo-ctl-label">Options</span>
                        <lab-toggle
                            v-model="lab.smooth"
                            label="Smooth curve"
                        />
                        <lab-toggle
                            v-model="lab.hoverTrail"
                            label="Hover trail"
                        />
                        <lab-toggle
                            v-model="lab.endLabels"
                            label="End labels"
                        />
                        <lab-toggle
                            v-model="lab.live"
                            label="Live pulse"
                        />
                        <lab-toggle
                            v-model="lab.baseline"
                            label="Zero baseline"
                        />
                    </div>
                    <lab-range
                        v-model="lab.strokeWidth"
                        :decimals="1"
                        label="Line width"
                        :max="3"
                        :min="1"
                        :step="0.5"
                        unit="px"
                    />
                    <lab-range
                        v-model="lab.height"
                        label="Height"
                        :max="400"
                        :min="220"
                        :step="20"
                        unit="px"
                    />
                    <lab-range
                        v-model="lab.yTickTarget"
                        label="Y ticks"
                        :max="10"
                        :min="4"
                    />
                </aside>
            </div>
            <lab-config :config="playgroundCfg" />
        </section>

        <p class="demo-section demo-section--spaced">
            Chart types
        </p>
        <div class="demo-stack">
            <section class="demo-card">
                <div class="demo-card__head">
                    <span class="demo-card__eyebrow">Line <span>· projections run per week by source</span></span>
                </div>
                <div class="demo-lab">
                    <div class="demo-lab__chart">
                        <ink-line-chart v-bind="weeklyCfg" />
                    </div>
                    <aside class="demo-lab__rail">
                        <lab-series-ctl
                            v-model:color="labWeekly.colorA"
                            :color-options="colorOptions"
                            name="AI agents"
                        />
                        <lab-series-ctl
                            v-model:color="labWeekly.colorB"
                            :color-options="colorOptions"
                            name="Advisors"
                        />
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Options</span>
                            <lab-toggle
                                v-model="labWeekly.endLabels"
                                label="End labels"
                            />
                            <lab-toggle
                                v-model="labWeekly.live"
                                label="Live pulse"
                            />
                            <lab-toggle
                                v-model="labWeekly.hoverTrail"
                                label="Hover trail"
                            />
                            <lab-toggle
                                v-model="labWeekly.baseline"
                                label="Zero baseline"
                            />
                        </div>
                        <lab-range
                            v-model="labWeekly.strokeWidth"
                            :decimals="1"
                            label="Line width"
                            :max="3"
                            :min="1"
                            :step="0.5"
                            unit="px"
                        />
                        <lab-range
                            v-model="labWeekly.height"
                            label="Height"
                            :max="420"
                            :min="260"
                            :step="20"
                            unit="px"
                        />
                        <lab-range
                            v-model="labWeekly.yTickTarget"
                            label="Y ticks"
                            :max="10"
                            :min="4"
                        />
                    </aside>
                </div>
                <lab-config :config="weeklyCfg" />
            </section>

            <section class="demo-card">
                <div class="demo-card__head">
                    <span class="demo-card__eyebrow">Area <span>· total liquidity</span></span>
                </div>
                <div class="demo-lab">
                    <div class="demo-lab__chart">
                        <ink-line-chart v-bind="liquidityCfg" />
                    </div>
                    <aside class="demo-lab__rail">
                        <lab-series-ctl
                            v-model:color="labLiquidity.colorA"
                            v-model:fill="labLiquidity.areaA"
                            :color-options="colorOptions"
                            name="With stacking"
                        />
                        <lab-series-ctl
                            v-model:color="labLiquidity.colorB"
                            v-model:fill="labLiquidity.areaB"
                            :color-options="colorOptions"
                            name="Without stacking"
                        />
                        <lab-range
                            v-model="labLiquidity.fillOpacity"
                            :decimals="2"
                            label="Fill opacity"
                            :max="0.4"
                            :min="0.05"
                            :step="0.01"
                        />
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Options</span>
                            <lab-toggle
                                v-model="labLiquidity.smooth"
                                label="Smooth curve"
                            />
                            <lab-toggle
                                v-model="labLiquidity.endLabels"
                                label="End labels"
                            />
                            <lab-toggle
                                v-model="labLiquidity.includeZero"
                                label="From zero"
                            />
                        </div>
                        <lab-range
                            v-model="labLiquidity.strokeWidth"
                            :decimals="1"
                            label="Line width"
                            :max="3"
                            :min="1"
                            :step="0.5"
                            unit="px"
                        />
                        <lab-range
                            v-model="labLiquidity.height"
                            label="Height"
                            :max="400"
                            :min="240"
                            :step="20"
                            unit="px"
                        />
                    </aside>
                </div>
                <lab-config :config="liquidityCfg" />
            </section>

            <section class="demo-card">
                <div class="demo-card__head">
                    <span class="demo-card__eyebrow">Burndown <span>· cycle progress</span></span>
                </div>
                <div class="demo-lab">
                    <div class="demo-lab__chart">
                        <ink-line-chart v-bind="burndownCfg" />
                    </div>
                    <aside class="demo-lab__rail">
                        <lab-series-ctl
                            v-model:color="labBurndown.colorScope"
                            :color-options="colorOptions"
                            name="Scope"
                        />
                        <lab-series-ctl
                            v-model:color="labBurndown.colorStarted"
                            :color-options="colorOptions"
                            name="Started"
                        />
                        <lab-series-ctl
                            v-model:color="labBurndown.colorCompleted"
                            :color-options="colorOptions"
                            name="Completed"
                        />
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Options</span>
                            <lab-toggle
                                v-model="labBurndown.projection"
                                label="Projection"
                            />
                            <lab-toggle
                                v-model="labBurndown.weekends"
                                label="Weekend bands"
                            />
                        </div>
                        <lab-range
                            v-model="labBurndown.height"
                            label="Height"
                            :max="400"
                            :min="220"
                            :step="20"
                            unit="px"
                        />
                    </aside>
                </div>
                <lab-config :config="burndownCfg" />
            </section>

            <section class="demo-card">
                <div class="demo-card__head">
                    <span class="demo-card__eyebrow">Bars <span>· after-tax value by scenario</span></span>
                </div>
                <div class="demo-lab">
                    <div class="demo-lab__chart">
                        <ink-column-chart v-bind="barsCfg" />
                    </div>
                    <aside class="demo-lab__rail">
                        <lab-series-ctl
                            v-model:color="labBars.colorA"
                            :color-options="colorOptions"
                            name="With a trust"
                        />
                        <lab-series-ctl
                            v-model:color="labBars.colorB"
                            :color-options="colorOptions"
                            name="Without a trust"
                        />
                        <lab-range
                            v-model="labBars.barWidth"
                            label="Bar width"
                            :max="220"
                            :min="40"
                            :step="10"
                            unit="px"
                        />
                        <lab-range
                            v-model="labBars.tint"
                            label="Bar fill"
                            :max="100"
                            :min="10"
                            :step="5"
                            unit="%"
                        />
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Options</span>
                            <lab-toggle
                                v-model="labBars.labels"
                                label="Value labels"
                            />
                            <lab-toggle
                                v-model="labBars.baseline"
                                label="Zero baseline"
                            />
                        </div>
                        <lab-range
                            v-model="labBars.height"
                            label="Height"
                            :max="400"
                            :min="240"
                            :step="20"
                            unit="px"
                        />
                    </aside>
                </div>
                <lab-config :config="barsCfg" />
            </section>

            <section class="demo-card">
                <div class="demo-card__head">
                    <span class="demo-card__eyebrow">Stacked bars <span>· estate transfer by strategy</span></span>
                </div>
                <div class="demo-lab">
                    <div class="demo-lab__chart">
                        <ink-column-chart v-bind="gratCfg" />
                    </div>
                    <aside class="demo-lab__rail">
                        <lab-series-ctl
                            v-model:color="gratLab.benColor"
                            v-model:pattern="gratLab.benPattern"
                            :color-options="colorOptions"
                            name="To beneficiaries"
                            :pattern-options="seriesPatternOptions"
                        />
                        <lab-series-ctl
                            v-model:color="gratLab.youColor"
                            v-model:pattern="gratLab.youPattern"
                            :color-options="colorOptions"
                            name="To you (post-tax)"
                            :pattern-options="seriesPatternOptions"
                        />
                        <lab-series-ctl
                            v-model:color="gratLab.taxColor"
                            v-model:pattern="gratLab.taxPattern"
                            :color-options="colorOptions"
                            name="Estate tax"
                            :pattern-options="seriesPatternOptions"
                        />
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Options</span>
                            <lab-toggle
                                v-model="gratLab.labels"
                                label="Direct labels"
                            />
                            <lab-toggle
                                v-model="gratLab.sideLabels"
                                label="Side labels"
                            />
                            <lab-toggle
                                v-model="gratLab.totals"
                                label="Total bracket"
                            />
                            <lab-toggle
                                v-model="gratLab.footers"
                                label="Column footers"
                            />
                            <lab-toggle
                                v-model="gratLab.baseline"
                                label="Zero baseline"
                            />
                        </div>
                        <lab-range
                            v-model="gratLab.barWidth"
                            label="Bar width"
                            :max="220"
                            :min="60"
                            :step="10"
                            unit="px"
                        />
                        <lab-range
                            v-model="gratLab.tint"
                            label="Bar fill"
                            :max="100"
                            :min="10"
                            :step="5"
                            unit="%"
                        />
                        <lab-range
                            v-model="gratLab.height"
                            label="Height"
                            :max="440"
                            :min="260"
                            :step="20"
                            unit="px"
                        />
                    </aside>
                </div>
                <lab-config :config="gratCfg" />
            </section>

            <section class="demo-card">
                <div class="demo-card__head">
                    <span class="demo-card__eyebrow">Activity stacks <span>· onboarding, selectable</span></span>
                </div>
                <div class="demo-lab">
                    <div class="demo-lab__chart">
                        <ink-column-chart
                            v-bind="onboardingCfg"
                            @select="onOnboardingSelect"
                        />
                    </div>
                    <aside class="demo-lab__rail">
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Selection</span>
                            <template v-if="labOnboarding.selected">
                                <span class="demo-ctl-label">{{ labOnboarding.selected.label }}</span>
                                <span class="demo-ctl-label">
                                    Trusts · {{ onboarding.trusts[labOnboarding.selected.index] }}
                                </span>
                                <span class="demo-ctl-label">
                                    Accounts · {{ onboarding.accounts[labOnboarding.selected.index] }}
                                </span>
                            </template>
                            <span
                                v-else
                                class="demo-ctl-label"
                            >
                                Click a bar to filter
                            </span>
                        </div>
                        <lab-series-ctl
                            v-model:color="labOnboarding.trustsColor"
                            v-model:pattern="labOnboarding.trustsPattern"
                            :color-options="colorOptions"
                            name="New trusts"
                            :pattern-options="seriesPatternOptions"
                        />
                        <lab-series-ctl
                            v-model:color="labOnboarding.accountsColor"
                            v-model:pattern="labOnboarding.accountsPattern"
                            :color-options="colorOptions"
                            name="New accounts"
                            :pattern-options="seriesPatternOptions"
                        />
                        <div class="demo-ctl-group">
                            <span class="demo-ctl-label">Options</span>
                            <lab-toggle
                                v-model="labOnboarding.selectable"
                                label="Selectable"
                            />
                            <lab-toggle
                                v-model="labOnboarding.baseline"
                                label="Zero baseline"
                            />
                        </div>
                        <lab-range
                            v-model="labOnboarding.barWidth"
                            label="Bar width"
                            :max="56"
                            :min="16"
                            :step="4"
                            unit="px"
                        />
                        <lab-range
                            v-model="labOnboarding.tint"
                            label="Bar fill"
                            :max="100"
                            :min="10"
                            :step="5"
                            unit="%"
                        />
                        <lab-range
                            v-model="labOnboarding.height"
                            label="Height"
                            :max="360"
                            :min="220"
                            :step="20"
                            unit="px"
                        />
                    </aside>
                </div>
                <lab-config :config="onboardingCfg" />
            </section>
        </div>
        </div>
    </main>
</template>

<script>
    import { InkColumnChart, InkLineChart } from 'valur-charts';
    import LabConfig from './components/LabConfig.vue';
    import LabRadio from './components/LabRadio.vue';
    import LabRange from './components/LabRange.vue';
    import LabSelect from './components/LabSelect.vue';
    import LabSeriesCtl from './components/LabSeriesCtl.vue';
    import LabToggle from './components/LabToggle.vue';
    import {
        cycleBurndown,
        documentsPctChange,
        dayLabel,
        fmtUsd,
        fmtUsdCompact,
        gratComparison,
        januaryJulyTicks,
        onboardingActivity,
        productComparison,
        projectionsBySource,
        totalLiquidity,
        weekLabel,
        yearLabel,
    } from './demoData.js';

    function formatCount(value) {
        return value.toLocaleString('en-US');
    }

    function formatPct(value) {
        return `${value > 0 ? '+' : ''}${value}%`;
    }

    export default {
        name: 'app',
        components: {
            InkColumnChart,
            InkLineChart,
            LabConfig,
            LabRadio,
            LabRange,
            LabSelect,
            LabSeriesCtl,
            LabToggle,
        },
        data() {
            const comparison = projectionsBySource();
            const pctChange = documentsPctChange();
            return {
                theme: 'light',
                seed: 0,
                staticMode: false,
                product: productComparison(),
                liquidity: totalLiquidity(),
                grat: gratComparison(),
                comparison,
                pctChange,
                burndown: cycleBurndown(),
                onboarding: onboardingActivity(),
                comparisonTicks: januaryJulyTicks(comparison.xs),
                pctChangeTicks: januaryJulyTicks(pctChange.xs),
                colorOptions: [
                    { value: 'var(--ink-indigo)', label: 'Indigo' },
                    { value: 'var(--ink-green)', label: 'Green' },
                    { value: 'var(--ink-amber)', label: 'Amber' },
                    { value: 'var(--ink-series-1)', label: 'Ink' },
                    { value: 'var(--ink-series-2)', label: 'Gray' },
                ],
                seriesPatternOptions: [
                    'none', 'hatch', 'lines', 'lines-flip', 'horizontal', 'vertical', 'dots', 'cross', 'grid',
                ],
                lab: {
                    dataset: 'product',
                    color: 'var(--ink-indigo)',
                    fill: 'area',
                    fillOpacity: 0.3,
                    smooth: true,
                    hoverTrail: true,
                    endLabels: false,
                    live: false,
                    baseline: false,
                    strokeWidth: 2,
                    height: 300,
                    yTickTarget: 8,
                },
                labDatasets: [
                    { value: 'product', label: 'Projections' },
                    { value: 'liquidity', label: 'Liquidity' },
                    { value: 'weekly', label: 'Weekly ops' },
                    { value: 'pct', label: '% change' },
                ],
                labWeekly: {
                    colorA: 'var(--ink-series-1)',
                    colorB: 'var(--ink-series-2)',
                    endLabels: true,
                    live: true,
                    hoverTrail: true,
                    baseline: false,
                    strokeWidth: 2,
                    height: 340,
                    yTickTarget: 8,
                },
                labLiquidity: {
                    colorA: 'var(--ink-indigo)',
                    colorB: 'var(--ink-series-2)',
                    areaA: true,
                    areaB: false,
                    smooth: true,
                    fillOpacity: 0.14,
                    endLabels: true,
                    includeZero: false,
                    strokeWidth: 2,
                    height: 300,
                },
                labBurndown: {
                    colorScope: 'var(--ink-series-2)',
                    colorStarted: 'var(--ink-amber)',
                    colorCompleted: 'var(--ink-indigo)',
                    projection: true,
                    weekends: true,
                    strokeWidth: 2,
                    height: 300,
                },
                labBars: {
                    colorA: 'var(--ink-indigo)',
                    colorB: 'var(--ink-series-2)',
                    barWidth: 96,
                    tint: 16,
                    labels: true,
                    baseline: true,
                    height: 300,
                },
                gratLab: {
                    benColor: 'var(--ink-green)',
                    benPattern: 'none',
                    youColor: 'var(--ink-amber)',
                    youPattern: 'dots',
                    taxColor: 'var(--ink-series-2)',
                    taxPattern: 'hatch',
                    barWidth: 150,
                    tint: 16,
                    labels: true,
                    sideLabels: false,
                    totals: false,
                    footers: false,
                    baseline: true,
                    height: 340,
                },
                labOnboarding: {
                    trustsColor: 'var(--ink-indigo)',
                    trustsPattern: 'none',
                    accountsColor: 'var(--ink-series-2)',
                    accountsPattern: 'lines',
                    selectable: true,
                    baseline: true,
                    barWidth: 36,
                    tint: 16,
                    height: 280,
                    selected: null,
                },
            };
        },
        computed: {
            labBase() {
                if (this.lab.dataset === 'liquidity') {
                    return {
                        a: {
                            key: 'a',
                            name: 'Liquidity with stacking',
                            color: this.lab.color,
                            data: this.liquidity.stacking,
                        },
                        b: {
                            key: 'b',
                            name: 'Liquidity without stacking',
                            color: 'var(--ink-series-2)',
                            data: this.liquidity.without,
                        },
                        xTicks: this.liquidity.ticks,
                        xFormat: yearLabel,
                        yFormat: fmtUsd,
                        axisFormat: fmtUsdCompact,
                        includeZero: false,
                    };
                }
                if (this.lab.dataset === 'weekly') {
                    return {
                        a: {
                            key: 'a',
                            name: 'AI agents',
                            color: this.lab.color,
                            data: this.comparison.agents,
                        },
                        b: {
                            key: 'b',
                            name: 'Advisors',
                            color: 'var(--ink-series-2)',
                            data: this.comparison.advisors,
                        },
                        xTicks: this.comparisonTicks,
                        xFormat: weekLabel,
                        yFormat: formatCount,
                        axisFormat: null,
                        includeZero: true,
                    };
                }
                if (this.lab.dataset === 'pct') {
                    return {
                        a: {
                            key: 'a',
                            name: 'Documents processed',
                            color: this.lab.color,
                            data: this.pctChange.points,
                        },
                        b: null,
                        xTicks: this.pctChangeTicks,
                        xFormat: weekLabel,
                        yFormat: formatPct,
                        axisFormat: null,
                        includeZero: true,
                    };
                }
                return {
                    a: {
                        key: 'a',
                        name: 'Charitable Remainder Trust',
                        color: this.lab.color,
                        data: this.product.withTrust,
                    },
                    b: {
                        key: 'b',
                        name: 'Without a strategy',
                        color: 'var(--ink-series-2)',
                        data: this.product.withoutTrust,
                    },
                    xTicks: this.product.ticks,
                    xFormat: yearLabel,
                    yFormat: fmtUsd,
                    axisFormat: fmtUsdCompact,
                    includeZero: true,
                };
            },
            playgroundCfg() {
                const { a, b } = this.labBase;
                const lab = this.lab;
                const primary = {
                    ...a,
                    smooth: lab.smooth,
                    endLabel: lab.endLabels,
                    live: lab.live,
                };
                if (lab.fill === 'area' || lab.fill === 'flat') {
                    primary.area = true;
                    if (lab.fill === 'flat') {
                        primary.flatFill = true;
                    }
                    primary.fillOpacity = lab.fillOpacity;
                }
                if (lab.fill === 'band' && b) {
                    primary.fillTo = 'b';
                    primary.fillOpacity = lab.fillOpacity;
                }
                const series = [primary];
                if (b) {
                    const secondary = {
                        ...b,
                        smooth: lab.smooth,
                        endLabel: lab.endLabels,
                    };
                    if (lab.fill === 'area' || lab.fill === 'flat') {
                        secondary.area = true;
                        if (lab.fill === 'flat') {
                            secondary.flatFill = true;
                        }
                        secondary.fillOpacity = Math.round(lab.fillOpacity * 50) / 100;
                    }
                    series.push(secondary);
                }
                return {
                    bare: true,
                    static: this.staticMode,
                    series,
                    xTicks: this.labBase.xTicks,
                    xFormat: this.labBase.xFormat,
                    yFormat: this.labBase.yFormat,
                    axisFormat: this.labBase.axisFormat,
                    includeZero: this.labBase.includeZero,
                    hoverTrail: lab.hoverTrail,
                    baseline: lab.baseline,
                    strokeWidth: lab.strokeWidth,
                    height: lab.height,
                    yTickTarget: lab.yTickTarget,
                };
            },
            trustFinal() {
                return this.product.withTrust[this.product.withTrust.length - 1].y;
            },
            baselineFinal() {
                return this.product.withoutTrust[this.product.withoutTrust.length - 1].y;
            },
            weeklyCfg() {
                const lab = this.labWeekly;
                return {
                    bare: true,
                    static: this.staticMode,
                    series: [
                        {
                            key: 'agents',
                            name: 'AI agents',
                            color: lab.colorA,
                            data: this.comparison.agents,
                            endLabel: lab.endLabels,
                            live: lab.live,
                        },
                        {
                            key: 'advisors',
                            name: 'Advisors',
                            color: lab.colorB,
                            data: this.comparison.advisors,
                            endLabel: lab.endLabels,
                        },
                    ],
                    xTicks: this.comparisonTicks,
                    xFormat: weekLabel,
                    yFormat: formatCount,
                    hoverTrail: lab.hoverTrail,
                    baseline: lab.baseline,
                    strokeWidth: lab.strokeWidth,
                    height: lab.height,
                    yTickTarget: lab.yTickTarget,
                };
            },
            liquidityCfg() {
                const lab = this.labLiquidity;
                return {
                    bare: true,
                    static: this.staticMode,
                    series: [
                        {
                            key: 'stacking',
                            name: 'Liquidity with stacking',
                            color: lab.colorA,
                            data: this.liquidity.stacking,
                            smooth: lab.smooth,
                            area: lab.areaA,
                            fillOpacity: lab.fillOpacity,
                            endLabel: lab.endLabels,
                        },
                        {
                            key: 'baseline',
                            name: 'Liquidity without stacking',
                            color: lab.colorB,
                            data: this.liquidity.without,
                            smooth: lab.smooth,
                            area: lab.areaB,
                            fillOpacity: Math.round(lab.fillOpacity * 60) / 100,
                            endLabel: lab.endLabels,
                        },
                    ],
                    xTicks: this.liquidity.ticks,
                    xFormat: yearLabel,
                    yFormat: fmtUsd,
                    axisFormat: fmtUsdCompact,
                    includeZero: lab.includeZero,
                    strokeWidth: lab.strokeWidth,
                    height: lab.height,
                    yTickTarget: 8,
                };
            },
            burndownCfg() {
                const lab = this.labBurndown;
                const series = [
                    {
                        key: 'scope',
                        name: 'Scope',
                        color: lab.colorScope,
                        data: this.burndown.scope,
                    },
                    {
                        key: 'started',
                        name: 'Started',
                        color: lab.colorStarted,
                        data: this.burndown.started,
                        area: true,
                    },
                    {
                        key: 'completed',
                        name: 'Completed',
                        color: lab.colorCompleted,
                        data: this.burndown.completed,
                        area: true,
                    },
                ];
                if (lab.projection) {
                    series.push({
                        key: 'projected',
                        name: 'Projected',
                        color: lab.colorCompleted,
                        data: this.burndown.projected,
                        dashed: true,
                        legendHidden: true,
                    });
                }
                return {
                    bare: true,
                    static: this.staticMode,
                    series,
                    bands: lab.weekends ? this.burndown.bands : [],
                    xTicks: this.burndown.ticks,
                    xFormat: dayLabel,
                    strokeWidth: lab.strokeWidth,
                    height: lab.height,
                };
            },
            barsCfg() {
                const lab = this.labBars;
                return {
                    bare: true,
                    static: this.staticMode,
                    categories: [
                        { key: 'with', label: 'With a trust', color: lab.colorA },
                        { key: 'without', label: 'Without a trust', color: lab.colorB },
                    ],
                    series: [
                        {
                            key: 'gains',
                            name: 'After-tax value',
                            data: [this.trustFinal, this.baselineFinal],
                        },
                    ],
                    yFormat: fmtUsd,
                    axisFormat: fmtUsdCompact,
                    barWidth: lab.barWidth,
                    tint: lab.tint,
                    labels: lab.labels,
                    baseline: lab.baseline,
                    height: lab.height,
                    yTickTarget: 8,
                };
            },
            gratCfg() {
                const lab = this.gratLab;
                const categories = this.grat.categories.map((cat, index) => ({
                    ...cat,
                    footer: lab.footers
                        ? { value: fmtUsd(this.grat.beneficiaries[index]), caption: 'To beneficiaries' }
                        : undefined,
                }));
                return {
                    bare: true,
                    static: this.staticMode,
                    categories,
                    series: [
                        {
                            key: 'beneficiaries',
                            name: 'To beneficiaries',
                            color: lab.benColor,
                            ...this.patternProps(lab.benPattern),
                            data: this.grat.beneficiaries,
                        },
                        {
                            key: 'toYou',
                            name: 'To you (post-tax)',
                            color: lab.youColor,
                            ...this.patternProps(lab.youPattern),
                            data: this.grat.toYou,
                        },
                        {
                            key: 'estateTax',
                            name: 'Estate tax',
                            color: lab.taxColor,
                            ...this.patternProps(lab.taxPattern),
                            data: this.grat.estateTax,
                        },
                    ],
                    yFormat: fmtUsd,
                    axisFormat: fmtUsdCompact,
                    totalsCaption: 'Estate',
                    barWidth: lab.barWidth,
                    tint: lab.tint,
                    labels: lab.labels,
                    sideLabels: lab.sideLabels,
                    totals: lab.totals,
                    baseline: lab.baseline,
                    height: lab.height,
                };
            },
            onboardingCfg() {
                const lab = this.labOnboarding;
                return {
                    bare: true,
                    static: this.staticMode,
                    categories: this.onboarding.categories,
                    series: [
                        {
                            key: 'trusts',
                            name: 'New trusts',
                            color: lab.trustsColor,
                            ...this.patternProps(lab.trustsPattern),
                            data: this.onboarding.trusts,
                        },
                        {
                            key: 'accounts',
                            name: 'New accounts',
                            color: lab.accountsColor,
                            ...this.patternProps(lab.accountsPattern),
                            data: this.onboarding.accounts,
                        },
                    ],
                    labels: false,
                    selectable: lab.selectable,
                    baseline: lab.baseline,
                    barWidth: lab.barWidth,
                    tint: lab.tint,
                    height: lab.height,
                    yTickTarget: 5,
                };
            },
        },
        mounted() {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                this.theme = 'dark';
            }
            this.applyTheme();
        },
        methods: {
            /** Map a per-series pattern selection onto chart series props. */
            patternProps(pattern) {
                if (pattern === 'hatch') {
                    return { hatched: true };
                }
                if (!pattern || pattern === 'none') {
                    return {};
                }
                return { pattern };
            },
            /** Regenerate every dataset from a fresh seed to stress-test the charts. */
            randomize() {
                this.seed += 1;
                const base = (this.seed * 2654435761 + Date.now()) % 1000000000;
                this.product = productComparison(base + 1);
                this.liquidity = totalLiquidity(base + 2);
                this.grat = gratComparison(base + 3);
                this.comparison = projectionsBySource(base + 4);
                this.pctChange = documentsPctChange(base + 5);
                this.burndown = cycleBurndown(base + 6);
                this.onboarding = onboardingActivity(base + 7);
                this.comparisonTicks = januaryJulyTicks(this.comparison.xs);
                this.pctChangeTicks = januaryJulyTicks(this.pctChange.xs);
                this.labOnboarding.selected = null;
            },
            onOnboardingSelect(selection) {
                this.labOnboarding.selected = selection;
            },
            toggleTheme() {
                this.theme = this.theme === 'light' ? 'dark' : 'light';
                this.applyTheme();
            },
            applyTheme() {
                document.documentElement.dataset.theme = this.theme;
            },
            toggleStatic() {
                this.staticMode = !this.staticMode;
            },
        },
    };
</script>
