import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Box, Typography } from '@mui/material';
import { getTopVisitingPurpose } from 'src/customs/api/admin';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
const ReactApexChart = lazy(() => import('react-apexcharts'));
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);
const COLORS = [
  '#05367a',
  // '#f97316',
  // '#22c55e',
  // '#eab308',
  // '#ef4444',
  // '#8b5cf6',
  // '#06b6d4',
  // '#84cc16',
];

const TopVisitingPurposeChart = () => {
  const { t } = useTranslation();
  const { startDate, endDate } = useSelector((state: any) => state.dateRange);
  const [chartData, setChartData] = useState<{
    labels: string[];
    values: number[];
    colors: string[];
  }>({
    labels: [],
    values: [],
    colors: [],
  });

  // const start = startDate?.toISOString().split('T')[0];
  // const end = endDate?.toISOString().split('T')[0];
  const userTimezone = dayjs.tz.guess();

  const start = startDate
    ? dayjs(startDate)
      .tz(userTimezone)
      .startOf('day')
      .utc()
      .toISOString()
    : undefined;

  const end = endDate
    ? dayjs(endDate)
      .tz(userTimezone)
      .endOf('day')
      .utc()
      .toISOString()
    : undefined;
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTopVisitingPurpose(start as string, end as string, userTimezone);

        const labels = res.collection.map((item: any) => item.name);
        const values = res.collection.map((item: any) => item.count);
        const colors = labels.map((_: any, idx: number) => COLORS[idx % COLORS.length]);

        setChartData({ labels, values, colors });
      } catch (error) {
        // console.error('Error fetching visiting purpose:', error);
      }
    };

    fetchData();
  }, [start, end]);

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
      animations: { enabled: true },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        distributed: true,
        borderRadius: 6,
        barHeight: '50%',
        dataLabels: {
          position: 'right',
        },
      },
    },
    colors: chartData.colors,
    dataLabels: {
      enabled: true,
      textAnchor: 'start',
      offsetX: 15,
      style: {
        colors: ['#545454ff'],
        fontWeight: 600,
        fontSize: '13px',
      },
      formatter: (val: number) => `(${val})`,
    },
    xaxis: {
      categories: chartData.labels,
      labels: { style: { colors: '#6b7280', fontWeight: 400 } },
      max: Math.max(...chartData.values) + 2,
      min: 0,
    },
    yaxis: {
      labels: {
        style: {
          colors: '#374151',
          fontSize: '12px',
          fontWeight: 600,
          fontFamily: "Plus Jakarta Sans', sans-serif",
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val} Visitors`,
      },
    },
    legend: {
      show: false,
    },
    grid: {
      borderColor: '#e5e7eb',
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      padding: {
        right: 20,
      },
    },
  };

  const series = [
    {
      name: t('visitor') || 'Visitors',
      data: chartData.values,
    },
  ];

  return (
    <>
      <Box
        sx={{
          p: 0,
          borderRadius: 1,
          // border: '1px solid #d6d3d3ff',
          bgcolor: 'background.paper',
          boxShadow: 3,
          height: {
            xs: 420, // layar kecil → 420px
            lg: 420, // layar medium ke atas → 400px
          },
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 0, pt: 2, pl: 2 }}>
          {t('top_visitor_purpose')}
        </Typography>
        <Suspense fallback={<Box sx={{ height: 370 }} />}>
          <ReactApexChart options={options} series={series} type="bar" height={370} />
        </Suspense>
      </Box>
    </>
  );
};

export default TopVisitingPurposeChart;
