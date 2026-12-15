import { Box, CardContent, Typography, Grid2 as Grid } from '@mui/material';
import { Stack } from '@mui/system';
import { useTranslation } from 'react-i18next';
import { IconTrendingUp, IconTrendingDown, IconMinus } from '@tabler/icons-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getVisitorChart } from 'src/customs/api/admin';
import { useSelector } from 'react-redux';
// import Chart from 'react-apexcharts';
// import { ApexOptions } from 'apexcharts';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);
interface VisitorStatusItem {
  visitor_status: string;
  Count: number;
}

interface ApiDateGroup {
  date: string;
  status: VisitorStatusItem[];
}

const TopCards = ({ items = [], size }: any) => {
  const { t } = useTranslation();
  const { startDate, endDate } = useSelector((state: any) => state.dateRange);
  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };
  // const start = startDate?.toISOString().split('T')[0];
  // const end = endDate?.toISOString().split('T')[0];
  // const start = formatLocalDate(startDate);
  // const end = formatLocalDate(endDate);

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

  const [statsToday, setStatsToday] = useState<Record<string, number>>({});
  const [statsYesterday, setStatsYesterday] = useState<Record<string, number>>({});

  const [normalizedData, setNormalizedData] = useState<
    { Date: string; StatusMap: Record<string, number> }[]
  >([]);
  // const normalizeCollection = (collection: any[]) => {
  //   return collection.map((day) => {
  //     const grouped: Record<string, number> = {};

  //     (day.Status || []).forEach((item: any) => {
  //       const key = item.visitor_status.trim();
  //       grouped[key] = (grouped[key] || 0) + Number(item.Count || 0);
  //     });

  //     return {
  //       Date: day.date ? day.date.split('T')[0] : '',
  //       StatusMap: grouped,
  //     };
  //   });
  // };

  const normalizeCollection = (collection: any[]) => {
    return collection.map((day) => {
      const grouped: Record<string, number> = {};

      (day.status || []).forEach((item: any) => {
        const key = normalizeStatusKey(item.visitor_status);

        grouped[key] = (grouped[key] || 0) + Number(item.Count || 0);
      });

      return {
        Date: day.date ? day.date.split('T')[0] : '',
        StatusMap: grouped,
      };
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getVisitorChart(start, end, userTimezone);

        const collection: ApiDateGroup[] = res.collection ?? [];

        const currentStart = new Date(startDate);
        const currentEnd = new Date(endDate);

        const diffDays =
          Math.ceil((currentEnd.getTime() - currentStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;

        const previousStart = new Date(currentStart);
        previousStart.setDate(previousStart.getDate() - diffDays);

        const previousEnd = new Date(currentEnd);
        previousEnd.setDate(previousEnd.getDate() - diffDays);

        const currentTotals: Record<string, number> = {};
        const previousTotals: Record<string, number> = {};

        const currentStartStr = formatLocalDate(currentStart);
        const currentEndStr = formatLocalDate(currentEnd);

        const previousStartStr = formatLocalDate(previousStart);
        const previousEndStr = formatLocalDate(previousEnd);

        collection.forEach((day) => {
          const dayDate = String(day.date ?? '').slice(0, 10);

          (day.status || []).forEach((item) => {
            const key = normalizeStatusKey(item.visitor_status);
            const count = Number(item.Count || 0);

            if (dayDate >= currentStartStr && dayDate <= currentEndStr) {
              currentTotals[key] = (currentTotals[key] || 0) + count;
            }

            if (dayDate >= previousStartStr && dayDate <= previousEndStr) {
              previousTotals[key] = (previousTotals[key] || 0) + count;
            }
          });
        });

        // setRawCollection(collection);
        const normalized = normalizeCollection(collection);
        setNormalizedData(normalized);

        setStatsToday(currentTotals);
        setStatsYesterday(previousTotals);
      } catch (err) {
        console.error('Failed to fetch visitor count:', err);
      }
    };

    fetchData();
  }, [startDate, endDate]);

  const getPercentageChange = (key: string) => {
    const current = statsToday[key] ?? 0;
    const previous = statsYesterday[key] ?? 0;

    if (previous === 0 && current === 0) {
      return {
        text: 'No change',
        color: '#5a5a5aff',
        trend: 'flat',
      };
    }

    if (previous === 0) {
      return {
        text: '+100% from last 7 days',
        color: '#21c45d',
        trend: 'up',
      };
    }

    const diff = ((current - previous) / previous) * 100;

    if (diff === 0) {
      return {
        text: 'No change',
        color: '#9e9e9e',
        trend: 'flat',
      };
    }

    return {
      text: `${diff > 0 ? '+' : ''}${diff.toFixed(0)}% from last 7 days`,
      color: diff > 0 ? '#21c45d' : '#F44336',
      trend: diff > 0 ? 'up' : 'down',
    };
  };

  // const getColorByTitle = (title: string) => {
  //   switch (title.toLowerCase()) {
  //     case 'checkin':
  //       return '#21c45d'; // hijau
  //     case 'checkout':
  //       return '#F44336'; // merah
  //     case 'denied':
  //       return '#8B0000'; // merah tua
  //     case 'block':
  //       return '#424242'; // hitam
  //     case 'waiting':
  //       return '#4abfd4ff';
  //     case 'blacklist':
  //       return '#000000';
  //     default:
  //       return '#5c87ff'; // biru default
  //   }
  // };

  // const getColorByKey = (key: string) => {
  //   switch (key.toLowerCase()) {
  //     case 'checkin':
  //       return '#21c45d';
  //     case 'checkout':
  //       return '#F44336';
  //     case 'denied':
  //       return '#8B0000';
  //     case 'block':
  //       return '#424242';
  //     case 'waiting':
  //       return '#4abfd4';
  //     case 'blacklist':
  //       return '#000000';
  //     default:
  //       return '#5c87ff';
  //   }
  // };

  const getColorByKey = (key: string) => {
    switch (key.toLowerCase()) {
      case 'checkin':
        return '#16A765';
      case 'checkout':
        return '#E53935';
      case 'denied':
        return '#8B0000';
      case 'block':
        return '#4B5563';
      case 'waiting':
        return '#055499';
      case 'blacklist':
        return '#111827';
      default:
        return '#055499';
    }
  };

  const getColorByTitle = (title: string) => {
    switch (normalizeStatusKey(title)) {
      case 'checkin':
        return '#16A765';
      case 'checkout':
        return '#E53935';
      case 'denied':
        return '#8B0000';
      case 'block':
        return '#4B5563';
      case 'waiting':
        return '#055499';
      case 'blacklist':
        return '#111827';
      default:
        return '#055499';
    }
  };

  const getBackgroundByKey = (key: string) => {
    switch (key.toLowerCase()) {
      case 'checkin':
        return '#EAF6EF';
      case 'checkout':
        return '#FFF0EF';
      case 'block':
        return '#F3F4F6';
      case 'waiting':
        return '#EAF4FC';
      case 'blacklist':
        return '#F3F4F6';
      default:
        return '#F3F4F6';
    }
  };
  const normalizeStatusKey = (value: string) =>
    String(value ?? '')
      .trim()
      .toLowerCase()
      .replace(/[\s_-]/g, '');
  return (
    <Grid container spacing={2}>
      {Array.isArray(items) &&
        items.map((card, index) => {
          if (!card?.key) return null;

          // const key = String(card.key);
          // const key = String(card.key).toLowerCase();
          const key = normalizeStatusKey(card.key);
          const change = getPercentageChange(key);
          const baseColor = getColorByKey(key);
          return (
            <Grid key={key ?? index} size={size}>
              <CardContent
                sx={{
                  // backgroundColor: `${baseColor}40`,
                  backgroundColor: 'white',
                  // border: `0.5px solid ${baseColor}40`,
                  color: '#000',
                  boxShadow: 2.5,
                  height: 150,
                  p: 3.5,
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* <Box width="100%"> */}
                <Box display="flex" alignItems="center" justifyContent="flex-start" mb={0} gap={2} height={'100%'}>
                  <Box
                    sx={{
                      backgroundColor: getColorByTitle(card.title),
                      color: '#fff',
                      borderRadius: '50%',
                      p: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Box display={'flex'} flexDirection={'column'} gap={0.5}>
                    <Typography
                      variant="h5"
                      fontWeight={600}
                      sx={{ textTransform: 'capitalize' }}
                    >
                      {t(card.title)}
                    </Typography>

                    <Typography variant="h3" fontWeight={700}>
                      {statsToday?.[key] ?? 0}
                    </Typography>
                  </Box>
                </Box>

                {/* <Typography
                    variant="caption"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      mt: 1,
                      fontWeight: 600,
                    }}
                  >
                    {change.trend === 'up' && <IconTrendingUp size={14} color={change.color} />}
                    {change.trend === 'down' && <IconTrendingDown size={14} color={change.color} />}
                    {change.trend === 'flat' && <IconMinus size={14} color="#5a5a5a" />}

                    <Box component="span" sx={{ color: change.color }}>
                      {change.text.split(' from')[0]}
                    </Box>

                    {change.trend !== 'flat' && (
                      <Box component="span" sx={{ color: '#050505ff' }}>
                        from last 7 days
                      </Box>
                    )}
                  </Typography> */}

                {/* <Box
                    sx={{
                      position: 'absolute',
                      bottom: -20,
                      left: 0,
                      right: 0,
                      height: 80,
                      opacity: 0.5,
                      pointerEvents: 'none',
                    }}
                  >
                    {normalizedData.length > 0 && (
                      <MiniChart
                        normalizedData={normalizedData}
                        card={card}
                        change={change}
                        // isChartReady={isChartReady}
                      />
                    )}
                  </Box> */}
                {/* </Box> */}
              </CardContent>
            </Grid>
          );
        })}
    </Grid>
  );
};

// const MiniChart = ({ normalizedData, card, change }: any) => {
//   const key = String(card.key);

//   const series = useMemo(() => {
//     const today = new Date();
//     const values: number[] = [];

//     for (let i = 6; i >= 0; i--) {
//       const d = new Date();
//       d.setDate(today.getDate() - i);

//       const dateStr = d.toISOString().split('T')[0];

//       const found = normalizedData?.find((x: any) => x.Date === dateStr);

//       values.push(found?.StatusMap?.[key] ?? 0);
//     }

//     return [
//       {
//         name: card.title,
//         data: values,
//       },
//     ];
//   }, [normalizedData, key, card.title]);

//   const options: ApexOptions = {
//     chart: {
//       type: 'area',
//       sparkline: { enabled: true },
//     },
//     stroke: {
//       curve: 'smooth',
//       width: 2,
//     },
//     fill: {
//       opacity: 0.3,
//     },
//     colors: [change?.color || '#999'],
//     tooltip: {
//       enabled: false,
//     },
//   };

//   return <Chart options={options} series={series} type="area" height={50} />;
// };

export default TopCards;
