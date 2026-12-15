import { useEffect, useState } from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { Box, Typography, GlobalStyles } from '@mui/material';
import { useSession } from 'src/customs/contexts/SessionContext';
import { getAvarageDuration } from 'src/customs/api/admin';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);
type PurposeData = {
  label: string;
  value: number;
  color: string;
};

const AvarageDurationChart = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<PurposeData[]>([]);
  const [avgMinutes, setAvgMinutes] = useState<number>(0);
  const { startDate, endDate } = useSelector((state: any) => state.dateRange);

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
        const res = await getAvarageDuration(start, end, userTimezone);

        if (Array.isArray(res?.collection)) {
          const buckets: Record<string, number> = {};
          res.collection.forEach((item: { time_average: string; count: number }) => {
            buckets[item.time_average] = item.count;
          });

          const total = Object.values(buckets).reduce((acc, val) => acc + val, 0);
          setAvgMinutes(total);

          const mapped: PurposeData[] = [
            { label: '0 - 30 minutes', value: buckets['0-30'] ?? 0, color: '#055499' },
            { label: '30 - 60 minutes', value: buckets['30-60'] ?? 0, color: '#f97316' },
            { label: '60 - 90 minutes', value: buckets['60-90'] ?? 0, color: '#94a3b8' },
            { label: '90 - 120 minutes', value: buckets['90-120'] ?? 0, color: '#22c55e' },
            { label: '120 - 150 minutes', value: buckets['120-150'] ?? 0, color: '#94a3b8' },
            { label: '150 - 210 minutes', value: buckets['150-210'] ?? 0, color: '#94a3b8' },
            {
              label: '> 240 minutes',
              value: buckets['>240'] ?? buckets['>240'] ?? 0,
              color: '#ef4444',
            },
          ];

          setData(mapped);
        }
      } catch (err) {
        console.error('Error fetching average duration:', err);
      }
    };

    fetchData();
  }, [start, end]);

  return (
    <>
      <Box
        sx={{
          py: 2,
          borderRadius: 1,
          bgcolor: 'background.paper',
          boxShadow: 3,
          height: 420,
          // border: '1px solid #d6d3d3ff',
        }}
      >
        <Typography variant="h5" sx={{ mb: 1, fontWeight: 600, pl: 2 }}>
          {t('avarage_duration')}
        </Typography>
        <GlobalStyles
          styles={{
            '.MuiChartsAxis-line': { display: 'none' },
            '.MuiChartsAxis-tick': { stroke: 'none !important' },
          }}
        />

        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600, pl: 3 }}>
          {avgMinutes}
        </Typography>
        <Typography variant="body2" sx={{ mb: 0, fontWeight: 400, pl: 3 }}>
          {t('averageTimeMinutes')}
        </Typography>

        <BarChart
          layout="horizontal"
          height={300}
          yAxis={[
            {
              scaleType: 'band',
              data: data.map((d) => d.label),
            },
          ]}
          // xAxis={[
          //   {
          //     min: 0,
          //     valueFormatter: (value) => `${value}`, // tampilkan angka mentah
          //   },
          // ]}
          series={[
            {
              data: data.map((d) => d.value),
              color: '#055499',
              // label: '',
            },
          ]}
          // colorMap={{
          //   type: 'ordinal',
          //   values: data.map((d) => d.label),
          //   colors: data.map((d) => d.color),
          // }}
          margin={{ top: 20, left: 140, right: 40, bottom: 20 }}
          grid={{ horizontal: true, vertical: false }}
        />
      </Box>
    </>
  );
};

export default AvarageDurationChart;
