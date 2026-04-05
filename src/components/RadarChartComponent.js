import React from 'react';
import { RadarChart } from '@mui/x-charts/RadarChart';

export default function RadarChartComponent({ data }) {
    return (
        <RadarChart
            height={200}
            series={data.datasets}
            radar={{
                metrics: data.labels,
            }}
        />
    );
}