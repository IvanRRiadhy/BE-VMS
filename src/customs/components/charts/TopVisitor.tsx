import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Box, Typography } from '@mui/material';
import { getTopVisitors } from 'src/customs/api/admin';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

const Chart = lazy(() => import('react-apexcharts'));

const TopVisitor = () => {
  const { t } = useTranslation();
  const [labels, setLabels] = useState<string[]>([]);
  const [values, setValues] = useState<number[]>([]);
  const { startDate, endDate } = useSelector((state: any) => state.dateRange);
  const theme = useSelector((state: any) => state.customizer.themeMode);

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
        const res = await getTopVisitors(start, end, userTimezone);

        const sliced = res.collection.slice(0, 5);
        setLabels(sliced.map((item: any) => item.name));
        setValues(sliced.map((item: any) => item.count));
      } catch (error) {
        console.error('Error fetching top visitors:', error);
      }
    };

    fetchData();
  }, [start, end]);

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false },
      animations: { enabled: true },
      fontFamily: 'Plus Jakarta Sans, sans-serif',
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        borderRadiusApplication: 'end',
        columnWidth: '50%',
        distributed: false,
        dataLabels: {
          position: 'top', // penting
        },
      },
    },
    dataLabels: {
      enabled: true,
      offsetY: -30, // supaya naik ke atas bar
      style: {
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        fontSize: '13px',
        fontWeight: 600,
        colors: ['#374151'],
      },
      formatter: (val: number) => `(${val})`,
    },
    xaxis: {
      categories: labels,
      axisBorder: { show: true },
      axisTicks: { show: false },
      labels: {
        show: true,
        rotate: 0,
        style: {
          colors: '#000',
          fontSize: '13px',
        },
        formatter: (value: any) => {
          if (value === null || value === undefined) return '';

          const str = String(value);

          const maxLength = 16;

          if (str.length <= maxLength) return str;

          const firstLine = str.substring(0, 7);
          const secondLine = str.substring(7, 16);

          return `${firstLine}\n${secondLine}...`;
        },
      },
    },
    yaxis: {
      min: 0,
      max: Math.max(...values) + 1,
      labels: {
        style: { colors: '#6b7280', fontSize: '14px' },
        formatter: (val) => Math.round(val).toString(),
      },
    },
    grid: {
      borderColor: '#e5e7eb',
      strokeDashArray: 4,
    },
    colors: [theme === 'dark' ? '#055499' : '#05367a'],
    tooltip: {
      theme: theme === 'dark' ? 'dark' : 'light',
      x: {
        formatter: function (_: any, opts: any) {
          return labels[opts.dataPointIndex];
        },
      },
    },
  };

  const series = [
    {
      name: t('Visitors'),
      data: values,
    },
  ];

  return (
    <>
      <Box
        sx={{
          // py: 2,
          borderRadius: 1,
          bgcolor: 'background.paper',
          boxShadow: 3,
          p: 2,
          height: 420,
        }}
      >
        <Typography variant="h5" sx={{ mb: 1, fontWeight: 600 }}>
          {t('top_visitor')}
        </Typography>
        <Suspense fallback={<Box sx={{ height: 350 }} />}>
          <Chart options={options} series={series} type="bar" height={350} />
        </Suspense>
      </Box>
    </>
  );
};

export default TopVisitor;
