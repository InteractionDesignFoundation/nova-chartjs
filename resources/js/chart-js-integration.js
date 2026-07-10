import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Chart, registerables } from 'chart.js';

import StackedChart from './components/StackedChart'
import BarChart from './components/BarChart'
import LineChart from './components/StripeChart'
import DoughnutChart from './components/DoughnutChart'
import PieChart from './components/PieChart'
import PolarAreaChart from './components/PolarAreaChart'
import ScatterChart from './components/ScatterChart'

Nova.booting((app, store) => {
    const textColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--colors-gray-400');

    Chart.unregister(ChartDataLabels);
    Chart.register(...registerables);
    Chart.defaults.color = `rgba(${textColor}, 1)`;

    app.component('stacked-chart', StackedChart);
    app.component('bar-chart', BarChart);
    app.component('stripe-chart', LineChart);
    app.component('doughnut-chart', DoughnutChart);
    app.component('pie-chart', PieChart);
    app.component('polar-area-chart', PolarAreaChart);
    app.component('scatter-chart', ScatterChart);
})
